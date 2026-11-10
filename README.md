# AlgoQuest

A beginner-friendly 4DS3 portfolio exploring data structures and algorithms through clear explanations, real algorithm traces, and interactive lessons and games.

Repository: [ChristianFemia/AlgoQuest](https://github.com/ChristianFemia/AlgoQuest) (currently private).

## Run locally

Use Node.js 22.12+ and npm. From this directory:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Available routes: `/`, `/learn`, `/about`, `/learn/sorting/insertion-sort`.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

`npm run format` formats source, and `npm run format:check` verifies it. `npm run check` runs all four quality gates; `npm run test:watch` watches unit tests.

## Current checkpoint

- Responsive homepage, catalogue, shared navigation/footer, About page.
- Clear upcoming labels; draft lessons are not linked as working activities.
- Validated lesson registry with one available lesson and four upcoming modules.
- Insertion-sort lesson, worked examples, pseudocode, playback controls, custom integer inputs, and operation counts.
- Three-case Sorting Detective challenge and six-question quiz with hints, explanations, and retries.
- Pure insertion-sort generator with frozen event snapshots and unit tests.
- CI workflow for lint, type checking, tests, and build (runs after an approved push).

Not implemented yet: other lessons, Queue Rescue, persistent progress storage, deployment. Quiz answers and challenge scores are session-only and reset on reload. The homepage diagram is a labeled static illustration, not an interactive trace.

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

No accounts, database, analytics, external fonts, or paid APIs. Future progress is browser-local. No original lecture material is published; `lesson-sources/` is ignored. Source filenames/page references belong in internal authoring notes; public lesson exports should omit private provenance details.

## Next milestone

See `docs/next-milestone.md`. The insertion-sort lesson is implemented locally; review it before moving on to stacks and queues.

## Deployment (later, with approval)

The GitHub repository is currently private. Make it public with approval when the portfolio is ready; keep the lockfile tracked. Import it into Vercel using the Next.js preset and this app as the project root. Use `npm run build`; no environment variables are required. Verify current free-plan eligibility/limits first. The project is linked to the private `ChristianFemia/AlgoQuest` repository. No deployment has been created. Making the repository public and deploying the site remain later approval steps.
