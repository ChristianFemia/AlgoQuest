import type { QuizQuestion } from "../../types/lesson";
import { linearSearchSteps } from "./linear-search";
import { hashTableSteps } from "./hash-table";
export function scanChallenges(): readonly QuizQuestion[] {
  const end = linearSearchSteps([9, 4, 7, 4], 4).at(-1)!;
  return [
    {
      id: "scan-first",
      prompt:
        "Search [9, 4, 7, 4] for 4. Which result and comparison count do you predict?",
      options: [
        "Index 1, two comparisons",
        "Index 3, four comparisons",
        "Index 1, one comparison",
      ],
      correctIndex: 0,
      explanation: `The trace stops at index ${end.index} after ${end.comparisons} comparisons. The later duplicate is never visited.`,
    },
    {
      id: "scan-absent",
      prompt: "Search [5, 1, 8] for 3. Can you stop after inspecting 5?",
      options: ["Yes, 5 is larger than 3", "No, check all three values"],
      correctIndex: 1,
      explanation:
        "The list is unsorted. A larger value does not rule out a match later in the array.",
    },
  ];
}
export function collisionChallenges(): readonly QuizQuestion[] {
  const end = hashTableSteps([4, 9, 14], 14, 5, "linear").at(-1)!;
  return [
    {
      id: "hash-route",
      prompt:
        "Insert 4, 9, then 14 into five buckets using linear probing. Where is 14 stored?",
      options: ["Bucket 4", "Bucket 1", "Bucket 2"],
      correctIndex: 1,
      explanation: `All three keys hash to 4. Key 4 takes bucket 4, key 9 wraps to 0, and key 14 takes ${end.slot}.`,
    },
    {
      id: "hash-chain",
      prompt:
        "Use chaining for the same keys and five buckets. Which chain does lookup of 14 inspect?",
      options: ["Bucket 4: [4, 9, 14]", "Bucket 1: [14]", "Every bucket"],
      correctIndex: 0,
      explanation:
        "Chaining keeps all three colliding keys at their home bucket 4; lookup compares within that chain.",
    },
  ];
}
