# Insertion sort: engine design

The sorted prefix grows by inserting each selected key into its correct place. The inner loop compares existing values to the held key and shifts larger values right. Using `>` rather than `>=` avoids moving equal values past each other, preserving stability.

## Events

- `start`: initial values and initial sorted prefix (zero for an empty array).
- `select`: key held separately and original index.
- `compare`: index, key, and greater-than result; increment comparison count.
- `shift`: source/destination, held key, and updated array; increment shift count.
- `insert`: key inserted into the gap; prefix grows.
- `complete`: final sorted output.

All event objects, arrays, and the containing trace are frozen. During a shift, array snapshots contain temporary duplicates because the displaced key is held separately. The visualizer shows the held key and logical gap explicitly so temporary storage duplicates do not imply lost values. `sortedPrefix` denotes a guaranteed sorted prefix, not a full record of which elements are finalized.

## Counting convention

Count actual value-to-key comparisons, including a final false comparison when it occurs. Do not count loop/index checks. Count rightward shifts, not final key writes. These are educational operation counts, not elapsed-time measurements.

## Cost model

Underlying in-place insertion sort: best O(n), average/worst O(n²), auxiliary O(1). The actual trace generator copies its input (O(n)) and takes O(n) per snapshot. With O(n) best-case events and O(n²) worst-case events, trace generation and retained snapshots cost O(n²) best-case and O(n³) worst-case. The return-value trace dominates space. Never label the whole generator O(1) space.

A 32-item cap bounds worst-case snapshots to 2 + 2(n−1) + n(n−1) = 1,056. Invalid, non-finite, fractional, unsafe, or oversized inputs throw RangeError. The function never mutates its input.

## Verification

Fixed edge cases, exact [3,1] trace, deterministic frozen states, counting conventions, sorted-prefix invariants, exhaustive arrays over {-1,0,1} of lengths 0–6, and maximum-size limits are tested independently of the UI.
