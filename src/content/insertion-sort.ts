import type { LessonDefinition } from "../types/lesson";
export const insertionSortLesson: LessonDefinition = {
  slug: "sorting/insertion-sort",
  title: "Insertion sort",
  summary: "Put each number in its place, just like sorting a hand of cards.",
  audience: "Beginners, ages 12–17",
  prerequisites: ["Read an array from left to right; indices start at 0"],
  estimatedMinutes: 20,
  tags: ["Sorting", "Start here"],
  reviewStatus: "published",
  visualizer: "insertion-sort",
  learningObjectives: [
    "Follow the sorted prefix as it grows",
    "Explain a key, a comparison, and a shift",
    "Predict the next action in an insertion-sort trace",
    "Explain when insertion sort is a useful choice",
  ],
  sections: [
    {
      heading: "Think of a hand of cards",
      explanation:
        "Imagine picking up cards one at a time. Keep the cards in your hand sorted. When a new card arrives, slide larger cards right until there is space to insert it. Insertion sort does the same thing with an array of values.",
      example:
        "With [4, 2, 3], begin with [4] as the sorted prefix. Hold 2, shift 4 right, then insert 2: [2, 4, 3]. Next hold 3, shift 4, compare 2 with 3, and insert 3: [2, 3, 4].",
      terminology: [
        "Array: an ordered collection accessed by index",
        "Key: the value currently held for insertion",
        "Shift: move a larger value one position to the right",
      ],
    },
    {
      heading: "One promise, every pass",
      explanation:
        "Before each pass, the prefix to the left of the next key is already sorted. Inserting that key in the right place grows the sorted prefix by one. This repeated promise is called a loop invariant. The prefix is sorted internally, but its values may still move when a smaller key arrives later.",
      example:
        "In [2, 4, 3], the prefix [2, 4] is sorted. It is not the final order: 4 will move right so 3 can fit between 2 and 4.",
      terminology: [
        "Sorted prefix: a sorted region at the start of the array",
        "Loop invariant: a condition that stays true between loop iterations",
        "Stable: equal values keep their original relative order",
      ],
    },
  ],
  quizzes: [
    {
      id: "key",
      prompt: "What is the key in insertion sort?",
      options: [
        "The value held while we find its position",
        "Always the largest number",
        "The array length",
      ],
      correctIndex: 0,
      explanation:
        "The key is the current value taken from the unsorted part. We hold it while shifting larger values right.",
    },
    {
      id: "shift",
      prompt:
        "The sorted prefix is [2, 7] and the key is 4. What happens to 7?",
      options: [
        "It disappears",
        "It shifts one position right",
        "It moves to index 0",
      ],
      correctIndex: 1,
      explanation:
        "7 is larger than 4, so 7 shifts right. After comparing 2 with 4, we insert 4 between 2 and 7.",
    },
    {
      id: "prefix",
      prompt:
        "Does a value in the sorted prefix always stay at its current index?",
      options: [
        "Yes, it is in its final position",
        "No, a later smaller key may shift it right",
        "Only if it is negative",
      ],
      correctIndex: 1,
      explanation:
        "The prefix is sorted internally. A smaller key arriving later can still shift existing values right.",
    },
    {
      id: "best",
      prompt:
        "For an already sorted array, how does the number of value comparisons grow?",
      options: ["Quadratically: O(n²)", "It is always zero", "Linearly: O(n)"],
      correctIndex: 2,
      explanation:
        "For n ≥ 1, each key needs one failed greater-than comparison and no shifts: n − 1 value comparisons in total.",
    },
    {
      id: "stable",
      prompt:
        "Why do we shift only when a value is strictly greater than the key?",
      options: [
        "To keep equal values in their original relative order",
        "To remove duplicates",
        "To sort backwards",
      ],
      correctIndex: 0,
      explanation:
        "Equal values are not shifted past the key. This preserves their relative order and makes insertion sort stable.",
    },
    {
      id: "cost",
      prompt: "Which input usually makes insertion sort do the most shifting?",
      options: [
        "An already sorted array",
        "An array in reverse order with distinct values",
        "An empty array",
      ],
      correctIndex: 1,
      explanation:
        "Each new key in a reverse-sorted array moves past the entire prefix, producing n(n − 1)/2 shifts and O(n²) time.",
    },
  ],
  challenges: [
    {
      id: "next-step",
      component: "sorting-detective",
      hints: ["Compare the prefix value with the held key."],
      successCondition: "Predict the next engine action in three traces.",
      scoring:
        "2 points on the first correct try without a hint; 1 after a hint or retry; no time penalty.",
    },
  ],
  algorithm: {
    dataStructure: "Array",
    pseudocode: [
      "start with the first value as a sorted prefix",
      "for i = 1 to n − 1:",
      "  key = A[i]; j = i − 1",
      "  while j ≥ 0 and A[j] > key:",
      "    A[j + 1] = A[j]",
      "    j = j − 1",
      "  A[j + 1] = key",
      "return A",
    ],
    time: { best: "O(n)", average: "O(n²)", worst: "O(n²)" },
    space: "O(1) auxiliary space for the underlying in-place algorithm",
    assumptions: [
      "Ascending numeric order",
      "Only value-to-key comparisons and rightward shifts are counted",
      "Average-case discussion assumes typical unordered inputs",
    ],
    tradeOffs: [
      "Simple, stable, and useful for small or nearly sorted inputs",
      "Many shifts on large, disordered inputs",
      "This teaching tool stores snapshots, so its memory use exceeds that of the in-place algorithm",
    ],
    edgeCases: [
      "Empty and one-value arrays",
      "Repeated values",
      "Negative integers",
      "Already sorted and reverse-sorted arrays",
    ],
  },
  provenance: [],
};
