# Checkpoint 7 — Saved progress and more motion

December 9, 2026. Local implementation; no new dependencies, backend, analytics, or accounts.

## Saved progress

A root client provider owns one external store, using stable SSR snapshots and deferred localStorage access. The version-1 record keeps only known lesson/activity identifiers, visited lessons, best scores, totals, and completion. It drops malformed, unknown, incompatible, or oversized records. No individual answers or personal information are retained. Small progress specifications are passed from the server; the store does not import full lesson/provenance content into the client.

Every quiz and prediction challenge saves on answer submission. A perfect session completes the activity; retries never reduce a saved best or remove completion. Sorting Detective saves after all three cases, including hint-adjusted scores. A whole lab completes when its quiz and all challenges complete.

The `/progress` dashboard has completion rings, best scores, continue links, and a two-step reset that clears only AlgoQuest's key. The learning path has a compact overview; catalogue cards display completion. Browser/device/origin limits are explained. Storage failures preserve visit-only progress and show a clear notice. Storage events refresh other tabs; each write reads the latest stored data. Simultaneous writes are not transactional, so a narrow last-writer race between tabs remains possible.

## Motion

Viewport entrances brighten cards and sections with staggered timing; content stays visible if JavaScript or IntersectionObserver is unavailable. Entrances do not translate interactive targets. Lesson topic glyphs float, catalogue icons wiggle on hover, active algorithm markers breathe, linear search has a moving inspected-prefix meter, and hash keys animate into their actual buckets. Existing quiz celebrations and stack/queue/merge layout motion remain. Motion-off and OS reduced-motion CSS suppress animations; the layout hook also cancels active browser animations.

## Verification

122 tests across eight files passed, including schema validation, immutable best-score updates, completion rules, SSR-safe construction, persistence/reload, corrupted data, blocked reads/writes, reset failure, and other-tab storage events. Lint, type checking, and production build passed.

Production-build browser checks completed the Stacks challenge plus six quiz questions; the dashboard showed one finished lab after reload. A wrong retry kept 6/6 best and completion. The catalogue displayed Completed. Reset cancellation preserved progress; confirmation cleared it, updated a second tab, and stayed cleared after reload. Sorting Detective was played through all three cases; its 6/6 finished score persisted after reload. Mobile dashboard was visually inspected at 390×844 with document width 390px. The motion toggle changed the floating icon animation from `mascot-float` to `none`. No captured warnings/errors in checked flows. Blocked-storage cases were tested at the store boundary, not by changing browser privacy settings.

Desktop screenshot: `saved-progress-preview.jpg` (real Stacks completion before testing reset).

No commit, push, or deployment was performed for this checkpoint.
