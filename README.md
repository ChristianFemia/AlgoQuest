# AlgoQuest

An interactive learning site for data structures and algorithms, built for beginners ages 13–17 as a McMaster 4DS3 final portfolio project. Learners help Pip solve short missions, make predictions, operate real algorithms, and explain what happened.

**[Live demo](https://algoquest.christianfemia.com)** · [Vercel fallback](https://algo-quest-tau.vercel.app) · [Source](https://github.com/ChristianFemia/AlgoQuest)

![AlgoQuest mission hub](docs/design-polish-preview.jpg)

## What you can do

- Start or resume a lesson from Pip’s mission hub, with a path through eight available missions.
- Work through one prediction, experiment, challenge, or quiz question at a time. Use Notes for explanations, pseudocode, and complexity, or Sandbox for custom inputs and playback.
- Get explanations, hints, unlimited retries, animated feedback, and a motion toggle that respects system reduced-motion preferences.
- Save lesson checkpoints and best scores in the browser; review completion at `/progress`.
- Play the [Launch Control final boss](https://algoquest.christianfemia.com/boss): 20 moves connecting insertion sort, binary search, and FIFO dispatch, with a saved Glitch Breaker badge.

| Lesson                                                                                        | Mission            | Concepts                                               |
| --------------------------------------------------------------------------------------------- | ------------------ | ------------------------------------------------------ |
| [Insertion sort](https://algoquest.christianfemia.com/learn/sorting/insertion-sort)           | Cargo Shuffle      | Held key, sorted prefix, shifts, stability             |
| [Stacks](https://algoquest.christianfemia.com/learn/data-structures/stacks)                   | The Signal Run     | Push, pop, peek, LIFO, overflow/underflow              |
| [Queues](https://algoquest.christianfemia.com/learn/data-structures/queues)                   | Cloud Courier      | Enqueue, dequeue, peek, FIFO                           |
| [Circular queues](https://algoquest.christianfemia.com/learn/data-structures/circular-queues) | Orbital Dock       | Physical slots, modulo wraparound, full/empty states   |
| [Binary search](https://algoquest.christianfemia.com/learn/searching/binary-search)           | Signal Splitter    | Sorted-input requirement, midpoint, shrinking interval |
| [Merge sort](https://algoquest.christianfemia.com/learn/sorting/merge-sort)                   | Archive Weavers    | Divide and conquer, output buffers, stable ties        |
| [Linear search](https://algoquest.christianfemia.com/learn/searching/linear-search)           | Crate Detective    | First match, unsorted input, exhaustive absence check  |
| [Hash tables](https://algoquest.christianfemia.com/learn/data-structures/hash-tables)         | Collision Workshop | Probing, chaining, load factor, collision handling     |

## Run locally

Requires Node.js **22.12+** and npm. Run from the repository root:

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No environment variables, accounts, database, external fonts, or paid services are needed.

```sh
npm run check         # ESLint, TypeScript, unit tests, production build
npm run format:check  # Prettier
npm run build
npm start            # Serve the production build on port 3000
```

`npm run test:watch` runs tests while developing; `npm run format` formats the project. GitHub Actions runs the same quality checks on pushes to `main` and pull requests. The current suite contains **182 tests across 15 files**, covering engines, immutable traces, edge cases, challenges, registry validation, progress persistence, lesson flows, and the boss. Unit tests complement manual browser verification; they do not establish full accessibility compliance.

## Design and implementation

Next.js App Router, React, TypeScript, CSS, and Vitest. Algorithms run as pure functions that produce immutable snapshots; the interface consumes those snapshots for deterministic stepping and rewind.

```text
src/app/                    Routes, metadata, and styles
src/content/                Typed lesson content and public summaries
src/lib/algorithms/          Pure algorithm engines and challenge logic
src/lib/lesson-flow/         Checkpoint validation and guided-flow rules
src/lib/progress/            Browser storage and mission selection
src/lib/boss/                Connected boss mission and its saved state
src/components/             Mission hub, lesson player, visualizers, and Pip
src/types/                  Lesson contract and trusted component identifiers
tests/                      Engine, content, and state regression tests
docs/                       Design notes and development history
```

Read the [architecture](docs/architecture.md) for component boundaries and trade-offs, and the [algorithm design notes](docs/algorithm-design.md) for insertion-sort events, counting conventions, and invariants. The [documentation index](docs/README.md) distinguishes current guidance from historical checkpoints.

## Complexity and limitations

The lessons distinguish the underlying algorithm from the cost of recording its execution. For example, in-place insertion sort uses O(1) auxiliary space and O(n²) worst-case time. This teaching engine stores full array copies: with O(n²) events and O(n) work per snapshot, its worst-case generation time and retained storage are O(n³). At most 32 inputs bound the insertion-sort trace to 1,056 events. Operation counts are defined educational proxies, not timing benchmarks.

- Input sizes and histories are bounded so experiments remain manageable. Hash tables use fixed capacity, with no deletion or automatic resizing.
- Progress is local to one browser and origin. It does not sync between devices or between the custom domain and Vercel fallback. Blocked storage falls back to the current visit.
- `algoquest.progress.v1` stores lesson activity scores, completion, current screen, and correct-question flags. Sorting Detective also stores hint/retry penalties and case points. Selected answer options and personal information are not stored.
- Unfinished experiments restart at their first engine frame; completed screens remain unlocked. Restarting a lesson preserves best scores.
- `algoquest.boss.v1` separately stores the boss checkpoint and earned badge. The lesson dashboard reset clears lesson progress only; replaying the boss preserves its badge. Clearing site data removes both records.
- There are no accounts, analytics, tracking, or runtime AI calls. Original lecture PDFs are excluded from the repository. Internal authoring notes reference source pages; public lesson exports omit source paths.
