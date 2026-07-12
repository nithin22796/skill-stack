# Learning Roadmap Platform — Project Notes

> Note: this replaces an earlier, different idea (single standalone articles + quizzes).
> That plan is superseded — see Changelog for the pivot date. Project folder name/path
> unchanged for now; naming is still an open question.

## Core idea (finalized)

A platform organized around **linear roadmaps per technology** (e.g. "React: JSX →
Hooks → State → Routing"). Each topic in a roadmap has curated, easy-to-understand
learning material, an MCQ quiz, and links to the best external resources/blogs on
that topic. A **separate blog/papers section** exists independently of the roadmaps
for Nithin's own technical writing. Public from day one — built for Nithin's own
learning and for other learners.

## User stories (finalized)

Two roles: **admin** (Nithin, solo author) and **learner** (public, anonymous).

**Admin**
1. As an admin, I want to create and edit a roadmap (an ordered list of topics) for a technology, so learners have a clear path through it.
2. As an admin, I want to write/edit a topic's content — explanation, curated resource links, and an MCQ quiz — so learners can study and test themselves on it.
3. As an admin, I want to write/edit blog/paper posts independent of any roadmap, so I can publish my own technical writing.

**Learner**
4. As a learner, I want to browse available roadmaps and see their ordered topics, so I know what to learn and in what order.
5. As a learner, I want to read a topic's explanation and resource links, so I can learn the subject.
6. As a learner, I want to take the MCQ quiz for a topic and see my score immediately, so I can check my understanding.
7. As a learner, I want my completed topics/quiz scores tracked as I go, so I can see my progress through a roadmap.
8. As a learner, I want to download my progress as a file, so I don't lose it.
9. As a learner, I want to upload a previously downloaded progress file, so my progress is restored when I come back (no account needed).
10. As a learner, I want to browse and read blog/paper posts, independent of any roadmap.

## Build approach (finalized)

**No MVP concept.** We build and deploy continuously from day one — every small,
working change ships to production as soon as it's done, rather than batching
toward a big first release. Feature list below is a backlog/build order, not an
"MVP vs. later" split.

| Feature | Covers stories |
|---|---|
| Admin: roadmap editor (create/order topics) | 1 |
| Admin: topic editor (explanation + resources + MCQ quiz) | 2 |
| Admin: blog/paper editor | 3 |
| Public: roadmap browsing (list + ordered topic view) | 4 |
| Public: topic page (explanation + resources) | 5 |
| Quiz-taking + immediate score | 6 |
| Client-side progress tracking (no accounts) | 7 |
| Progress download (export to file) | 8 |
| Progress upload (restore from file) | 9 |
| Public: blog/paper listing + post page | 10 |

This implies the architecture/hosting choice needs to support shipping small
changes to production frequently and cheaply from the very first commit (e.g.
CI auto-deploy on push), not a single deploy at the end of a build phase.

## Key decisions locked in

- **Roadmap shape**: linear path per technology (not a branching tree/map like roadmap.sh)
- **Topic content**: curated explanation (written by admin, drawing on best existing articles) + MCQ quiz + curated external resource/blog links
- **Blog/papers section**: fully separate from roadmaps — Nithin's own independent technical writing
- **Quiz type**: MCQ only at launch — no code-execution questions (simplifies build significantly, no sandboxed code execution needed)
- **Authorship**: solo (Nithin) for now — no multi-contributor system needed at MVP
- **Audience**: public from day one, not just personal use
- **Accounts/progress**: no login/accounts. Progress tracked client-side (e.g. localStorage) and can be **exported to a downloadable file** and **re-imported on return** to restore state. Avoids building/maintaining auth and user accounts entirely for now.

## Architecture decisions (being locked one sub-decision at a time)

- **Content storage**: flat files in git (Markdown/JSON), not a database. Solo author, no accounts — editing content *is* a code change, fits "deploy every small change" perfectly. No separate admin backend UI needed.

- **Frontend stack**: Next.js with static export. Matches Nithin's existing React/TS expertise; renders roadmaps/topics/blog from the flat files at build time.

- **Hosting**: Vercel. Auto-deploys on every push to main — matches the continuous-deploy build approach directly, free tier, preview URL per commit.

- **Progress file format**: JSON **event log** (append-only list of timestamped activity events), not just a current-state snapshot. Tracked event types:
  - `topic_completed` — roadmapId, topicId, timestamp
  - `quiz_attempt` — roadmapId, topicId, score, per-question answers, timestamp (every attempt kept, not just latest/best)
  - `roadmap_view` / `topic_view` — browsing trail, timestamp
  - `blog_read` — postId, timestamp

  On upload, the site replays/aggregates these events to reconstruct current progress state (e.g. completed topics, best quiz score, last visited).

  **Exact schema (locked):**
  ```typescript
  type ProgressFile = {
    version: 1;
    events: ProgressEvent[];
  };

  type ProgressEvent =
    | { type: "roadmap_view"; roadmapId: string; timestamp: string }
    | { type: "topic_view"; roadmapId: string; topicId: string; timestamp: string }
    | { type: "topic_completed"; roadmapId: string; topicId: string; timestamp: string }
    | { type: "quiz_attempt"; roadmapId: string; topicId: string; score: number; total: number;
        answers: { questionIndex: number; selected: number; correct: boolean }[]; timestamp: string }
    | { type: "blog_read"; postId: string; timestamp: string };
  ```
  `roadmapId`/`topicId`/`postId` are the content folder slugs; `timestamp` is ISO 8601. `version` allows the schema to evolve later without breaking previously-downloaded files.

- **Content folder structure**:

  ```
  content/
    roadmaps/
      react/
        roadmap.json        # { title, description, topics: ["jsx", "hooks", "state", "routing"] }
        topics/
          jsx.md             # frontmatter: title, resources: [{title, url}]; body = markdown explanation
          jsx.quiz.json       # [{ question, options, correct }]
          hooks.md
          hooks.quiz.json
          ...
    blog/
      2026-07-11-some-post.md   # frontmatter: title, date, tags; body = markdown post
  ```

  - **Topic order** lives only in `roadmap.json`'s `topics` array (an ordered list of slugs) — not in filenames or frontmatter. Order is a property of the roadmap, decided per-technology when that roadmap is built, and can be changed by editing one array without renaming files.
  - **Quiz questions** live in a separate `<slug>.quiz.json` file next to each topic's markdown file — keeps the explanation markdown clean and the quiz data structured/easy to validate.
  - Blog posts are flat files directly under `content/blog/`, independent of any roadmap.

- **Content parsing**: `gray-matter` (splits a Markdown file into frontmatter data + body) + `remark` (renders the Markdown body to HTML). No content framework (e.g. Velite) — minimal, well-established libraries, full control.

- **Schema validation (zod)**: used only at the one genuine system boundary — **validating the uploaded progress file** (learner-supplied, could be corrupted/stale/hand-edited, so it must not be trusted blindly). Not used for our own content files (roadmap.json/topic frontmatter/quiz.json) — we're the only author, so gray-matter + remark alone is enough there; no build-time validation layer for content.

- **Client-side progress state management**: Zustand (lightweight state library), backed by localStorage, holding the event log. Any page (topic page, roadmap page, homepage) reads/writes progress through the Zustand store without prop-drilling. Chosen over React Context for nicer update ergonomics.

- **Git branching & deploy strategy**: three branches, two Vercel environments.
  - `develop` — default branch. Every push deploys to the **staging/preview** Vercel URL.
  - `release` — PR from `develop` → `release`; merging deploys to the **production** Vercel URL.
  - `main` — mirror of `release` after a prod deploy. No Vercel environment attached to it; it's just a "confirmed shipped state" record, not a deploy trigger.
  - Sync flow: `develop → release → main`, then `main → develop` manually, whenever needed (not an automatic step after every release) to keep `develop` from drifting too far from what's actually in prod.

- **CI checks**: a GitHub Actions workflow runs `eslint` + `tsc` (typecheck) + `next build` on every push/PR, in addition to Vercel's own build step. Catches lint/type errors before/alongside the deploy attempt, and checks PRs (e.g. develop → release) before merge, not just after.

- **Styling**: Tailwind CSS + shadcn/ui component library. Pre-built, accessible components (buttons, dialogs, forms, etc.) on top of Tailwind utility classes — fastest path to a polished look without custom design work, fits the "ship continuously" approach since UI pieces don't need to be designed from scratch each time.

- **Code syntax highlighting**: Prism.js (client-side). Wide language support, well-established; runs in the browser rather than at build time.

- **Search**: client-side search via Fuse.js. At build time, generate a small JSON search index (titles/tags/slugs) from the content files; the browser downloads it once and searches locally — no backend/network calls needed, fits the flat-file/static-export architecture directly.

## Reading engagement — ideas to revisit once we're building (not decided)

Goal: make reading a topic more engaging, and give people reasons to finish a
roadmap and come back later. Not architecture decisions — revisit hands-on once
a topic page actually exists, rather than deciding in the abstract now.

- Inline mini-checks within the explanation (not just one quiz at the end)
- Interactive code snippets (viewable/editable, no execution — execution was deferred)
- Progress/reading indicators while reading a topic
- Key-takeaways recap before the quiz
- Roadmap page shows checkmarks for completed topics across the whole path
- "Resume where you left off" using the last view/attempt event already in the progress log
- Streaks (derivable from view-event timestamps, no new tracking needed)
- Shareable completion badge/card on finishing a roadmap

## Open questions (not yet decided)

- Exact progress event schema (field names, versioning) — finalize when building that feature
- Naming

## Changelog

- 2026-07-11: Pivoted from the old "teach-and-learn" single-article-platform idea to this roadmap-based idea. Old notes (architecture: Next.js + Supabase + Piston, MVP: single article + quiz) are superseded — captured here for history, not carried forward as decisions. Core idea, user stories, and key decisions above locked fresh in this session.
- 2026-07-11: Confirmed no-MVP build approach — deploy every small change continuously from day one. Architecture sub-decisions locked: content storage (flat files in git), frontend (Next.js static export), hosting (Vercel), progress file format (JSON event log with topic_completed/quiz_attempt/roadmap_view/topic_view/blog_read events), content folder structure (roadmap.json holds ordered topic-slug list; per-topic .md + .quiz.json; flat blog/ folder), git branching/deploy strategy (develop=staging deploy, release=prod deploy via PR merge, main=synced mirror with no deploy target, manual main→develop sync), Next.js App Router, content parsing (gray-matter + remark, no framework), zod used only for validating the uploaded progress file (not our own content), client state via Zustand + localStorage, CI (GitHub Actions: eslint + tsc + next build on every push/PR), styling (Tailwind CSS + shadcn/ui).
- 2026-07-11: Finalized remaining architecture details: code syntax highlighting (Prism.js), exact progress event schema (locked TypeScript type, see "Progress file format" above), search (client-side via Fuse.js with a build-time JSON index).
