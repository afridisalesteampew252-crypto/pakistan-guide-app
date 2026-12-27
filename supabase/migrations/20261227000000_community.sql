-- Pakistan Guide — Community (Phase 2, online)
-- Migration: 20261227000000_community.sql
--
-- Run ONCE in the SQL Editor of the SEPARATE, free Pakistan Guide Supabase
-- project (see supabase/SETUP.md). Never run this in an Ansha / Afridi /
-- Al Mashriq project — project isolation.
--
-- Design notes:
--   * Moderation first: every new post is 'pending'; only 'approved' posts
--     are readable by the public (anon + signed-in citizens).
--   * Email privacy: base table `profiles` (which holds email) is readable
--     only by its owner and admins. Everyone else reads the
--     `public_profiles` view, which has no email column.
--   * Role self-escalation is blocked by the `profiles_guard` trigger
--     (see below), not by column privileges: admins/moderators use the same
--     `authenticated` database role as citizens, so revoking UPDATE on
--     `role`/`is_banned` at column level would also block a legitimate
--     admin changing a role through the API. The trigger checks who is
--     asking (auth.uid()) and only lets admins (or the SQL Editor /
--     service role, where auth.uid() is null) change role / is_banned.
--   * This file is safe to re-run: tables/indexes use IF NOT EXISTS,
--     policies/triggers are dropped and recreated, functions/views use
--     CREATE OR REPLACE. Re-running never deletes data.

-- =====================================================================
-- Tables
-- =====================================================================

create table if not exists public.profiles (
  id           uuid primary key references auth.users (id) on delete cascade,
  email        text not null,
  display_name text not null check (char_length(btrim(display_name)) between 1 and 60),
  city         text check (city is null or char_length(btrim(city)) between 1 and 80),
  language     text not null default 'en'
               check (language in ('en', 'ur', 'us', 'ps', 'sd', 'pa')),
  role         text not null default 'citizen'
               check (role in ('citizen', 'moderator', 'admin')),
  is_banned    boolean not null default false,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table if not exists public.posts (
  id          uuid primary key default gen_random_uuid(),
  author_id   uuid not null references public.profiles (id) on delete cascade,
  category    text not null
              check (category in ('good', 'help', 'thought', 'video',
                                  'idea', 'clean', 'safety', 'education')),
  body        text not null
              check (char_length(btrim(body)) between 10 and 600),
  -- Optional video LINK only (no uploads). https + host allow-list,
  -- anchored so look-alike hosts (youtube.com.evil.example) fail.
  video_url   text check (
                video_url is null
                or (
                  char_length(video_url) <= 500
                  and (
                    video_url ~* '^https://((www|m)\.)?(youtube\.com|facebook\.com|tiktok\.com|instagram\.com|vimeo\.com)(/.*)?$'
                    or video_url ~* '^https://(youtu\.be|fb\.watch|vm\.tiktok\.com|player\.vimeo\.com)(/.*)?$'
                  )
                )
              ),
  status      text not null default 'pending'
              check (status in ('pending', 'approved', 'rejected')),
  reviewed_by uuid references public.profiles (id) on delete set null,
  reviewed_at timestamptz,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table if not exists public.likes (
  post_id    uuid not null references public.posts (id) on delete cascade,
  user_id    uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create table if not exists public.reports (
  id          uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles (id) on delete cascade,
  post_id     uuid not null references public.posts (id) on delete cascade,
  reason      text not null check (char_length(btrim(reason)) between 3 and 500),
  status      text not null default 'open'
              check (status in ('open', 'resolved')),
  resolved_by uuid references public.profiles (id) on delete set null,
  resolved_at timestamptz,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  unique (reporter_id, post_id)
);

-- =====================================================================
-- Indexes
-- =====================================================================

create index if not exists profiles_email_idx
  on public.profiles (lower(email));
create index if not exists posts_feed_idx
  on public.posts (status, created_at desc);
create index if not exists posts_category_feed_idx
  on public.posts (category, status, created_at desc);
create index if not exists posts_author_idx
  on public.posts (author_id, created_at desc);
create index if not exists likes_post_idx
  on public.likes (post_id);
create index if not exists reports_queue_idx
  on public.reports (status, created_at);
create index if not exists reports_post_idx
  on public.reports (post_id);

-- =====================================================================
-- Helper functions (SECURITY DEFINER so policy checks on `profiles`
-- do not recurse into profiles' own RLS policies)
-- =====================================================================

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
      and not is_banned
  );
$$;

create or replace function public.is_admin_or_mod()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role in ('admin', 'moderator')
      and not is_banned
  );
$$;

-- Signed-in, has a profile, and not banned. Gates posting / liking /
-- reporting.
create or replace function public.current_user_can_participate()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and not is_banned
  );
$$;

-- =====================================================================
-- Triggers
-- =====================================================================

-- updated_at maintenance (profiles, posts, reports).
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists posts_set_updated_at on public.posts;
create trigger posts_set_updated_at
  before update on public.posts
  for each row execute function public.set_updated_at();

drop trigger if exists reports_set_updated_at on public.reports;
create trigger reports_set_updated_at
  before update on public.reports
  for each row execute function public.set_updated_at();

-- New auth user -> profile row. display_name / city / language come from
-- sign-up metadata (supabase.auth.signUp({ options: { data: {...} } })).
-- Defensive by design: bad/oversized metadata is trimmed or defaulted,
-- never allowed to fail the sign-up itself.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, display_name, city, language)
  values (
    new.id,
    coalesce(new.email, ''),
    left(
      coalesce(
        nullif(btrim(new.raw_user_meta_data ->> 'display_name'), ''),
        nullif(split_part(coalesce(new.email, ''), '@', 1), ''),
        'Citizen'
      ),
      60
    ),
    left(nullif(btrim(new.raw_user_meta_data ->> 'city'), ''), 80),
    case
      when new.raw_user_meta_data ->> 'language'
           in ('en', 'ur', 'us', 'ps', 'sd', 'pa')
      then new.raw_user_meta_data ->> 'language'
      else 'en'
    end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Anti-escalation guard: a citizen/moderator editing their own profile
-- can never change role, is_banned, email, or id. Only an admin (via the
-- API) or a direct SQL/service-role session (auth.uid() is null, e.g.
-- the SQL Editor step in SETUP.md that makes Raheel admin) may.
create or replace function public.profiles_guard()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is not null and not public.is_admin() then
    if new.role is distinct from old.role
       or new.is_banned is distinct from old.is_banned
       or new.email is distinct from old.email
       or new.id is distinct from old.id then
      raise exception 'role, is_banned, email and id can only be changed by an admin';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_guard on public.profiles;
create trigger profiles_guard
  before update on public.profiles
  for each row execute function public.profiles_guard();

-- Stamp who reviewed a post when its status leaves 'pending'
-- (frontend may also set reviewed_by/reviewed_at explicitly; explicit
-- values are kept).
create or replace function public.posts_review_stamp()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.status in ('approved', 'rejected')
     and old.status is distinct from new.status then
    new.reviewed_by := coalesce(new.reviewed_by, auth.uid());
    new.reviewed_at := coalesce(new.reviewed_at, now());
  end if;
  return new;
end;
$$;

drop trigger if exists posts_review_stamp on public.posts;
create trigger posts_review_stamp
  before update on public.posts
  for each row execute function public.posts_review_stamp();

-- Same stamping for resolved reports.
create or replace function public.reports_resolve_stamp()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.status = 'resolved' and old.status is distinct from new.status then
    new.resolved_by := coalesce(new.resolved_by, auth.uid());
    new.resolved_at := coalesce(new.resolved_at, now());
  end if;
  return new;
end;
$$;

drop trigger if exists reports_resolve_stamp on public.reports;
create trigger reports_resolve_stamp
  before update on public.reports
  for each row execute function public.reports_resolve_stamp();

-- =====================================================================
-- Row Level Security
-- =====================================================================

alter table public.profiles enable row level security;
alter table public.posts    enable row level security;
alter table public.likes    enable row level security;
alter table public.reports  enable row level security;

-- Grants are the outer gate, RLS policies below are the real rules.
-- anon = not signed in (public reading only).
grant select on public.posts, public.likes to anon, authenticated;
grant insert, update, delete on public.posts to authenticated;
grant insert, delete on public.likes to authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update on public.reports to authenticated;

-- ---- profiles --------------------------------------------------------
-- Base table holds email: own row or admin only. Everyone else uses the
-- public_profiles view (no email). Moderators deliberately do NOT get
-- email access here; they see names via public_profiles.

drop policy if exists profiles_select_own_or_admin on public.profiles;
create policy profiles_select_own_or_admin
  on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_admin());

-- Normally the handle_new_user trigger creates the profile; this insert
-- policy is only a fallback (e.g. a user created before this migration).
-- Role/ban are forced to safe values.
drop policy if exists profiles_insert_own on public.profiles;
create policy profiles_insert_own
  on public.profiles for insert to authenticated
  with check (
    id = auth.uid()
    and role = 'citizen'
    and is_banned = false
  );

-- Own profile edit (display_name/city/language) or admin edit.
-- profiles_guard trigger blocks role/is_banned/email changes by
-- non-admins even though this policy lets the row be updated.
drop policy if exists profiles_update_own_or_admin on public.profiles;
create policy profiles_update_own_or_admin
  on public.profiles for update to authenticated
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

-- No delete policy: profile deletion happens by deleting the auth user
-- (cascade), via dashboard/service role only.

-- ---- posts -----------------------------------------------------------

-- Public reads approved posts. Authors also see their own pending/
-- rejected posts. Admins/moderators see everything (review queue).
drop policy if exists posts_select_public on public.posts;
create policy posts_select_public
  on public.posts for select to anon, authenticated
  using (
    status = 'approved'
    or author_id = auth.uid()
    or public.is_admin_or_mod()
  );

-- Signed-in, not banned, posting as yourself, always starting pending
-- with no review stamp (nobody self-approves).
drop policy if exists posts_insert_own on public.posts;
create policy posts_insert_own
  on public.posts for insert to authenticated
  with check (
    author_id = auth.uid()
    and status = 'pending'
    and reviewed_by is null
    and reviewed_at is null
    and public.current_user_can_participate()
  );

-- Author may edit only while still pending (and cannot approve it:
-- the new row must still be pending with no review stamp).
drop policy if exists posts_update_own_pending on public.posts;
create policy posts_update_own_pending
  on public.posts for update to authenticated
  using (author_id = auth.uid() and status = 'pending')
  with check (
    author_id = auth.uid()
    and status = 'pending'
    and reviewed_by is null
    and reviewed_at is null
  );

-- Admin/moderator moderation: approve/reject (and fix-up edits).
drop policy if exists posts_update_admin_mod on public.posts;
create policy posts_update_admin_mod
  on public.posts for update to authenticated
  using (public.is_admin_or_mod())
  with check (public.is_admin_or_mod());

-- Delete own post (any status). Moderators hide bad posts by rejecting
-- them; hard delete of someone else's post is dashboard/SQL only.
drop policy if exists posts_delete_own on public.posts;
create policy posts_delete_own
  on public.posts for delete to authenticated
  using (author_id = auth.uid());

-- ---- likes -----------------------------------------------------------

-- Like counts are public.
drop policy if exists likes_select_public on public.likes;
create policy likes_select_public
  on public.likes for select to anon, authenticated
  using (true);

-- Like as yourself, not banned, and only approved posts can be liked.
drop policy if exists likes_insert_own on public.likes;
create policy likes_insert_own
  on public.likes for insert to authenticated
  with check (
    user_id = auth.uid()
    and public.current_user_can_participate()
    and exists (
      select 1 from public.posts
      where posts.id = likes.post_id
        and posts.status = 'approved'
    )
  );

drop policy if exists likes_delete_own on public.likes;
create policy likes_delete_own
  on public.likes for delete to authenticated
  using (user_id = auth.uid());

-- No update policy: a like is insert-or-delete only.

-- ---- reports ---------------------------------------------------------

-- Reporters see their own reports; admins/moderators see the queue.
drop policy if exists reports_select_own_or_admin_mod on public.reports;
create policy reports_select_own_or_admin_mod
  on public.reports for select to authenticated
  using (reporter_id = auth.uid() or public.is_admin_or_mod());

-- Report as yourself, not banned, starting 'open', only approved posts,
-- never your own post. UNIQUE(reporter_id, post_id) stops duplicates.
drop policy if exists reports_insert_own on public.reports;
create policy reports_insert_own
  on public.reports for insert to authenticated
  with check (
    reporter_id = auth.uid()
    and status = 'open'
    and resolved_by is null
    and resolved_at is null
    and public.current_user_can_participate()
    and exists (
      select 1 from public.posts
      where posts.id = reports.post_id
        and posts.status = 'approved'
        and posts.author_id <> auth.uid()
    )
  );

-- Only admins/moderators resolve reports.
drop policy if exists reports_update_admin_mod on public.reports;
create policy reports_update_admin_mod
  on public.reports for update to authenticated
  using (public.is_admin_or_mod())
  with check (public.is_admin_or_mod());

-- No delete policy: reports are an audit trail; resolve, don't erase.

-- =====================================================================
-- Views
-- =====================================================================

-- Public-safe profile fields for showing author name/city in the feed.
-- Runs with the view owner's rights (security_invoker = false, the
-- default) so anon can read names WITHOUT any access to the base
-- profiles table or its email column. Only safe columns are listed —
-- never add email/is_banned here.
create or replace view public.public_profiles
with (security_invoker = false) as
select id, display_name, city, language, role, created_at
from public.profiles;

grant select on public.public_profiles to anon, authenticated;

-- Feed with like counts. security_invoker = true: the caller's RLS
-- applies, so anon sees approved posts only, authors also see their
-- own pending, moderators see the queue — exactly like querying posts.
create or replace view public.posts_with_counts
with (security_invoker = true) as
select
  p.id,
  p.author_id,
  p.category,
  p.body,
  p.video_url,
  p.status,
  p.reviewed_by,
  p.reviewed_at,
  p.created_at,
  p.updated_at,
  count(l.user_id)::int as like_count
from public.posts p
left join public.likes l on l.post_id = p.id
group by p.id;

grant select on public.posts_with_counts to anon, authenticated;
