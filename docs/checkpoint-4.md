# Checkpoint 4: binary search and merge sort

November 18, 2026. At the owner's request, the completed stacks/queues work and custom-domain notes were committed and pushed first as `a2c9b56` (`feat: add stack and queue learning modules`). This checkpoint's new lessons remain local and uncommitted.

## Delivered

- `/learn/searching/binary-search`: sorted-input validation, target input, low/high/mid/probes, candidate/discarded/found labels, immutable trace, play/pause/rewind/reset/speed, original examples, two prediction questions, six-question explained quiz. Empty inputs and missing targets terminate safely; duplicates may return any matching index.
- `/learn/sorting/merge-sort`: recursive splits, leaf/base cases, sorted-run comparisons, output-buffer placements, completed merge snapshots, original-index stability labels, shared playback controls, original examples, two prediction questions, six-question quiz.
- Six registered lesson routes, catalogue entries, updated status copy, and source-linked authoring notes. No raw source files or lecture images included. Visual overhaul remains on the separate roadmap.

## Validation

Final `npm run check` passed: lint, type checking, 90 tests across six files, and production build. New tests check exact bounds, duplicate-match policy, invalid/unsorted input, trace freezing/limits, counts, deterministic exercises, exhaustive small-input search membership, stable merge results, and preservation of all occurrences through intermediate buffers. Merge-sort checks cover all 1,093 arrays of lengths 0–6 over {-1,0,1}; search checks query their sorted forms with five targets.

Browser checks against production build:

- Search finds 7 at index 3 in [1,3,5,7,9] with 2 probes; Previous restores the preceding probe.
- Unsorted [9,1,3] is rejected; blank input reaches not-found with an empty interval. Keyboard Enter advances playback.
- Merge [2,2] finishes with original indices 0 then 1, one head-to-head comparison, and two buffer placements. Rewind restores the merged state. A three-value input shows unequal split halves correctly.
- Both modules' six quiz answers and two exercise answers checked successfully (6/6 and 2/2 for each).
- At 390px, maximum-length 32-item inputs in both lessons keep document width equal to viewport width. Temporary viewport overrides reset after testing.
- Final merge view shows actual remaining left/right runs and output; split point labels are limited to split/merge activity. The search view labels the applied target separately from the editable field.
- Final reviewed browser error/warning log was empty. Evidence: merge-sort-preview.png.

## Costs and limits

Binary search counts conceptual midpoint probes, not JavaScript comparison operators. Input validation and copying are O(n), separate from the O(log n) query and O(1) auxiliary query state. At 32 values its trace uses at most 14 events.

Merge sort counts head-to-head comparisons and placements into merge buffers, including leftovers. It excludes copy-back assignments and loop checks. The underlying algorithm uses O(n log n) time and O(n) buffers; full retained snapshots have an O(n² log n) upper bound and stay below 512 events at the 32-item cap.

No progress persistence, broader game catalogue, spatial animation, or new external service was added. Full screen-reader testing and a persisted browser-test suite remain future work. User-scoped Vercel setup and the already-connected deployment were not changed.

Suggested commit after review: `feat: add binary-search and merge-sort learning modules`.
