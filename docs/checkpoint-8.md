# Checkpoint 8 — The Signal Run

December 9, 2026. A representative adventure treatment for the Stacks lesson, implemented locally for review. No new dependencies or third-party assets.

## Experience

The lesson opens with an illustrated three-chapter mission and Pip, an original SVG scout robot. Each chapter asks for a prediction, then exposes real actions on a top-opening gear tube. The prediction can be wrong without blocking exploration. Learners push Torch, pop Rope and peek at Torch, then free a full slot and push Beacon. The final scene activates a relay signal.

The pure mission reducer uses the existing `stackStep` engine. Actual engine results determine the inventory, dialogue, error handling, stage completion, and Pip’s expression. The character blinks, floats, thinks, encourages, and celebrates. Item movement uses the existing keyed layout-motion hook. State remains readable when motion is off or the operating system requests reduced motion.

The responsive scene becomes a compact sticky inventory above the story on mobile. Chapters receive keyboard focus when advancing. All actions have visible text, predictions use native radio inputs, and result text is announced through a status region.

## Scope

This is guided practice. It restarts on reload and does not award or overwrite saved lab completion. The existing prediction challenge, six-question quiz, free-play simulator, and complexity notes remain available. Completion still requires the existing saved challenge and quiz. This is a reusable design direction, not a claim that all eight lessons have received adventure treatments.

## Validation

125 tests across nine files passed. New tests verify prediction gating, non-punitive wrong predictions, push/pop/peek behavior, stage completion, unchanged inventory on overflow, deterministic reset, and invalid stage rejection. Lint, TypeScript, and production build passed.

Browser verification covered the full mission: wrong prediction accepted, Torch pushed, Rope peeked then popped, Torch peeked, Beacon rejected on full inventory, Coin popped, Beacon pushed, and final signal restoration. Mobile 390px layout was inspected with no document overflow. Preview: `signal-run-preview.jpg`.

No commit, push, or deployment performed for this checkpoint.
