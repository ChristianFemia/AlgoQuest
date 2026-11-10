export const MAX_SORT_INPUT = 32;
type State = {
  readonly values: readonly number[];
  readonly sortedPrefix: number;
  readonly comparisons: number;
  readonly shifts: number;
};
export type InsertionSortStep = State &
  (
    | { readonly type: "start" | "complete" }
    | { readonly type: "select"; readonly index: number; readonly key: number }
    | {
        readonly type: "compare";
        readonly index: number;
        readonly key: number;
        readonly greater: boolean;
      }
    | {
        readonly type: "shift";
        readonly from: number;
        readonly to: number;
        readonly key: number;
      }
    | { readonly type: "insert"; readonly index: number; readonly key: number }
  );
/** Counts only value-to-key comparisons and rightward shifts. Never mutates input.
 * During shifts the key is held separately; snapshots may temporarily duplicate values.
 * sortedPrefix is the prefix guaranteed sorted before the current insertion begins.
 */
export function insertionSortSteps(
  input: readonly number[],
): readonly InsertionSortStep[] {
  if (
    input.length > MAX_SORT_INPUT ||
    input.some((value) => !Number.isSafeInteger(value))
  ) {
    throw new RangeError(`Use at most ${MAX_SORT_INPUT} safe integers.`);
  }
  const values = [...input];
  let comparisons = 0,
    shifts = 0;
  const steps: InsertionSortStep[] = [];
  const snapshot = (sortedPrefix: number): State => ({
    values: Object.freeze([...values]),
    sortedPrefix,
    comparisons,
    shifts,
  });
  const emit = (step: InsertionSortStep) => steps.push(Object.freeze(step));
  emit({ ...snapshot(Math.min(1, values.length)), type: "start" });
  for (let i = 1; i < values.length; i++) {
    const key = values[i];
    emit({ ...snapshot(i), type: "select", index: i, key });
    let j = i - 1;
    while (j >= 0) {
      comparisons++;
      const greater = values[j] > key;
      emit({ ...snapshot(i), type: "compare", index: j, key, greater });
      if (!greater) break;
      values[j + 1] = values[j];
      shifts++;
      emit({ ...snapshot(i), type: "shift", from: j, to: j + 1, key });
      j--;
    }
    values[j + 1] = key;
    emit({ ...snapshot(i + 1), type: "insert", index: j + 1, key });
  }
  emit({ ...snapshot(values.length), type: "complete" });
  return Object.freeze(steps);
}
