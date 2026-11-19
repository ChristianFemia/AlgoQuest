# Architecture and design decisions

## Problem and audience

Younger beginners often struggle to connect abstract descriptions to algorithm behavior. AlgoQuest will pair worked examples with deterministic traces, games, and feedback.

## Separation of concerns

Pure algorithm → immutable event trace → player state (event index) → visualizer.
The lesson registry supplies explanatory content and trusted component IDs; it cannot execute arbitrary browser code. Games will derive questions from the same engine to preserve consistency.

This separation supports the 4DS3 critical-design requirement: engine correctness can be tested independently, while UI changes cannot silently change the algorithm. Complete snapshots simplify rewind compared with reversible deltas, at the cost of memory and copy time. A future bounded/recomputed trace could reduce memory but complicate seek behavior.

## Routes and content

`/`, `/learn`, `/about`, and lessons for insertion sort, stacks, queues, circular queues, binary search, and merge sort exist. `/learn/[...slug]` statically generates published lessons, preserving nested topic URLs. Draft entries are listed as upcoming and have no fake working lesson links. Only published lesson entries receive routes. Here “published” describes availability in the local app; remote deployment is a separate approval step. The typed schema includes objectives, sections, terminology, quizzes, challenges, analysis, and provenance. Registry validation checks completeness, quiz answers, safe unique slugs, and implemented component IDs before generating routes.

## Styling and accessibility

System fonts avoid network font requests. CSS handles the static illustration without a visualization library. Semantic landmarks, a skip link, visible focus, responsive layouts, non-color upcoming labels, and a reduced-motion rule are included. The static homepage illustration has a text description. Browser QA results belong in checkpoint notes; automated unit tests alone do not prove accessibility.

## Data and hosting

The MVP needs no server data, authentication, tracking, or secrets. Future local progress needs versioned schema validation and SSR-safe access. Original lecture files stay in ignored local directories. Public projections of lesson content must exclude private source paths/provenance. Hosting and public source creation require owner approval.

## Player and exercises

Playback uses a pure reducer for bounded indexing, play/pause, replay, reset, and speed. A client hook owns one interval and cleans it up on pause, completion, speed change, or unmount. Each applied input remounts the player, preventing stale timers and restoring index zero. Invalid input leaves the current trace intact. Text-only state changes avoid spatial motion; playback never starts without a learner action.

The view projection hides the logical gap and displays the held key separately, preventing copied storage values from appearing as extra data. Full snapshots preserve deterministic rewind. Sorting Detective derives its before/after states and correct action from the tested engine, uses fixed cases, rotates answer positions, and awards points for correct reasoning rather than speed. Quiz answers and scores are not persisted yet. Algorithm-specific analysis is a trusted component slot within a shared lesson layout.

## Queue lessons

Queues and Circular Queues share one pure size-counted ring engine. Frozen state snapshots contain storage slots, head, next-insertion tail, and size; event results distinguish success, empty, and full. Head/tail advance modulo capacity, with all slots usable. No repeated shift is used. Each successful enqueue/dequeue copies slots for immutable teaching snapshots (O(C)), distinct from constant-time core slot/index operations.

The FIFO lesson shows logical waiting order. The circular lesson additionally shows physical slots and indices. A reducer stores at most 50 frames; navigation restores earlier snapshots, and a new action truncates the future branch. Capacity changes and resets create fresh state. Challenge questions derive their reference outcomes from the same engine. Public lesson data omits source paths; internal review notes retain lecture-page provenance.

## Search and divide-and-conquer traces

Binary Search uses inclusive low/high bounds and returns any matching occurrence. It refuses unsorted inputs instead of silently sorting them. Events share one frozen array copy; probe/narrow/found/not-found states support the existing player. O(log n) query cost is separated from O(n) input validation/copying and O(log n) retained step metadata.

Merge Sort uses zero-based half-open ranges and an explicit output buffer. Full-array snapshots change only when a merge commits, so partial output never falsely duplicates or loses items in the main array. Values carry original indices to demonstrate stable left-first tie handling. Every retained array/run/buffer is frozen. The underlying O(n log n) sort and O(n) auxiliary buffers are distinguished from the teaching trace's O(n² log n) upper bound. Both new activities derive their answers from the engines. Shared player controls are reused rather than duplicated.
