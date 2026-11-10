import { insertionSortSteps } from "./insertion-sort";
export const detectiveInputs = [
  [4, 2, 3],
  [2, 5, 1],
  [3, 3, 1],
] as const;
export function detectiveRound(round: number) {
  const input = detectiveInputs[round];
  if (!input) throw new RangeError("Unknown challenge round.");
  const trace = insertionSortSteps(input);
  const index = trace.findIndex(
    (step) => step.type === "compare" && step.greater,
  );
  const before = trace[index],
    next = trace[index + 1];
  if (before.type !== "compare" || next.type !== "shift")
    throw new Error("Challenge requires a comparison followed by a shift.");
  const correctIndex = round % 3;
  const options = [
    `Shift ${next.values[next.to]} from index ${next.from} to index ${next.to}.`,
    `Insert the key immediately at index ${before.index + 1}.`,
    "The array is finished; stop sorting.",
  ];
  const rotated = options.map(
    (_, index) => options[(index - correctIndex + 3) % 3],
  );
  return {
    input,
    before,
    next,
    question: `We compared ${before.values[before.index]} with key ${before.key}. Which action comes next?`,
    options: rotated,
    correctIndex,
    hint: "A value larger than the held key must move one position to the right.",
    explanation: `${before.values[before.index]} > ${before.key}, so shift it right. Hold onto key ${before.key}; the gap moves to index ${next.from}.`,
  };
}
export function detectivePoints(
  correct: boolean,
  usedHint: boolean,
  attempts: number,
) {
  return correct ? (usedHint || attempts > 1 ? 1 : 2) : 0;
}
