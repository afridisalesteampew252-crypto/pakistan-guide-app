# Pakistan Guide Community — Supabase Setup (Phase 2)

Exact steps to switch the Community tab from phone-only (Phase 1) to the
online, moderated community. **Cost: Rs 0** (Supabase free tier + Vercel
free tier). Time: ~15 minutes, mostly waiting for the project to create.

> ⚠️ **Project isolation (standing rule):** this is a **new, separate**
> Supabase project for Pakistan Guide only. Never reuse the Ansha, Afridi
> or Al Mashriq projects, keys or database for this.

> 🔑 **Golden key rule:** the frontend uses only the **anon (public) key**.
> The **`service_role` key must NEVER go in any frontend file, GitHub
> repo, or chat** — it bypasses all security rules. If it is ever pasted
> anywhere public, rotate it immediately (Project Settings → API).

---

## Step 1 — Create the separate free Supabase project

1. Go to <https://supabase.com/dashboard> and sign in.
2. **New project** → name it exactly: `pakistan-guide`
   (organization: your existing free organization is fine — the project
   itself is what must be separate).
3. **Database password:** generate a strong one and save it in the
   password vault. It is not needed by the app, only for direct DB
   access later. Do not paste it in chat.
4. **Region:** pick the closest to Pakistan — `ap-south-1` (Mumbai) if
   offered, otherwise `ap-southeast-1` (Singapore).
5. Plan: **Free**. Create the project and wait until the dashboard says
   it is ready (a few minutes).

Free-tier note: a free project **pauses after ~1 week with no traffic**.
If the community ever looks "down" after a quiet week, open the
dashboard and click **Restore project** — data is kept. Regular use
prevents pausing.

## Step 2 — Run the migration SQL

1. In the new project: **SQL Editor → New query**.
2. Open `supabase/migrations/20261227000000_community.sql` from this
   repo, copy the **whole file**, paste it into the editor.
3. Click **Run**. Expected result: `Success. No rows returned`.
4. The file is safe to re-run if you are unsure whether it ran — it
   never deletes data.

This creates: `profiles`, `posts`, `likes`, `reports` (RLS on all four),
the `public_profiles` view (names/cities, **no emails**), the
`posts_with_counts` view (feed + like counts), the sign-up trigger that
auto-creates a profile, and the guard that stops anyone making
themselves admin/moderator.

## Step 3 — Auth settings

In the project: **Authentication → URL Configuration**

- **Site URL:** `https://pakistan-guide-app.vercel.app`
- **Redirect URLs:** add both lines:
  - `https://pakistan-guide-app.vercel.app/**`
  - `http://localhost:*/**` *(only so local testing works; remove later
    if you want it stricter)*

Then **Authentication → Sign In / Providers → Email**:

- **Enable Email provider:** ON.
- **Confirm email:** **ON for public launch** (recommended) — a citizen
  must click the link in their inbox before posting, which cuts spam
  and fake accounts. Trade-off: sign-up is one step slower, and the
  free built-in email sender has a low hourly limit, so during a big
  launch some confirmation mails may be delayed. If that becomes a
  problem, the fix later is custom SMTP (free options exist) — ask
  before paying for anything.
  - For the very first test only, you may temporarily turn Confirm
    email OFF so your own test account works instantly — then turn it
    back **ON** before announcing the community publicly.
- Leave phone/Google providers OFF for now (Phase 2 starts email-only;
  adding Google later needs no database change).

## Step 4 — Copy the URL + anon key into `community-config.js`

1. In the project: **Project Settings → API** (or **Data API**).
2. Copy exactly two values:
   - **Project URL** — looks like `https://<project-ref>.supabase.co`
   - **anon / public key** — the long key labelled `anon` `public`.
     **NOT** the `service_role` key.
3. Put them in `community-config.js` in the app root. If the file
   already exists, only replace the two values and keep its existing
   variable names. If it does not exist yet (frontend wiring phase),
   create it with exactly this shape:

   ```js
   // Pakistan Guide Community — public Supabase config.
   // The anon key is safe to publish: every table is protected by RLS.
   // NEVER put the service_role key here.
   window.PG_COMMUNITY_CONFIG = {
     supabaseUrl: "https://<project-ref>.supabase.co",
     supabaseAnonKey: "<anon-public-key>"
   };
   ```

The anon key being visible in the browser/GitHub is normal and safe —
Row Level Security in the migration is what protects the data (public
can read approved posts only; nobody can read another citizen's email;
nobody can approve their own post or promote themselves).

## Step 5 — Make Raheel admin

1. First create your own account through the app sign-up (once the
   frontend is wired), **or** in the dashboard:
   **Authentication → Users → Add user → Create new user**, using the
   email you will sign in with, and tick **Auto Confirm User**.
   (Either way, the trigger auto-creates your `profiles` row.)
2. Then in **SQL Editor**, run this with **your exact sign-up email**
   (lowercase, no spaces):

   ```sql
   update public.profiles
   set role = 'admin'
   where lower(email) = lower('REPLACE_WITH_YOUR_SIGNUP_EMAIL');
   ```

3. Confirm it worked (must return exactly 1 row, role `admin`):

   ```sql
   select email, display_name, role, is_banned
   from public.profiles
   where lower(email) = lower('REPLACE_WITH_YOUR_SIGNUP_EMAIL');
   ```

   If it returns 0 rows, the email does not match the sign-up email —
   check **Authentication → Users** for the exact address. Do not
   "fix" it by editing tables by hand.

Later, to make a trusted helper a moderator (can approve/reject posts
and resolve reports, but cannot see citizen emails or change roles):

```sql
update public.profiles
set role = 'moderator'
where lower(email) = lower('HELPER_SIGNUP_EMAIL');
```

To ban a spammer (they can still read, but cannot post/like/report):

```sql
update public.profiles
set is_banned = true
where lower(email) = lower('SPAMMER_SIGNUP_EMAIL');
```

## Step 6 — Verify checklist (do all, in order)

Database (SQL Editor):

- [ ] Tables exist and RLS is on — this returns 4 rows, all `true`:

  ```sql
  select tablename, rowsecurity
  from pg_tables
  where schemaname = 'public'
    and tablename in ('profiles', 'posts', 'likes', 'reports');
  ```

- [ ] `public_profiles` has **no email column**:

  ```sql
  select column_name
  from information_schema.columns
  where table_schema = 'public' and table_name = 'public_profiles';
  ```

App behaviour (once frontend is wired to `community-config.js`):

- [ ] Sign up with a test email → a row appears in `profiles`
      (display name/city/language from sign-up), role `citizen`.
- [ ] Signed out: the feed shows **approved posts only**; no emails
      visible anywhere.
- [ ] As the test citizen: create a post → it is `pending`, visible to
      you, **not** visible signed-out or to another citizen.
- [ ] As Raheel (admin): the pending post appears in the review queue;
      approve it → now everyone sees it; `reviewed_by`/`reviewed_at`
      are filled.
- [ ] Reject a second test post → it disappears for the public.
- [ ] Like an approved post, unlike it; `posts_with_counts.like_count`
      goes 1 → 0. Liking twice is impossible (primary key).
- [ ] Report someone else's approved post; reporting the same post
      again is blocked (unique rule); admin sees it in `reports` and
      can set it `resolved`.
- [ ] A post with a non-allow-listed video host (e.g.
      `https://example.com/video`) is rejected by the database; a
      YouTube/Facebook/TikTok/Instagram/Vimeo link is accepted.
- [ ] Post body under 10 or over 600 characters is rejected.
- [ ] Role-escalation test: as the test citizen (not admin), trying to
      set own `role` to `admin` through the API **fails** with
      "role, is_banned, email and id can only be changed by an admin".
- [ ] Ban the test citizen (Step 5 SQL) → they can no longer post,
      like or report; unban (`is_banned = false`) restores it.
- [ ] `community-config.js` contains the **anon** key only — search the
      repo for `service_role` and confirm it appears nowhere except
      warnings like this one.

## What is still NOT done after this setup

- Frontend wiring (sign-up/login UI, online feed, admin queue screens)
  is a separate phase — until it ships, the live app stays Phase 1
  (phone-only) and this database simply waits, empty and safe.
- Privacy policy + Play Store data-safety update must land **before**
  the online community is announced publicly (what is stored, how to
  delete my data, no ads, no selling data).
- Server-side CNIC/phone/betting pattern blocking (the app already
  blocks these in the UI; a database check is a later hardening step).
