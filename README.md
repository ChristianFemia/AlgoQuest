# AlgoQuest

A beginner-friendly 4DS3 portfolio exploring data structures and algorithms through clear explanations, real algorithm traces, and interactive lessons and games.

Repository: [ChristianFemia/AlgoQuest](https://github.com/ChristianFemia/AlgoQuest) (currently private).

Live site: [AlgoQuest](https://algoquest.christianfemia.com) ([Vercel fallback](https://algo-quest-tau.vercel.app)).

## Run locally

Use Node.js 22.12+ and npm. From this directory:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Available routes: `/`, `/learn`, `/about`, `/learn/sorting/insertion-sort`, `/learn/data-structures/stacks`, `/learn/data-structures/queues`, `/learn/data-structures/circular-queues`, `/learn/searching/binary-search`, `/learn/sorting/merge-sort`, `/learn/searching/linear-search`, `/learn/data-structures/hash-tables`, `/progress`.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

`npm run format` formats source, and `npm run format:check` verifies it. `npm run check` runs all four quality gates; `npm run test:watch` watches unit tests.

## Current checkpoint

- Responsive mission hub with Pip, a saved-progress Continue action, current mission board preview, eight-step mission path, final boss destination, and an optional sorting demo. Shared navigation/footer and About page.
- Branded Open Graph/Twitter previews, lesson-specific share titles, visible keyboard focus, readable mission labels, and narrow-screen controls.
- Shared visual action feedback across all lessons: Pip reactions, success/retry board outlines, experiment celebrations, and quiz explanations. Motion controls and reduced-motion preferences disable the effects.
- Clear upcoming labels; draft lessons are not linked as working activities.
- Validated lesson registry with eight available lessons, each with a three-chapter Pip adventure.
- Insertion-sort lesson, worked examples, pseudocode, playback controls, custom integer inputs, and operation counts.
- Three-case Sorting Detective challenge and six-question quiz with hints, explanations, and retries.
- All eight lessons use a guided flow: introduction, separate prediction/experiment/discovery screens, individual challenges and quiz questions, and results. Includes Back/Continue, saved checkpoints, Pip, and separate Notes/Sandbox views. Stacks has 18 screens, Insertion Sort 20, and the others 19.
- Queue lessons with FIFO and physical-storage views, wraparound, bounded history, capacity controls, challenges, and six-question quizzes.
- Binary Search and Merge Sort lessons with immutable playback traces, custom inputs, original prediction exercises, six-question quizzes, and explicit complexity assumptions.
- Linear Search with first-match traces on unsorted input, comparison counts, two prediction challenges, and six quiz questions.
- Hash Tables with linear probing/chaining, capacity experiments, load factor, build/lookup traces, two prediction challenges, and six quiz questions. No deletion or resizing.
- Final boss at `/boss`: a 20-move mission connecting insertion sort, binary search, and FIFO dispatch, with hints, retries, saved checkpoints, and a Glitch Breaker badge.
- Pure insertion-sort generator with frozen event snapshots and unit tests.
- CI workflow for lint, type checking, tests, and build (runs after an approved push).

Browser-saved progress tracks visited labs, best quiz/challenge scores, and completed activities across reloads. `/progress` provides a dashboard, continue links, and a confirmed reset. Guided lessons retain correctly answered question flags; starting over clears the current run while preserving best scores. Storage is validated, versioned, and browser-specific; blocked storage falls back to visit-only state. An expanded standalone game catalogue remains optional; adventures and prediction games are embedded in lessons. All eight lessons save their current screen and correctly answered question flags across reloads. Insertion Sort also retains Sorting Detective hint/retry penalties and case points. Unfinished experiments restart at their first engine frame; completed experiments remain unlocked. Completion remains tied to the existing quiz and challenge. The homepage includes an interactive insertion-sort demo with playback, stepping, and alternate puzzles. The playful visual theme includes topic colors, animated algorithm states, quiz celebrations, and a visit-level motion toggle that also respects reduced-motion preferences.

## Architecture

- `src/app/`: App Router pages and styling.
- `src/components/`: shared layout and module catalogue.
- `src/content/`: lesson registry.
- `src/types/`: lesson contract and trusted component identifiers.
- `src/lib/algorithms/`: UI-independent engines.
- `tests/`: correctness, trace, input-limit, and registry tests.
- `docs/`: design rationale, authoring workflow, and development notes.

The first engine accepts up to 32 safe integers and emits start/select/compare/shift/insert/complete events. Snapshots include the array, sorted prefix, counters, and held key where relevant. Counts include value-to-key comparisons and rightward shifts only, not loop checks or key insertions.

## Complexity and limitations

Insertion sort takes O(n) best-case and O(n²) average/worst-case time. Its underlying in-place procedure uses O(1) auxiliary space. This educational generator copies input and stores complete array snapshots: O(n²) best-case and O(n³) worst-case time and retained space, because each event copies O(n) values. Input is capped at 32, bounding traces to 1,056 events. These costs must be distinguished in the portfolio.

No accounts, database, analytics, external fonts, or paid APIs. Progress is stored locally using `algoquest.progress.v1`; it does not sync across devices or origins. The boss uses a separate `algoquest.boss.v1` key for its current move, completion flag, and earned badge; its confirmed restart preserves the badge. The lesson-progress dashboard reset only clears lesson progress. No personal information or selected answer options are stored. Each lesson additionally stores its screen index, unlocked checkpoint, and correct-question flags (seven for Stacks, nine for Insertion Sort, eight for the others). Insertion Sort stores assisted-case flags and points to preserve its hint/retry scoring. No original lecture material is published; `lesson-sources/` is ignored. Source filenames/page references belong in internal authoring notes; public lesson exports should omit private provenance details.

## Next milestone

See `docs/next-milestone.md`. The Stacks and Queues flows are pushed in `5895bd6` and `f0faeb5`. The other six guided lesson flows are complete locally; see `docs/checkpoint-12.md`.

## Deployment

The owner configured the Vercel deployment at https://algo-quest-tau.vercel.app. On November 10, 2026, the homepage and insertion-sort lesson returned HTTP 200. A browser smoke check sorted `[3, 1]` into `[1, 3]`, showing one value comparison and one rightward shift, with no browser warnings or errors in that flow. See `docs/deployment.md`.

On November 13, 2026, the custom domain returned HTTP 200 over verified HTTPS for the homepage and insertion-sort lesson. Use the custom domain as the primary portfolio link and the Vercel URL as a fallback.

Build command: `npm run build`; framework: Next.js. No environment variables are required. The GitHub repository is currently private; public portfolio access remains a separate step requiring approval. Keep the lockfile tracked.
