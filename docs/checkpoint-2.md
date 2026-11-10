# Checkpoint 2: insertion-sort lesson

## Delivered

Local route: `/learn/sorting/insertion-sort`. The catalogue links only to available lessons; draft lesson URLs return 404. The shared lesson template supports objectives, worked examples, terminology, registered interactive components, quizzes, and algorithm-specific analysis. Registry validation rejects unsafe/duplicate slugs, incomplete published content, invalid quiz answers, and unsupported interactive components. `published` describes local route availability, not a remote deployment.

The lesson includes the card-sorting analogy, sorted-prefix invariant, stability, a worked example, custom integer inputs, four presets, held-key and gap states, comparison/shift counters, pseudocode highlighting, rewind, reset, play/pause/replay, and three playback speeds. The pure playback reducer clamps navigation and ignores late timer ticks after pause. Applying a new input remounts the player and cleans up its interval.

Sorting Detective uses three deterministic cases from the actual insertion-sort engine. It shows the before/after snapshots, rotates answer positions, provides hints and retries, and awards 2 points for an unaided first answer or 1 after a hint/retry. The six-question quiz provides explanatory feedback and unlimited retries. Quiz answers and challenge scores are session-only.

## Validation performed

- `npm run check`: lint, type checking, all 43 tests across three files, and production build passed.
- Unit tests retain the original exhaustive 1,093-input engine comparison, plus parser limits, safe integers, playback boundaries/reset/replay, logical-gap value preservation, deterministic challenges/scoring, quiz grading, and published-route registry validation.
- Browser: stepped through comparison/shift and rewind; checked invalid input feedback; played an empty array to completion; checked play/pause and input replacement during playback; confirmed keyboard Enter stepping and visible focus.
- Browser: completed all three challenge rounds with a retry and a hint, obtaining the expected 4/6 score; checked incorrect quiz feedback/retry and then all six correct answers (6/6).
- Mobile: 390px layout with 32 maximum-length safe integers; document width equals viewport width (390px), while the array scrolls inside its panel. Pseudocode wraps to avoid page overflow.
- Navigation: catalogue lesson link resolves; unfinished stack route returns 404. Final reviewed browser error/warning log was empty.
- Visual evidence: `insertion-sort-preview.png`.

## Design trade-offs for the portfolio

Complete immutable snapshots make playback and rewind deterministic but add trace-generation and storage overhead beyond the in-place algorithm. The view treats copied raw storage separately from the logical gap and held key, preventing the false impression of added/lost data. Text labels and borders identify comparison/gap/prefix states independently of color. Playback is opt-in and has no spatial animations or transitions.

## Remaining work

Stacks/queues/circular queues, Queue Rescue, local progress persistence, binary search, approved release, and the final PDF remain. This checkpoint is local and uncommitted; GitHub still contains the approved foundation commit. Automated browser tests and a full screen-reader audit are not yet included. The seven previously reported moderate development-only lint dependency advisories remain unchanged.

Suggested commit after review: `feat: add interactive insertion-sort lesson and prediction challenge`.
