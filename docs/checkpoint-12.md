# Checkpoint 12 — All lessons use guided activities

December 9, 2026. Converted Insertion Sort, Circular Queues, Binary Search, Merge Sort, Linear Search, and Hash Tables using the existing lesson-player shell, Pip adventures, and algorithm engines. No new dependencies.

Insertion Sort has 20 screens; the other five conversions have 19. Each includes an introduction, three predict/experiment/discover chapters, individual challenges, six individual quiz questions, and results. Notes and the existing free-play visualizers remain separate views. Incorrect engine choices keep the frame unchanged; hints expose the next actual engine action, and rewind allows revisiting earlier frames.

Each lesson has its own validated checkpoint discriminator. All eight lessons resume their screen and question mastery independently. Completed experiments remain unlocked; unfinished experiments restart from their first frame. Old Stacks and Queues records remain compatible. Sorting Detective retains two points for a first correct answer and one after a hint or retry, with penalties persisted across reloads. Best activity scores remain preserved when starting over. Existing activity identifiers, completion requirements, and storage reset behavior are retained.

Validation: lint, TypeScript, 173 tests across 13 files, and production build passed. New tests cover all six screen sequences, engine-derived action choices, scoring, checkpoint serialization, preservation of best scores, and isolation across all eight lessons.

Browser verification completed every experiment, challenge, and quiz in all six conversions. Checked wrong-action gating and incorrect-answer retries; Binary Search restored final results after reload. Sorting Detective retained a hint penalty after reload and finished with the expected 4/6 points. Notes and the Insertion Sort sandbox remained available. Stacks restored step 4 of 18 and Queues step 7 of 19. Merge and hash-table boards fit a 390×844 viewport without horizontal overflow, with footer navigation available. Motion-off disabled screen animation. No captured console warnings or errors.

Preview: `remaining-flows-preview.jpg`. Changes are local; no commit, push, or deployment performed for this checkpoint. Production verification and the portfolio PDF remain next.
