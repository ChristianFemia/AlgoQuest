# Architecture and design decisions

## Problem and audience

AlgoQuest helps beginners ages 13–17 connect abstract algorithm descriptions to observable execution. It combines short explanations, real traces, original challenges, and feedback. The implemented curriculum comprises eight lessons and a connected final boss.

## Separation of concerns

```mermaid
flowchart LR
  Content[Typed lesson registry] --> Player[Guided lesson player]
  Engine[Pure algorithm engines] --> Trace[Immutable event snapshots]
  Trace --> Board[Visualizers and mission boards]
  Trace --> Games[Challenges and final boss]
  Player --> Board
  Player --> Progress[Validated browser progress]
  Progress --> Hub[Mission hub recommendation]
```

Engines are independent of React and testable with deterministic inputs. Complete snapshots make rewind and branching straightforward, at the cost of copying and retained memory. UI operation counters are educational proxies with documented definitions. They do not measure elapsed time or imply identical costs across algorithms.

## Routes and content

The App Router serves `/`, `/learn`, `/progress`, `/about`, `/boss`, and eight nested lesson routes. `/learn/[...slug]` statically generates published lessons from the validated registry. Content includes objectives, explanations, examples, quizzes, and explicitly registered component IDs; it does not execute supplied code. Public projections pass only the content needed by the client and exclude private source provenance.

The homepage recommends the first unfinished visited lesson, then the first incomplete lesson. When every lesson is complete, it recommends the boss. All lessons remain open. Mission-board previews reuse engine frames, rendered from server-provided summaries; the optional sorting demo loads only when expanded.

## Guided lessons and free play

Every lesson presents one screen at a time: introduction, three prediction/experiment/discovery chapters, individual challenges, six quiz questions, and results. Continue is gated by activity readiness or mastery. Hints and retries do not impose timers or lost lives. Sorting Detective awards two points on the first correct try and one after help or a retry.

Notes contain explanations, pseudocode, and algorithm/trace complexity. Sandbox retains custom inputs, operation counts, and playback. The player reducer handles bounded indexing, play/pause, replay, speed changes, and reset. Its interval is cleaned up when paused, finished, or unmounted. Applying a valid new input remounts the player; invalid input preserves the current trace.

## Algorithm representations

- **Insertion sort:** immutable full-array events; a view projection exposes the held key and gap so temporary storage duplicates do not appear as extra logical values. A strict greater-than comparison preserves stability.
- **Stacks:** pure push/pop/peek transitions with bounded capacity and explicit full/empty results.
- **Queues:** one size-counted ring engine supports FIFO and circular lessons. Frozen snapshots contain slots, head, next-insertion tail, and size. Indices advance modulo capacity; no repeated array shift is needed. Core operations are O(1), while copying an immutable snapshot costs O(C). Free-play history retains at most 50 frames and discards future frames after a branch.
- **Binary search:** inclusive bounds, shared frozen array, and probe/narrow/found/not-found events. Unsorted input is rejected. The query is O(log n); input validation and copying cost O(n).
- **Merge sort:** half-open ranges and separate output buffers. Full-array storage changes when a merge commits. Original indices expose stable left-first tie handling. Snapshot overhead is distinguished from the underlying O(n log n) sort.
- **Linear search:** first-match semantics on unsorted input, with an equality-comparison count. Empty and absent targets are represented explicitly.
- **Hash tables:** integer-set operations, normalized remainder, probing/chaining, bounded lookups, and fixed capacity. No deletion or resizing; an empty probing bucket can end an unsuccessful lookup because there are no tombstones.

The boss composes existing engines: sort [7, 2, 5], binary-search the sorted rail for crate 7, then peek/dequeue a FIFO launch queue. Incorrect choices leave state unchanged. Twenty gated moves lead to a saved badge.

## Browser persistence

The SSR-safe progress store uses validated `algoquest.progress.v1` records, merges stored activity results before writes, and listens for cross-tab lesson-storage changes. Each lesson has a checkpoint discriminator to reject mismatched records. Scores and completion are preserved across replays; selected answer options are not stored. An unfinished experiment resumes from its first frame, while completed screens stay unlocked.

The boss has a separate validated `algoquest.boss.v1` store. Its restart preserves the earned badge. The dashboard reset affects only lesson storage. Browser site-data removal clears both. Neither store syncs between devices or origins; storage failures produce a playable visit-only state.

## Presentation, accessibility, and hosting

System fonts, original SVG artwork, and CSS keep the app independent of font/image services. The interface provides semantic landmarks, a skip link, visible keyboard focus, labelled controls, non-colour completion text, reduced-motion handling, and a visit-level motion toggle. Lesson shells use small viewport units with persistent navigation and internal scrolling where needed. Browser checks complement unit tests; they are not a full accessibility certification.

Next.js generates the pages and branded social images. Vercel hosts the site, linked to GitHub. There are no runtime AI calls, API secrets, accounts, database, or analytics. Original course documents remain outside tracked source. The latest verification and public-access requirements are recorded in the submission checklist.
