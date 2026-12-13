# Checkpoint 16 — Pip’s mission hub

December 13, 2026. Replaced the promotional homepage with a mission hub using the lesson player's lavender panels, Pip artwork, algorithm boards, and controls. The main action resumes the first unfinished visited lesson, otherwise suggests the next incomplete lesson. New visitors start Cargo Shuffle; learners who complete all eight are directed to the final boss. The preview board matches the suggested mission, using existing engine frames generated on the server. Public client summaries omit lecture provenance and quiz data.

An ordered eight-mission path shows completed, current, in-progress, and available lessons. Every lesson remains accessible; nothing is locked. The final boss appears as the destination and remains playable at any time. A native expandable Try it out panel holds the sorting demo and short guide. The demo code loads only after opening it and unmounts when closed, stopping playback. Existing local progress and checkpoints use the same schema and keys.

Validation: lint, type checks, all 182 tests across 15 files, production build, formatting, and diff checks passed. Four new tests verify fresh starts, resume priority, skipping complete lessons, boss recommendation, and partial-score handling. Browser checks covered new visitors, lesson entry, Continue restoring step 3 after reload, mission path navigation, lazy demo opening/stepping/closing, eight-complete boss entry, desktop at 1024px, mobile at 390×844 without horizontal overflow, and motion-off. No captured browser warnings or errors.

Preview: `mission-hub-preview.jpg`. Local changes only; no commit, push, or deployment performed.
