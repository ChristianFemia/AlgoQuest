# Checkpoint 6 — Linear Search and Hash Tables

December 9, 2026. Two complete lessons added through the existing trusted registry; eight lessons total. No new dependencies, services, or original lecture files.

## Behavior

Linear search scans unsorted data and stops at the first match. Hashing builds a fixed-capacity integer set and then looks up a key. Learners choose linear probing or chaining and 3, 5, 7, or 11 buckets. Traces expose collisions, wraparound, duplicates, full-table rejection, load, bucket visits, and equality comparisons. Both labs provide reversible playback, custom inputs, highlighted pseudocode, two prediction questions with hints, six-question quizzes, explanations, and analysis.

## Evidence

Lint, type checking, 106 tests across seven files, and production build passed. Independent search/set oracles verify results, including full-table rejection. Tests cover frozen snapshots, deterministic traces, empty/missing/duplicate/negative keys, validation, capacity, and bounded traces.

Browser verification on the production build checked keyboard stepping, search completion (index 3 after four comparisons), empty search (zero comparisons), challenge grading, probing lookup 4→0→1 (three comparisons), chaining lookup (one bucket visit, three comparisons), mode changes/reset, invalid-input feedback, quiz wrong-answer feedback, and motion-off navigation. At 390px both lesson document widths remained 390px; hash form and controls were visually reviewed. No captured browser warnings or errors in these flows.

Previews: `linear-search-preview.jpg`, `hash-table-preview.jpg`. Source coverage and corrections are documented in `lesson-reviews/linear-search.md` and `lesson-reviews/hash-tables.md`.

No commit, push, or deployment performed. Saved progress and final portfolio PDF remain separate milestones.
