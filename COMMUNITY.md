# Pakistan Guide Community — Design

**Vision (Raheel, 27 Dec 2026):** citizens united in one place — share thoughts,
videos of their good works and help, and improvement ideas for Pakistan,
inside Pakistan Guide itself (like FB/IG/TikTok, but only for good).

## Phase 1 — MVP (live, offline local)
- New **🤝 Community tab** (7th tab), headings in all 6 languages
  (English main, Roman Urdu, Urdu, Pashto, Sindhi, Punjabi — sab apne hain).
- Post: name (optional), city, category, text, optional video link
  (YouTube/Facebook/TikTok/Instagram/Vimeo only).
- Categories: 💚 Good Work, 🤲 Help, 💭 Thought, 🎬 Video,
  💡 Improvement Idea, 🧹 Cleanliness, 🛡️ Safety, 📚 Education.
- Like (toggle), Share (Web Share / copy), Delete own post, Report
  (reported post hides on this phone), category filter chips.
- 6 clearly-labelled **Example** seed posts so the feed is never empty.
- Safety in MVP: HTML escaping, CNIC/mobile-number pattern blocked,
  betting-link pattern blocked, video host allow-list, 600-char limit.
- **No backend yet:** posts/likes save only in this phone's localStorage
  (`pg-community-posts`, `pg-community-likes`, `pg-community-reports`).
  Nothing leaves the phone; privacy promise of the app stays true.
  UI says this honestly ("MVP: posts save only on this phone").

## Moderation rules (shown in app)
Good work/thoughts/help/ideas only; no abuse, hate, sectarian or political
fighting; no CNIC/phone/address; no women/children photos without permission;
no betting/fraud/loan apps, fake news or money requests; video links only
own/permitted, never a real betting app (free promotion).

## Phase 2 — Online community (CODE-READY, waiting on setup)
**Status (27 Dec 2026): database code is written and ready.**
- `supabase/migrations/20261227000000_community.sql` — profiles/posts/
  likes/reports, RLS on every table, moderation-first (posts start
  `pending`), public feed = approved only, emails never public
  (`public_profiles` view has no email), role self-escalation blocked,
  video-host allow-list enforced in the database.
- `supabase/SETUP.md` — exact step-by-step: create the separate free
  project, run the SQL, auth settings, anon key into
  `community-config.js`, make Raheel admin, verify checklist.
- **Blocker (needs Raheel, ~15 min):** create the separate free
  Supabase project `pakistan-guide` and follow `supabase/SETUP.md`
  Steps 1–5 (only Raheel can create the project / hold its keys).
  Until then the live app stays Phase 1 phone-only — nothing breaks.
- After setup: frontend wiring (sign-up/login, online feed, admin
  review queue) + privacy-policy/Play data-safety update before any
  public announcement.

Free route, project isolation respected:
1. **Separate free Supabase project** for Pakistan Guide only
   (never Ansha/Afridi projects). Free tier is enough to start.
2. Tables: `profiles` (display name, city, language), `posts`
   (category, text, video_url, status: pending/approved/rejected),
   `likes` (post_id+user_id unique), `reports`.
3. Auth: phone OTP or Google; anonymous reading, login to post/like.
4. **Moderation first:** new posts stay `pending` until approved
   (Raheel/admin queue); report button on every post; auto-block
   CNIC/phone/betting patterns server-side too. RLS on every table.
5. Video = links first (no upload cost/storage); direct upload later
   only if budget allows. Images later with size limits + review.
6. Privacy policy update before launch: what is stored, delete-my-data,
   no ads, no selling data. Play Store data-safety form updated.
7. Growth: weekly "Best Good Work" on Facebook Page, Acha Shehri
   challenge posts, school/mohalla boards feeding the app.

**Cost:** Rs 0 to start (Supabase free + Vercel free). Paid only if
community grows big — decision then, with Raheel's approval.
