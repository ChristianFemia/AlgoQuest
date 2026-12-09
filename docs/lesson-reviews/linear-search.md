# Linear Search — source review

Source: `4DS3_Lesson04_BruteForce_annotated_Fall2026.pdf` in the owner’s Downloads. All 11 pages extracted; relevant annotated pseudocode pages 5–7 and matrix-analysis page 10 also rendered and inspected during intake. Originals are not copied into the repository or published.

## Coverage

- Page 4: brute force as a straightforward strategy.
- Page 6: sequential search, first matching index, unsuccessful result.
- Page 7: sentinel variant reviewed but deliberately omitted; the lab uses a bounds-checked scan with no sentinel mutation.
- Selection sort (page 5) and matrix multiplication (pages 8–10) are outside this approved lesson scope.
- Original analogies, worked inputs, two prediction exercises, six quiz questions, and a comparison link to the existing binary-search lesson.

The average-case explanation explicitly assumes a successful target equally likely at every position. Empty input, duplicates, negative keys, missing targets, immutable traces, and safe-integer limits are tested. The UI spells out absence; pseudocode uses −1, while the trace uses a null index for absence.

No external research or course images were added. No unresolved content blockers. Implemented for local review December 9, 2026; registry status enables the local route and does not mean deployment occurred.
