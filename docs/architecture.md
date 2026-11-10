# Architecture and design decisions

## Problem and audience

Younger beginners often struggle to connect abstract descriptions to algorithm behavior. AlgoQuest will pair worked examples with deterministic traces, games, and feedback.

## Separation of concerns

Pure algorithm → immutable event trace → player state (event index) → visualizer.
The lesson registry supplies explanatory content and trusted component IDs; it cannot execute arbitrary browser code. Games will derive questions from the same engine to preserve consistency.

This separation supports the 4DS3 critical-design requirement: engine correctness can be tested independently, while UI changes cannot silently change the algorithm. Complete snapshots simplify rewind compared with reversible deltas, at the cost of memory and copy time. A future bounded/recomputed trace could reduce memory but complicate seek behavior.

## Routes and content

`/`, `/learn`, `/about` exist. Planned lessons will use `/learn/[...slug]`, preserving nested topic URLs. Draft entries are listed as upcoming and have no fake working lesson links. Only reviewed, published lessons should receive public routes. The typed schema includes objectives, sections, terminology, quizzes, challenges, analysis, and provenance. Schema validation and published-only routing are next-milestone work.

## Styling and accessibility

System fonts avoid network font requests. CSS handles the static illustration without a visualization library. Semantic landmarks, a skip link, visible focus, responsive layouts, non-color upcoming labels, and a reduced-motion rule are included. The static homepage illustration has a text description. Browser QA results belong in checkpoint notes; automated unit tests alone do not prove accessibility.

## Data and hosting

The MVP needs no server data, authentication, tracking, or secrets. Future local progress needs versioned schema validation and SSR-safe access. Original lecture files stay in ignored local directories. Public projections of lesson content must exclude private source paths/provenance. Hosting and public source creation require owner approval.
