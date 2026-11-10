import type { InsertionSortStep } from "./insertion-sort";
export function insertionView(step: InsertionSortStep) {
  const key = "key" in step ? step.key : null;
  const gap =
    step.type === "select"
      ? step.index
      : step.type === "compare"
        ? step.index + 1
        : step.type === "shift"
          ? step.from
          : null;
  const active =
    step.type === "compare"
      ? step.index
      : step.type === "shift"
        ? step.to
        : step.type === "insert"
          ? step.index
          : null;
  const line = {
    start: 0,
    select: 2,
    compare: 3,
    shift: 4,
    insert: 6,
    complete: 7,
  }[step.type];
  let description: string;
  switch (step.type) {
    case "start":
      description = step.values.length
        ? "Begin with the first value as a sorted prefix. The rest will be inserted one key at a time."
        : "This array is empty. There is nothing to insert.";
      break;
    case "select":
      description = `Hold ${step.key} as the key. Its position at index ${step.index} becomes the gap.`;
      break;
    case "compare":
      description = `Compare ${step.values[step.index]} at index ${step.index} with key ${step.key}. ${step.greater ? "It is larger, so it must shift right." : "It is not larger, so the key belongs in the gap to its right."}`;
      break;
    case "shift":
      description = `Shift ${step.values[step.to]} from index ${step.from} to ${step.to}. The gap moves left to index ${step.from}; keep holding key ${step.key}.`;
      break;
    case "insert":
      description = `Insert key ${step.key} at index ${step.index}. The first ${step.sortedPrefix} values are now sorted.`;
      break;
    case "complete":
      description = `All ${step.values.length} values are sorted. ${step.comparisons} value comparisons and ${step.shifts} rightward shifts.`;
  }
  return { key, gap, active, line, description };
}
