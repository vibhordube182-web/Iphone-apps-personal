# Crosscut: real app plan (Phase 1 first)

Reference: the web prototype in `web/crosscut/` (the PDF prototype was not in the repo, so the written brief is the spec).

## Architecture
- **Next.js 15 (App Router) + TypeScript + Tailwind v4**, PWA (manifest + service worker via `@serwist/next`), deployed on Vercel.
- **Supabase**: Postgres, Auth (email magic link + OAuth later), Row Level Security, Storage (avatars), Realtime (debate threads and vote bars).
- **TMDB**: server-side only (`lib/tmdb.ts`), cached into the `films` table. API key never reaches the browser. TMDB + JustWatch attribution in the footer and on film pages.
- Server Components for reads, Server Actions for writes, Supabase RLS as the real permission layer.
- No IMDb scraping. Box office and critic scores: left out of v1 (card shows "unavailable").

## Folder layout
```
crosscut/
  app/(shell)/{page,films,debates,mine,messages,profile}/   six-tab shell
  app/film/[id]  app/u/[handle]  app/debate/[id]
  components/{Seam,SplitBar,Poster,Nav,...}
  lib/{supabase/,tmdb.ts,votes.ts,events.ts}
  supabase/migrations/0001_init.sql  supabase/seed.ts
  tests/{votes.test.ts,rls.sql.test.ts}
  docs/PLAN.md  README.md
```

## Design tokens (from the prototype)
bg `#09090b`, surface `#0f0f13`, hairline `#25252d`; blue `#2d6bf0` / red `#d6293f` (sides), green `#3ddc97` (rising); Archivo Narrow (headlines), Archivo (body), Newsreader (critics), JetBrains Mono (casual reviews). 1px borders, 6-8px bars, 1.5px icons, 480px column. Sides always carry a letter + label, never colour alone (WCAG AA).

## Schema (Postgres, all tables RLS-on)
users/profiles, follows, blocks, mutes, films (type film|tv, tmdb_id, cached JSON), log_entries, watchlist_items, lists, list_items, takes, debates (type, status, starts/ends, source_review_id), debate_sides, debate_votes, debate_messages (parent_id), reactions, reports, notifications, messages, verified_badges, events (analytics).

Vote rules enforced **in the database**:
- `unique (user_id, debate_id, category)` on `debate_votes` (category null-safe via `coalesce(category,'')`).
- Aggregates are only exposed through a `security definer` function `debate_results(debate_id)` that returns rows only if the caller has a vote; direct `select` on `debate_votes` is limited to the caller's own rows.
- Changing a vote = `changed_mind` flag + public `debate_messages` row of kind `mind`.
- New-account rate limits via a trigger counting messages in the last 10 minutes.

## Phase 1 scope
Tokens, app shell + six tabs, Supabase auth, profiles, TMDB film pages + search, seed of ~20 real TMDB titles, README, tests for the vote rules and RLS.

## Questions (only what I cannot decide)
1. **Name**: is "Crosscut" final? (affects domain, repo, PWA name)
2. **Launch market**: which country first? (streaming availability + language)
3. **Keys**: can you create a TMDB API key and a Supabase project and add them as environment secrets? I cannot reach either from this session today.
4. **Accounts**: minimum age, and who moderates at launch?
5. **Scope**: hobby build or funded product? (TMDB commercial licence, hosting tier)
