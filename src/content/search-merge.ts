import type { LessonDefinition, QuizQuestion } from "../types/lesson";
const q = (
  id: string,
  prompt: string,
  options: string[],
  correctIndex: number,
  explanation: string,
): QuizQuestion => ({ id, prompt, options, correctIndex, explanation });
const base = {
  audience: "Beginners, ages 12–17",
  reviewStatus: "published" as const,
  provenance: [],
};
export const binarySearchLesson: LessonDefinition = {
  ...base,
  slug: "searching/binary-search",
  title: "Binary search",
  summary: "Find your target by shrinking a sorted search interval.",
  visualizer: "binary-search",
  estimatedMinutes: 18,
  tags: ["Searching"],
  prerequisites: ["Arrays and zero-based indices", "Compare whole numbers"],
  learningObjectives: [
    "Explain why sorted input is required",
    "Track low, high, and midpoint",
    "Discard the correct half after a probe",
    "Recognize found and not-found outcomes",
  ],
  sections: [
    {
      heading: "Look in the middle",
      explanation:
        "Imagine finding a word in an alphabetized dictionary. Opening near the middle tells you whether to look earlier or later. Binary search uses the same idea with an ascending sorted array: compare the target with the middle value and discard a half that cannot contain it.",
      example:
        "In [1, 3, 5, 7, 9], look for 7. The first midpoint is index 2, value 5. Since 7 is larger, keep indices 3–4. Probe index 3: value 7, found.",
      terminology: [
        "Target: value we want to find",
        "Probe: inspect and compare one midpoint value",
        "Sorted input: values are in nondecreasing order",
      ],
    },
    {
      heading: "Bounds are a promise",
      explanation:
        "Low and high are inclusive bounds of the remaining candidate interval. If the target exists, at least one matching occurrence remains inside those bounds. When the midpoint is too small, set low to mid + 1; when too large, set high to mid − 1. The tested midpoint does not need to be checked again.",
      example:
        "Search [2, 4, 6] for 5. Probe 4, then 6. Neither matches; low eventually exceeds high, so the target is absent.",
      terminology: [
        "low: first remaining candidate index",
        "high: last remaining candidate index",
        "mid = low + floor((high − low) / 2)",
      ],
    },
    {
      heading: "Order makes the shortcut safe",
      explanation:
        "If values are unsorted, one half may contain the target even when its midpoint points you the other way. This simulator rejects unsorted input instead of silently changing it. Duplicate values are allowed; this version returns any matching occurrence, not necessarily the first.",
      example:
        "[8, 1, 6] is not valid input for binary search. Sort it to [1, 6, 8] if changing positions is acceptable, and remember that resulting indices refer to the sorted array.",
      terminology: [
        "Precondition: a requirement before an algorithm runs",
        "Finding the first duplicate requires a different search variant",
      ],
    },
  ],
  challenges: [
    {
      id: "treasure-hunt",
      component: "search-treasure-hunt",
      hints: ["Use sorted order to eliminate a half."],
      successCondition:
        "Predict the next interval and an absent-target result.",
      scoring:
        "Explained predictions with unlimited retries; no speed penalty.",
    },
  ],
  quizzes: [
    q(
      "sorted",
      "Which array can this binary-search implementation accept?",
      ["[4, 1, 9]", "[1, 4, 9]", "[9, 4, 1]"],
      1,
      "This implementation needs ascending sorted order. Equal adjacent values are also allowed.",
    ),
    q(
      "bounds",
      "The midpoint value is smaller than the target. What changes?",
      [
        "low becomes mid + 1",
        "high becomes mid − 1",
        "The search always stops",
      ],
      0,
      "The midpoint and all earlier values are too small, so the next candidate starts just after mid.",
    ),
    q(
      "absent",
      "When does the algorithm conclude that the target is absent?",
      [
        "Whenever it is not the first midpoint",
        "When low exceeds high",
        "When low equals high",
      ],
      1,
      "An interval with low > high has no candidates. A one-element interval still needs to be tested.",
    ),
    q(
      "duplicates",
      "What does this version return when several equal values match?",
      [
        "Every matching index",
        "Always the first index",
        "Any one matching index",
      ],
      2,
      "It stops on the first match encountered by its midpoint sequence. It does not search further for the leftmost match.",
    ),
    q(
      "cost",
      "How does worst-case query work grow with n, assuming sorted data is already available?",
      ["O(log n)", "O(n²)", "O(n log n)"],
      0,
      "Each unsuccessful probe removes roughly half the remaining interval.",
    ),
    q(
      "best",
      "If the target is the first midpoint, how many probes are needed?",
      ["Zero", "One", "n"],
      1,
      "One probe is sufficient to find an exact midpoint match, so the best-case query cost is O(1).",
    ),
  ],
  algorithm: {
    dataStructure: "Ascending sorted array",
    pseudocode: [
      "low = 0; high = n − 1",
      "while low ≤ high:",
      "  mid = low + floor((high − low) / 2); probe A[mid]",
      "  if A[mid] == target: return mid",
      "  if A[mid] < target: low = mid + 1",
      "  else: high = mid − 1",
      "return not-found",
    ],
    time: { best: "O(1)", average: "O(log n)", worst: "O(log n)" },
    space: "O(1) auxiliary query space",
    assumptions: [
      "Ascending sorted input",
      "Return any matching occurrence",
      "Midpoint probes count conceptual value-to-target comparisons",
    ],
    tradeOffs: [
      "Fast queries on already sorted arrays",
      "Sorting first has its own cost and changes positions",
      "Iterative bounds avoid recursion-stack overhead",
    ],
    edgeCases: [
      "Empty input",
      "One element",
      "Duplicates",
      "Missing target",
      "Unsorted input rejection",
    ],
  },
};
export const mergeSortLesson: LessonDefinition = {
  ...base,
  slug: "sorting/merge-sort",
  title: "Merge sort",
  summary: "Split a big sorting job into small ones, then combine sorted runs.",
  visualizer: "merge-sort",
  estimatedMinutes: 22,
  tags: ["Sorting", "Divide and conquer"],
  prerequisites: [
    "Arrays and ascending order",
    "Insertion sort is helpful but not required",
  ],
  learningObjectives: [
    "Trace splitting and the one-element base case",
    "Merge two sorted runs by comparing their heads",
    "Explain stability with equal values",
    "Relate merging work to O(n log n) time",
  ],
  sections: [
    {
      heading: "Smaller jobs, one shared rule",
      explanation:
        "Split an unsorted run into two parts. Sort each part using the same approach, stopping at a run of zero or one value. Then combine the two sorted runs by repeatedly choosing the smaller value at their fronts. This is divide and conquer.",
      example:
        "Split [4, 1, 3, 2] into [4, 1] and [3, 2]. Split again into single values. Merge to get [1, 4] and [2, 3]. A final merge produces [1, 2, 3, 4].",
      terminology: [
        "Divide: split a problem into smaller parts",
        "Conquer: solve each smaller part",
        "Combine: merge the sorted results",
        "Base case: a run needing no further split",
      ],
    },
    {
      heading: "Merge from the heads",
      explanation:
        "Both input runs must already be sorted. Compare only their first remaining values; the smaller is the smallest value not yet placed. After one run empties, append the other run's remaining values in order. The simulator displays a separate output buffer before copying the completed result back.",
      example:
        "Merge [1, 4] with [2, 3]. Choose 1, then 2, then 3; only 4 remains. Output is [1, 2, 3, 4].",
      terminology: [
        "Run: a contiguous part of an array",
        "Buffer: temporary storage for merged output",
        "[low, high) includes low but excludes high",
      ],
    },
    {
      heading: "Equal values have a history",
      explanation:
        "When both heads are equal, take the left occurrence first. That preserves the original relative order of equal values, making merge sort stable. Each displayed value has an original-index label so you can inspect that property.",
      example:
        "The two values in [2(original 0), 2(original 1)] compare equal. Original 0 enters the buffer first and remains before original 1.",
      terminology: [
        "Stable sorting preserves the order of equal items",
        "The original index is a teaching label, not part of the sorting key",
      ],
    },
  ],
  challenges: [
    {
      id: "merge-builder",
      component: "merge-builder",
      hints: ["Compare the run heads; break ties to the left."],
      successCondition:
        "Choose the next buffer placement and the stable tie-break.",
      scoring:
        "Explanatory predictions and unlimited retries, without timing penalties.",
    },
  ],
  quizzes: [
    q(
      "base",
      "Which run is already sorted without further splitting?",
      [
        "Any one-value run",
        "Every two-value run",
        "Only runs with positive values",
      ],
      0,
      "A zero- or one-value run cannot contain an out-of-order pair.",
    ),
    q(
      "merge",
      "What must be true before two runs can be merged with the two-head method?",
      [
        "They must have the same length",
        "Each run must already be sorted",
        "They must contain no duplicates",
      ],
      1,
      "Sorted runs let their heads identify the smallest remaining candidates.",
    ),
    q(
      "next",
      "Merge [2, 8] with [3, 5]. Which value comes first?",
      ["8", "3", "2"],
      2,
      "2 is the smaller head, so it enters the output first.",
    ),
    q(
      "tie",
      "Two heads have the same value. Which is chosen in this stable implementation?",
      ["The left head", "The right head", "Neither; duplicates are removed"],
      0,
      "Choosing the left occurrence on ties preserves the original order of equal keys.",
    ),
    q(
      "time",
      "What is the time complexity of this standard merge-sort algorithm for large n?",
      ["O(n²) in every case", "O(n log n)", "O(1)"],
      1,
      "There are O(log n) levels, with O(n) splitting/merging work per level in total.",
    ),
    q(
      "space",
      "Why does the underlying array-based merge sort use O(n) auxiliary space?",
      [
        "It stores every playback snapshot",
        "It needs a temporary merge buffer",
        "It never allocates memory",
      ],
      1,
      "Temporary buffers require O(n) working storage. The visualization's retained snapshots are an additional, separate cost.",
    ),
  ],
  algorithm: {
    dataStructure: "Array with temporary merge buffers",
    pseudocode: [
      "sort(low, high) over [low, high):",
      "  if high − low ≤ 1: return",
      "  mid = low + floor((high − low) / 2)",
      "  sort(low, mid); sort(mid, high)",
      "  compare remaining left/right heads (choose left on ties)",
      "  append chosen head, or remaining items, to output",
      "  copy output into A[low:high]",
      "return sorted array",
    ],
    time: { best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)" },
    space: "O(n) temporary storage plus O(log n) recursion depth",
    assumptions: [
      "No already-sorted early-exit optimization",
      "Left first on equal keys",
      "Counts exclude copying completed buffers back into the full array",
    ],
    tradeOffs: [
      "Predictable O(n log n) time across input orders",
      "Stable without removing duplicates",
      "Needs temporary storage unlike in-place insertion sort",
    ],
    edgeCases: [
      "Empty input",
      "One value",
      "Odd run lengths",
      "Duplicates and negative values",
      "Sorted and reverse-sorted arrays",
    ],
  },
};
