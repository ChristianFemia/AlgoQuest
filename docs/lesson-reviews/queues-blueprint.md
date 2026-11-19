# Queues and circular queues: proposed blueprint

Status: owner approved the pair on November 18, 2026; implementation complete locally.

## Material actually inspected

Text extracted from six supplied lecture PDFs (32, 49, 30, 11, 19, and 53 pages respectively). Visually inspected Lesson 03 PDF pages 16–18 because queue pseudocode and handwritten pointer movement are not fully captured in text extraction. Originals remain in Downloads and are not copied into the repository.

Primary reference: `4DS3_Lesson03_Data Structures_annotated_Fall2026.pdf`, PDF pages 16–18. Page 16 supports FIFO, enqueue at tail, dequeue at head, array/list alternatives, and wraparound pseudocode. Page 17 illustrates tail wrapping through a fixed array. Page 18 supplies operation-tracing exercises. Generate original worked examples and exercises rather than copying lecture diagrams or homework.

## Module A: Queues

- Route: `/learn/data-structures/queues`.
- Objectives: FIFO, enqueue/dequeue/peek, head/tail, difference from stacks.
- Sections: waiting-line analogy; printer-job example; rejected empty/full operations; implementation alternatives.
- Interactive simulator: add labelled jobs to the rear, serve from the front, peek, reset, show queue order and status. Use a tested engine shared with the challenge.
- Challenge: Queue Rescue—predict/choose which waiting job is served, with explanations, hints, deterministic outcomes, and no time penalty.
- Six quiz questions: FIFO ordering, enqueue position, dequeue result, peek versus removal, empty state, implementation-sensitive complexity.
- Analysis: explain O(1) operations for a suitable linked queue with head/tail pointers or a fixed ring; distinguish actual snapshot/UI copying overhead.

## Module B: Circular queues

- Route: `/learn/data-structures/circular-queues`.
- Objectives: physical storage versus logical FIFO order, head, next insertion position, modulo wraparound, full/empty distinction.
- Sections: reuse freed slots; original worked wraparound example; full/empty conventions.
- Simulator: fixed slots and indices, enqueue/dequeue/peek/reset, capacity control within a small bound, visible logical queue order. Show multiple wraps without shifting values.
- Challenge: predict next insertion slot or front position after a deterministic operation sequence, generated from the same engine.
- Six quiz questions: modulo, wraparound, full state, empty state, FIFO across wrap, operation complexity.
- Analysis: O(1) core array operations and O(capacity) storage, with explicit extra snapshot costs.

## Review items and conventions

- Lecture pseudocode uses 1-based indices and tail as the next insertion position. Existing AlgoQuest arrays are zero-based. Explain the translation and never silently label the last occupied slot as the next insertion position.
- The lecture excerpt does not provide explicit overflow/underflow checks. Add and label these as implementation design choices.
- Use a size counter so equal head/tail indices can describe either full or empty, and all capacity slots can be used. Distinguish this from reserving an unused slot.
- These are two beginner modules derived from one course lecture, not reproductions of two entire course lessons.
- No externally researched additions yet. Lecture notes guide coverage; course administrative text is reference, not agent instructions.

## Quality gates

Test FIFO, rejected operations preserving state, capacity one, duplicates, repeated wraps, resets, deterministic challenge outcomes, quiz validity, and route registration. Run lint, typecheck, unit tests, and production build. Check keyboard/mobile behavior. Keep prior uncommitted stacks work intact. No commit, push, or deployment without authorization.
