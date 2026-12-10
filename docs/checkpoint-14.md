# Checkpoint 14 — The Glitch at Launch Control

December 9, 2026. A final boss at `/boss` connects three existing algorithms in a 20-move mission. The Glitch scrambled crate IDs [7, 2, 5]. Learners sort the cargo with insertion sort, locate the power-supply crate 7 with binary search, then read and serve a FIFO launch queue without letting the supply jump ahead of Scout. Engine snapshots supply every board state and explanation.

The mission uses one activity at a time with gated Continue, system tabs, hints, unlimited retries, Pip reactions, board pulses, and a final Glitch Breaker badge. Wrong choices preserve the current board. The homepage and catalogue link to the boss, and Hash Tables results offer it as the next mission. It recommends relevant lessons but remains open to everyone.

A separate validated `algoquest.boss.v1` record stores only the current move, whether it was cleared, and whether the badge has been earned. Reload restores a cleared move before Continue as well as final results. Restart requires confirmation and preserves an earned badge. Blocked storage falls back to visit-only play. Existing lesson scores and checkpoints are untouched; the dashboard's lesson reset does not clear this separate boss record. There are no accounts, dependencies, paid APIs, or source lecture exports.

Validation: lint, type checks, formatting, 178 tests across 14 files, and production build passed. Five new tests cover the linked algorithm outputs, exact search probes, Peek versus Dequeue, wrong-action gating, full completion, checkpoint validation/reload, isolation from lesson progress, and storage failure. Browser playthrough completed all 20 moves, tested wrong strategy/midpoint/queue choices, hints, keyboard activation, mid-mission reloads, final badge reload, cancelled restart, replay with badge preservation, homepage/catalogue entry, and motion-off. The mobile viewport and activity panel had no horizontal overflow. No captured console warnings or errors.

Preview: `boss-mission-preview.jpg`. Local changes only; not committed, pushed, or deployed. Final production checks and the portfolio PDF remain next.
