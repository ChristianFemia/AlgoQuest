import type { QuizQuestion } from "../../types/lesson";
import { binarySearchSteps } from "./binary-search";
import { mergeSortSteps } from "./merge-sort";
export function searchChallenges(): readonly QuizQuestion[] {
  const trace = binarySearchSteps([1, 3, 5, 7, 9], 7);
  const narrow = trace.find((step) => step.type === "narrow")!;
  const end = binarySearchSteps([2, 4, 6], 5).at(-1)!;
  return [
    {
      id: "interval",
      prompt:
        "Treasure Hunt: [1, 3, 5, 7, 9], target 7. The first midpoint is index 2 (value 5). Which indices remain candidates?",
      options: ["0 through 1", "3 through 4", "0 through 4"],
      correctIndex: narrow.low === 3 && narrow.high === 4 ? 1 : -1,
      explanation: `The real trace sets low=${narrow.low} and high=${narrow.high}. Since 5 < 7, the midpoint and everything to its left are discarded.`,
    },
    {
      id: "missing",
      prompt: "Search [2, 4, 6] for 5. What should the hunt report?",
      options: ["Found at index 1", "Found at index 2", "Not found"],
      correctIndex: end.type === "not-found" ? 2 : -1,
      explanation:
        "The interval eventually becomes empty. Nearby values are not a match for the target.",
    },
  ];
}
export function mergeChallenges(): readonly QuizQuestion[] {
  const trace = mergeSortSteps([4, 1, 3, 2]);
  const comparison = trace.findIndex((step) => step.type === "compare");
  const taken = trace[comparison + 1].output.at(-1)!;
  const ties = mergeSortSteps([2, 2]);
  const take = ties.find((step) => step.type === "take")!.output[0];
  return [
    {
      id: "merge-first",
      prompt:
        "Merge Builder: the first pair of runs is [4] and [1]. Which value is placed into the buffer first?",
      options: ["4", "1", "Both at once"],
      correctIndex: [4, 1].indexOf(taken.value),
      explanation: `The real merge trace places ${taken.value} first because it is the smaller current head.`,
    },
    {
      id: "merge-tie",
      prompt:
        "Merge equal values 2 (original index 0) and 2 (original index 1). Which should be taken first to preserve stability?",
      options: [
        "The right occurrence, original index 1",
        "The left occurrence, original index 0",
        "Delete one duplicate",
      ],
      correctIndex: take.origin === 0 ? 1 : -1,
      explanation:
        "The engine takes from the left on a tie, keeping equal values in their original relative order.",
    },
  ];
}
