# Checkpoint 3: queues and circular queues

Implemented locally on November 18, 2026, following owner approval of the source-backed blueprint. Prior uncommitted stacks and custom-domain work is preserved. No commits, pushes, or deployments were performed.

## Delivered

- `/learn/data-structures/queues`: FIFO lesson, original worked examples, bounded job simulator, enqueue/dequeue/peek/reset, capacity 1–8, history navigation, Queue Rescue prediction exercise, six explained quiz questions.
- `/learn/data-structures/circular-queues`: logical order and physical slots, explicit head/next-insertion tail/size, modulo wraparound, all-slots-usable full/empty convention, loadable worked trace, index prediction exercise, six quiz questions, complexity/trade-off discussion.
- Shared pure engine and frozen snapshots; invalid capacities/labels rejected; empty/full operations preserve state.
- Internal source reviews cite Lesson 03 pages 16–18 and distinguish source-supported coverage from implementation choices. No source originals or lecture diagrams were copied into Git.

## Validation

`npm run check` passed: lint, generated route types/TypeScript, all 68 unit tests across five files, and production build. Four lesson routes are statically generated. Queue tests include 4,000 operations compared with an independent FIFO model across capacities 1–8, plus snapshot immutability, capacity validation, repeated labels, exact wraparound states, capacity-one full/empty cases, and deterministic challenge reference answers.

Browser checks against the production build:

- Queue underflow, capacity change to 1, overflow preserving Map, Peek preserving size, FIFO dequeue, previous/next history.
- Circular worked trace: physical [Rope, Book, Torch, Coin], logical [Torch, Coin, Rope, Book], head=tail=2, size=4. Overflow rejected; Dequeue returns Torch and advances head to 3.
- Keyboard Enter activates Dequeue; branching after rewind discards the previous future.
- Each lesson's six quiz questions and two challenge questions checked with correct feedback (6/6 and 2/2 per module).
- Circular lesson at 390×844: page width 390; slot overflow contained in its focusable scrolling panel. Viewport override reset afterwards.
- No browser errors/warnings in the reviewed flows. Screenshot: circular-queue-preview.png.

## Design review and limits

React components keep algorithm logic in the shared engine, derive display order from state, and use reducer-driven event updates without effects. Inputs are labelled; status is announced; slots have textual head/tail labels independent of color. No new animations are introduced; the later visual roadmap remains separate.

The core ring algorithm performs O(1) slot/index work. Successful immutable simulator transitions cost O(C) due to snapshot copies; FIFO rendering costs O(n); bounded history retains at most 50 frames. These are stated explicitly in the lessons.

History, quizzes, and challenge results are session-only. Full screen-reader QA and persisted automated browser tests remain future work. The current Queue Rescue activity is a prediction exercise, not the future expanded game catalogue. Original lecture details beyond the visually reviewed pages have not been represented as fully extracted.
