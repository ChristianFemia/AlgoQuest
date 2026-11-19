import { MAX_SORT_INPUT } from "./insertion-sort";
export type MergeItem = { readonly value: number; readonly origin: number };
export type MergeStep = {
  readonly type:
    "start" | "split" | "leaf" | "compare" | "take" | "merged" | "complete";
  readonly items: readonly MergeItem[];
  readonly low: number;
  readonly mid: number;
  readonly high: number;
  readonly depth: number;
  readonly left: readonly MergeItem[];
  readonly right: readonly MergeItem[];
  readonly output: readonly MergeItem[];
  readonly comparisons: number;
  readonly placements: number;
  readonly line: number;
  readonly message: string;
};
export function mergeSortSteps(input: readonly number[]): readonly MergeStep[] {
  if (
    input.length > MAX_SORT_INPUT ||
    Array.from(input).some((value) => !Number.isSafeInteger(value))
  )
    throw new RangeError("Use at most 32 safe integers.");
  const items = input.map((value, origin) => Object.freeze({ value, origin }));
  const steps: MergeStep[] = [];
  let comparisons = 0,
    placements = 0;
  function emit(
    type: MergeStep["type"],
    low: number,
    mid: number,
    high: number,
    depth: number,
    line: number,
    message: string,
    left: readonly MergeItem[] = [],
    right: readonly MergeItem[] = [],
    output: readonly MergeItem[] = [],
  ) {
    steps.push(
      Object.freeze({
        type,
        items: Object.freeze([...items]),
        low,
        mid,
        high,
        depth,
        line,
        message,
        left: Object.freeze([...left]),
        right: Object.freeze([...right]),
        output: Object.freeze([...output]),
        comparisons,
        placements,
      }),
    );
  }
  emit(
    "start",
    0,
    0,
    items.length,
    0,
    0,
    "Split the array, sort each half, then merge sorted runs.",
  );
  function sort(low: number, high: number, depth: number) {
    if (high - low <= 1) {
      emit(
        "leaf",
        low,
        low,
        high,
        depth,
        1,
        high === low
          ? "An empty run is already sorted."
          : `The single value at index ${low} is already sorted.`,
      );
      return;
    }
    const mid = low + Math.floor((high - low) / 2);
    emit(
      "split",
      low,
      mid,
      high,
      depth,
      2,
      `Split indices [${low}, ${high}) into [${low}, ${mid}) and [${mid}, ${high}).`,
    );
    sort(low, mid, depth + 1);
    sort(mid, high, depth + 1);
    const left = items.slice(low, mid),
      right = items.slice(mid, high),
      output: MergeItem[] = [];
    let i = 0,
      j = 0;
    while (i < left.length || j < right.length) {
      let takeLeft: boolean;
      if (i < left.length && j < right.length) {
        comparisons++;
        takeLeft = left[i].value <= right[j].value;
        emit(
          "compare",
          low,
          mid,
          high,
          depth,
          4,
          `Compare left ${left[i].value} with right ${right[j].value}. ${takeLeft ? "Take the left value (also on a tie)." : "Take the right value."}`,
          left.slice(i),
          right.slice(j),
          output,
        );
      } else takeLeft = i < left.length;
      const selected = takeLeft ? left[i++] : right[j++];
      output.push(selected);
      placements++;
      emit(
        "take",
        low,
        mid,
        high,
        depth,
        5,
        `Place ${selected.value} (original index ${selected.origin}) into the output buffer.`,
        left.slice(i),
        right.slice(j),
        output,
      );
    }
    for (let k = 0; k < output.length; k++) items[low + k] = output[k];
    emit(
      "merged",
      low,
      mid,
      high,
      depth,
      6,
      `Copy the complete buffer into indices [${low}, ${high}). This run is now sorted.`,
      [],
      [],
      output,
    );
  }
  sort(0, items.length, 0);
  emit(
    "complete",
    0,
    0,
    items.length,
    0,
    7,
    `Sorted ${items.length} values with ${comparisons} head-to-head comparisons and ${placements} buffer placements.`,
  );
  return Object.freeze(steps);
}
