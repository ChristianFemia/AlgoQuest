# Hash Tables — source review

Source: `4DS3_Lesson08_Space_Time_Tradeoffs_Fall2026.pdf` in the owner’s Downloads. All 24 pages extracted. Pages 8, 13–14, 20–21, and 23 were also rendered and inspected during intake to review formulas and assumptions. Originals are not published.

## Coverage

- Pages 4–5: pre-structuring and space–time trade-offs.
- Pages 8–12: dictionary operations, hashing, direct addressing, and collisions; the approved lab models an integer set, not a general record dictionary.
- Pages 13–14: division hashing. The lab consistently uses zero-based normalized remainder in 0…m−1. The source’s +1 variant is a one-based convention and is not mixed into zero-based probing.
- Pages 17–20: collision resolution, linear probing, wraparound, load factor.
- Pages 22–23: chaining and expected versus worst-case behavior.
- Multiplication hashing, quadratic probing, double hashing, and analytical probe estimates (pages 15–16, 20–21) are not implemented. They are not required by the approved blueprint.

## Accuracy decisions

Page 8 states guaranteed O(1); page 23 acknowledges O(n) worst-case search. The lesson states expected O(1) only with suitable distribution and controlled load, and explains O(n) chained / O(m) probing worst cases. Prime table size does not guarantee minimal collisions for arbitrary keys. Chaining uses O(m+n) storage and probing O(m).

No deletion or resizing is offered. Clearing a probing slot would break lookup paths; this is explained as a limitation. A full table rejects new distinct keys, duplicates are ignored, and lookup is bounded. Chaining can exceed load 1. Two original prediction exercises and six quizzes accompany the visualizer. Engine costs are distinguished from copied teaching snapshots.

No external research or source assets were added. No unresolved content blockers. Implemented for local review December 9, 2026; registry status enables routing and does not imply publication to production.
