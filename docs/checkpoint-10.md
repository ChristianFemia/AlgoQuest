# Checkpoint 10 — Stacks as a guided lesson flow

December 9, 2026. Stacks pilots the approved one-activity-at-a-time direction. The other seven lessons retain their existing pages and adventures for this review.

## Screen sequence

1. Welcome / introduction.
2. Three Signal Run chapters, each divided into prediction, experiment, and discovery screens (nine screens).
3. One standalone prediction challenge.
4. Six quiz questions presented individually.
5. Results with progress and next-lesson links.

There are 18 screens. Continue is enabled only when the required prediction, operation, or correct answer is complete; introductory and explanatory screens are self-paced. A checked mistake shows an explanation and retry. Back revisits earlier screens without erasing mastery. Changing screen focuses its heading and resets the activity viewport, with a short motion-aware transition. There is no automatic advancement that hides answer feedback.

The main route uses a viewport-sized learning shell with a persistent progress bar and navigation footer. Each activity is mounted on its own screen; future questions are not merely hidden below it. Short/mobile windows can scroll within the current activity if necessary, while Back and Continue stay accessible. Notes and the free-play sandbox are separate views with a return control, preserving the guided checkpoint. A restart confirmation resets the lesson journey while preserving best scores.

## Saved checkpoints

The existing version-1 progress record accepts an optional validated Stacks checkpoint, enabled only by the trusted progress specification. It contains a `stack-flow-v1` discriminator, current screen, highest unlocked screen, and seven boolean mastery flags (challenge plus six quizzes). No selected answer options or personal information are saved. Invalid, contradictory, future, and out-of-range checkpoints are dropped while valid existing scores are preserved. The existing progress reset also clears checkpoints.

Completed predictions/experiments unlock the next screen before navigation, so resource switching and reloads preserve their completion. An unfinished experiment resumes at the same screen with its small initial inventory and can be tried again; partial operation sequences are not stored. Correctly answered questions remain mastered across reloads. Individual selections and transient feedback reset. Restarting does not lower an existing best score. Global challenge and quiz completion use the same activity IDs as before.

## Verification

156 tests across eleven files passed, including screen sequence/gating, Back, mastery flags, checkpoint validation, score preservation, storage round trips, reset, and blocked-storage fallback. Lint, TypeScript, and production build passed.

Browser verification completed all three experiments, tested overflow without state change, checked disabled Continue before completion, a wrong challenge answer plus retry, all six quiz answers, mid-quiz reload, Back to a mastered question, and the final 7/7 results. The progress dashboard showed Stacks completed with quiz 6/6 and challenge 1/1. Returning resumed at screen 18. Notes preserved a completed experiment; Sandbox accepted a custom Beacon push and returned to the original checkpoint.

Final layout checks confirmed the desktop discovery screen fits its activity viewport (454px content / 454px height), mobile document width remains 390px, and a short 844×390 viewport keeps navigation on screen with an internally scrollable activity. Motion-off sets the screen animation to none. No captured browser warnings/errors in the checked flow.

Preview: `stack-flow-preview.jpg`. No dependencies, accounts, services, commit, push, or deployment added for this checkpoint.
