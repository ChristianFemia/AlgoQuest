import { MAX_SORT_INPUT } from "./insertion-sort";
export type SearchStep = {
  readonly type: "start" | "probe" | "narrow" | "found" | "not-found";
  readonly values: readonly number[];
  readonly target: number;
  readonly low: number;
  readonly high: number;
  readonly mid: number | null;
  readonly probes: number;
  readonly line: number;
  readonly message: string;
};
export function binarySearchSteps(
  input: readonly number[],
  target: number,
): readonly SearchStep[] {
  if (
    input.length > MAX_SORT_INPUT ||
    !Number.isSafeInteger(target) ||
    Array.from(input).some((value) => !Number.isSafeInteger(value))
  )
    throw new RangeError(
      "Use at most 32 safe integers and a safe-integer target.",
    );
  if (input.some((value, index) => index > 0 && value < input[index - 1]))
    throw new RangeError(
      "Binary search needs ascending sorted input. Sort the numbers first.",
    );
  const values = Object.freeze([...input]);
  const steps: SearchStep[] = [];
  let low = 0,
    high = values.length - 1,
    probes = 0;
  function emit(
    type: SearchStep["type"],
    mid: number | null,
    line: number,
    message: string,
  ) {
    steps.push(
      Object.freeze({
        type,
        values,
        target,
        low,
        high,
        mid,
        probes,
        line,
        message,
      }),
    );
  }
  emit(
    "start",
    null,
    0,
    "Begin with the entire sorted array as the candidate interval.",
  );
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    probes++;
    emit(
      "probe",
      mid,
      2,
      `Probe index ${mid}: compare ${values[mid]} with target ${target}.`,
    );
    if (values[mid] === target) {
      emit(
        "found",
        mid,
        3,
        `Found ${target} at index ${mid} after ${probes} midpoint probe${probes === 1 ? "" : "s"}.`,
      );
      return Object.freeze(steps);
    }
    if (values[mid] < target) {
      low = mid + 1;
      emit(
        "narrow",
        null,
        4,
        `${values[mid]} is smaller than ${target}. Discard indices through ${mid}; low becomes ${low}.`,
      );
    } else {
      high = mid - 1;
      emit(
        "narrow",
        null,
        5,
        `${values[mid]} is larger than ${target}. Discard indices from ${mid} onward; high becomes ${high}.`,
      );
    }
  }
  emit(
    "not-found",
    null,
    6,
    `Target ${target} is not present. The candidate interval is empty (low ${low} > high ${high}).`,
  );
  return Object.freeze(steps);
}
