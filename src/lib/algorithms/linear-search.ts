export type LinearStep = Readonly<{
  type: "start" | "inspect" | "skip" | "found" | "not-found";
  values: readonly number[];
  target: number;
  index: number | null;
  comparisons: number;
  line: number;
  message: string;
}>;
export function linearSearchSteps(
  input: readonly number[],
  target: number,
): readonly LinearStep[] {
  if (
    input.length > 32 ||
    !Number.isSafeInteger(target) ||
    Array.from(input).some((x) => !Number.isSafeInteger(x))
  )
    throw new RangeError(
      "Use at most 32 safe integers and a safe-integer target.",
    );
  const values = Object.freeze([...input]);
  const steps: LinearStep[] = [];
  let comparisons = 0;
  const emit = (
    type: LinearStep["type"],
    index: number | null,
    line: number,
    message: string,
  ) =>
    steps.push(
      Object.freeze({
        type,
        values,
        target,
        index,
        comparisons,
        line,
        message,
      }),
    );
  emit("start", null, 0, "Start at index 0. No sorting is needed.");
  for (let i = 0; i < values.length; i++) {
    comparisons++;
    emit(
      "inspect",
      i,
      1,
      `Compare ${values[i]} at index ${i} with target ${target}.`,
    );
    if (values[i] === target) {
      emit(
        "found",
        i,
        2,
        `Found the first match at index ${i} after ${comparisons} comparison${comparisons === 1 ? "" : "s"}.`,
      );
      return Object.freeze(steps);
    }
    emit(
      "skip",
      i,
      3,
      `${values[i]} is not ${target}. Move to the next index.`,
    );
  }
  emit(
    "not-found",
    null,
    4,
    `Target ${target} is absent. Checked all ${values.length} values.`,
  );
  return Object.freeze(steps);
}
