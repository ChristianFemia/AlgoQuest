# Checkpoint 9 — Adventures across the curriculum

December 9, 2026. Local extension of the approved Signal Run direction to the seven other lessons. All eight lessons now have a three-chapter adventure with Pip.

| Lesson          | Adventure          | Main decisions                                                        |
| --------------- | ------------------ | --------------------------------------------------------------------- |
| Insertion sort  | Cargo Shuffle      | Lift a key, shift larger cargo, place it in the gap; handle ties      |
| Queues          | Cloud Courier      | Dispatch oldest, add at back, peek, detect underflow                  |
| Circular queues | Orbital Dock       | Wrap Tail, reuse freed slots, reject overflow                         |
| Binary search   | Signal Splitter    | Probe midpoint, retain the possible half, detect absence              |
| Merge sort      | Archive Weavers    | Split, compare heads, take left/right, copy buffer; preserve ties     |
| Linear search   | Crate Detective    | Inspect sequentially, stop at first match, handle absence/empty input |
| Hash tables     | Collision Workshop | Hash, probe or chain, compare keys, detect duplicates/missing keys    |

## Implementation

A shared typed adventure shell consumes frames derived from the existing pure engines. Every chapter begins with a prediction, followed by buttons for actual engine actions. An out-of-order choice changes feedback only, not the engine frame. Learners can rewind and request a hint that includes the next action. End-of-chapter feedback compares the original prediction with the result. No punitive scoring is introduced.

Each concept has a board: array/cargo rail, dispatch slots, a physical ring, sorted/unsorted scanners, merge runs and output buffer, or grouped hash buckets. Insertion frames show the held key and gap rather than displaying shift snapshots as duplicate cargo. Merge records retain origin IDs. Hash buckets group colliding chain keys at the same physical bucket. Queue frames retain the existing head/tail convention.

Mission names and taglines appear in the catalogue and lesson headers. A route key resets adventure state when navigating directly between lessons. Chapters receive focus on advancement; native radios, labelled buttons, visible hints, status feedback, and reduced-motion controls are preserved. Mobile has compact merge/bucket layouts and links between actions and current mission data.

The original Stack adventure remains in place. Existing quizzes, prediction challenges, sandboxes, analysis, and saved progress are retained. Guided adventures restart on reload and do not award saved completion; this is stated in the interface.

## Validation

149 tests across ten files passed. New tests complete all 21 chapters, validate schemas/unique scene IDs and bounded frames, reject invalid actions, rewind and reset, compare independent expected results for sorting/searching, and verify FIFO, ring overflow/wraparound, hash collision placement/chaining/duplicates, and stable merge order. Lint, TypeScript, formatting, and production build passed.

Browser checks played all three chapters of each of the seven new missions to completion, using the visible hint when needed. Checked wrong prediction/incorrect-action feedback, queue underflow, held-key insertion, stable merging, ring wraparound, hash probing/chaining, rewind, keyboard activation, and direct lesson switching (fresh engine step 1). At 390px the hash mission fit the viewport, with working action/data navigation. Motion-off stopped Pip animation. No captured browser warnings/errors in the checked flows.

Representative desktop screenshot: `orbital-dock-preview.jpg`.

No new dependencies, private source assets, commit, push, or deployment for this checkpoint.
