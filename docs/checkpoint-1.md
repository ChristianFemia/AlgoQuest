# Checkpoint 1: foundation

## Delivered

Next.js 16.4.6, React 19.3.0, TypeScript strict mode, Tailwind 4.3.3, Vitest 5.1.0, shared responsive layout, homepage, catalogue, About, typed lesson contract, five draft registrations, frozen insertion-sort traces, tests, CI, and design/portfolio notes. No Git repository or remote resources were created.

## Verification

Lint, type checking, 17 tests across two files, and production build passed after clean dependency installation. Tests cover all 1,093 arrays over {-1,0,1} of lengths 0–6, independently expected outputs, exact trace states, counters, validation, and maximum-size bounds. Browser review covered homepage and catalogue at 390px and desktop size; homepage/catalogue document widths equal viewport widths at 390px. Browser error/warning log was empty in reviewed flows.

## Setup issues resolved

- Vitest requires Node 22 type definitions; replaced the scaffold Node 20 types.
- npm initially omitted Rolldown native optional packages from the lockfile. Regenerated dependencies and lockfile from a clean state; the lock now includes Mac and Linux optional bindings.
- A sandboxed Next.js build failed because its CSS compiler needed a local process port. An approved build with a fresh cache passed.
- Invalid-input test tables initially spread arrays as test arguments; corrected the fixture shape. Algorithm implementation was unchanged.

## Remaining limits

`npm audit` reports seven moderate advisories in the development-only typescript-eslint/minimatch chain; compatible `npm audit fix` did not remove them. No forced major overrides were applied. Full accessibility certification, screen-reader QA, and interactive flow testing remain future work. Reduced motion currently has no animated UI to exercise. No lessons, games, quiz UI, progress, GitHub publication, or deployment are claimed complete.

Next: review the foundation, then implement the insertion-sort lesson and player described in next-milestone.md. Suggested future commit: `feat: scaffold AlgoQuest and insertion-sort trace engine`.
