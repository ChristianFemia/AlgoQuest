# Circular queues: source coverage and design review

Primary private source: `4DS3_Lesson03_Data Structures_annotated_Fall2026.pdf`, PDF pages 16–18. Text extraction was supplemented by visual inspection of these pages, including handwritten head/tail updates.

- Page 16: FIFO, enqueue at tail, dequeue at head, array/list implementation alternatives, index-wrap pseudocode.
- Page 17: worked fixed-array tail wraparound, visually confirmed.
- Page 18: operation tracing as a learning objective. Original site examples use different labels and sequences; no lecture images or homework reproduced.

Our design adds explicit overflow/underflow results, zero-based indices, size-counted full/empty states, a 1–8 capacity control, immutable snapshots, and bounded history. Lecture indices are one-based and the excerpt does not define explicit full/empty checks; these are documented implementation choices rather than claims of exact lecture reproduction. No external research additions.

Coverage: beginner explanation, objectives, worked examples, meaningful simulator, engine-backed prediction challenge, six explained quiz questions, and cost analysis are included. The pure core slot/index operations are constant-time; actual successful immutable transitions copy O(C) slots. FIFO display costs O(n).

The public registry deliberately omits private source paths. Originals remain outside Git. Detailed lecture annotations not captured by text were not treated as fully extracted; visually checked queue diagrams informed only the covered pages. See queues-blueprint.md for the approved plan and checkpoint-3.md for verification.
