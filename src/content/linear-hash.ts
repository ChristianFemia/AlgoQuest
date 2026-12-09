import type { LessonDefinition, QuizQuestion } from "../types/lesson";
const quiz = (
  id: string,
  prompt: string,
  options: readonly string[],
  correctIndex: number,
  explanation: string,
): QuizQuestion => ({ id, prompt, options, correctIndex, explanation });
export const linearSearchLesson: LessonDefinition = {
  slug: "searching/linear-search",
  title: "Linear search",
  summary:
    "Check one item at a time. Find the first match, even in a mixed-up list.",
  audience: "Beginners aged 13–17",
  prerequisites: ["Know that an array index starts at zero"],
  estimatedMinutes: 15,
  tags: ["Brute force", "Searching"],
  reviewStatus: "published",
  visualizer: "linear-search",
  learningObjectives: [
    "Trace a search on unsorted data",
    "Return the first matching index or report absence",
    "Compare linear search with binary search",
  ],
  sections: [
    {
      heading: "Search like you lost a game controller",
      explanation:
        "You check each possible place in turn. Linear search does the same with an array: compare the current value with your target, stop on a match, or move one place forward. This straightforward strategy is an example of brute force.",
      example:
        "In [8, 3, 8, 1], search for 8. Index 0 matches, so return 0 immediately. The later 8 is never inspected.",
      terminology: [
        "Target: the value you want",
        "Index: an item's position, starting at zero",
        "Sequential search: another name for linear search",
      ],
    },
    {
      heading: "No match is a useful result",
      explanation:
        "You can only report absence after checking every item. An empty list has no items to inspect, so it reports absence immediately. Our pseudocode returns −1 to represent an absent target; the visualizer also spells out the result.",
      example:
        "Search [9, 2, 7] for 4: compare 9, then 2, then 7. Three comparisons, no match.",
      terminology: [
        "First match: stop as soon as equality succeeds",
        "Unsuccessful search: exhaust the list",
      ],
    },
    {
      heading: "Why not always use binary search?",
      explanation:
        "Linear search works without sorting and is easy to use on small lists. Binary search needs sorted data but can discard half the remaining candidates per probe. Sorting solely for one search may cost more than scanning; many repeated searches can justify preprocessing.",
      example:
        "For [6, 1, 9], searching for 1 takes two linear comparisons. Do not run binary search on this unsorted order.",
      terminology: [
        "Precondition: a requirement before an algorithm runs",
        "Trade-off: preparation cost versus query cost",
      ],
    },
  ],
  quizzes: [
    quiz(
      "ls-first",
      "Search [4, 9, 4] for 4. Which index is returned?",
      ["0", "2", "−1"],
      0,
      "Index 0 is the first match, so the search stops there.",
    ),
    quiz(
      "ls-count",
      "Search [7, 2, 6, 5] for 6. How many value comparisons?",
      ["2", "3", "4"],
      1,
      "Compare 7, 2, then 6: three comparisons.",
    ),
    quiz(
      "ls-miss",
      "An absent target in a list of 5 values requires how many value comparisons?",
      ["0", "1", "5"],
      2,
      "Every value must be checked before declaring absence.",
    ),
    quiz(
      "ls-order",
      "Does linear search require sorted input?",
      ["Yes", "No"],
      1,
      "It checks each value directly, so sorted order is unnecessary.",
    ),
    quiz(
      "ls-empty",
      "What happens when the input is empty?",
      ["Absent with zero comparisons", "Found at index 0", "One comparison"],
      0,
      "There is no item to compare.",
    ),
    quiz(
      "ls-best",
      "When does a nonempty linear search take just one comparison?",
      ["Target is first", "Target is last", "Target is absent"],
      0,
      "The first value matches, so the algorithm returns immediately.",
    ),
  ],
  challenges: [
    {
      id: "scan-detective",
      component: "scan-detective",
      hints: ["Count inspected values, including the first match."],
      successCondition: "Predict the first match and comparison count.",
      scoring: "One point per correct prediction; unlimited retries.",
    },
  ],
  algorithm: {
    dataStructure: "Array",
    pseudocode: [
      "i = 0",
      "while i < length: compare A[i] with target",
      "    if equal: return i",
      "    i = i + 1",
      "return −1",
    ],
    time: { best: "O(1)", average: "O(n)", worst: "O(n)" },
    space: "O(1) auxiliary space for the underlying iterative search",
    assumptions: [
      "Random-access array; equality and index operations take constant time.",
      "For the average case, assume a successful target is equally likely at each position.",
    ],
    tradeOffs: [
      "No sorting or extra index is needed.",
      "Repeated searches scan again; an index can exchange extra space and preparation work for faster expected queries.",
    ],
    edgeCases: [
      "Empty array",
      "Absent target",
      "Duplicate values",
      "Negative integers",
    ],
  },
  provenance: [
    {
      localFilename: "4DS3_Lesson04_BruteForce_annotated_Fall2026.pdf",
      references: ["Pages 4, 6–7: brute force and sequential search"],
    },
  ],
};
export const hashTableLesson: LessonDefinition = {
  slug: "data-structures/hash-tables",
  title: "Hash tables",
  summary:
    "Give keys a home bucket, handle collisions, and trade extra space for faster expected lookups.",
  audience: "Beginners aged 13–17",
  prerequisites: [
    "Know array indices",
    "Try Linear search first if searching is new",
  ],
  estimatedMinutes: 22,
  tags: ["Space–time trade-offs", "Data structures"],
  reviewStatus: "published",
  visualizer: "hash-table",
  learningObjectives: [
    "Compute a key's home bucket",
    "Resolve collisions with probing or chaining",
    "Explain load factor and expected versus worst-case lookup",
  ],
  sections: [
    {
      heading: "A locker number for every key",
      explanation:
        "A hash function maps a key to an array bucket. Instead of scanning the whole collection first, start at that bucket. Our integer-key lab uses the remainder rule h(k) = k mod m, normalized to a nonnegative result, where m is the bucket count. A hash table represents a set here: each key appears at most once.",
      example:
        "With 5 buckets, keys 7 and 12 both have remainder 2. They share home bucket 2. That is a collision, not an error in the hash function.",
      terminology: [
        "Key: the item used for lookup",
        "Bucket: a table position",
        "Collision: distinct keys share a home bucket",
      ],
    },
    {
      heading: "Two ways to share the space",
      explanation:
        "Linear probing stores one key per bucket. When a bucket is occupied by another key, check the next bucket, wrapping to zero at the end. Chaining keeps a list in each home bucket instead. Search follows the same route used for insertion. Our lab has no deletion: probing can stop at an empty bucket; a full table needs at most m visits.",
      example:
        "Insert [4, 9, 14] into 5 buckets. Probing places them at 4, 0, 1. Chaining stores [4, 9, 14] together in bucket 4. Both methods can find 14, but inspect different structures.",
      terminology: [
        "Probe: visit a candidate bucket",
        "Chain: a bucket's list of keys",
        "Wraparound: continue at bucket zero",
      ],
    },
    {
      heading: "Spend space to save search work",
      explanation:
        "Load factor α = n/m compares stored distinct keys with bucket count. More buckets use more memory and can reduce collisions for a suitable hash function. Probing cannot hold more than m keys; chaining can have α greater than 1. Neither extra space nor a prime bucket count guarantees collision-free hashing.",
      example:
        "The keys [1, 6, 11] all collide with m = 5. With m = 7 their homes are 1, 6, 4. Change the table size in the lab and compare actual key comparisons for your input.",
      terminology: [
        "Load factor: stored keys divided by buckets",
        "Expected time: average behavior under stated distribution assumptions",
        "Worst case: many keys follow the same search path",
      ],
    },
  ],
  quizzes: [
    quiz(
      "ht-home",
      "With h(k) = k mod 5, where does 12 start?",
      ["2", "5", "12"],
      0,
      "12 = 2 × 5 + 2, so the home bucket is 2.",
    ),
    quiz(
      "ht-wrap",
      "Bucket 4 is occupied in a 5-bucket linear-probing table. Which bucket is next?",
      ["0", "5", "3"],
      0,
      "(4 + 1) mod 5 = 0. Probing wraps around.",
    ),
    quiz(
      "ht-chain",
      "Keys 3 and 8 collide with 5 buckets. What does chaining do?",
      ["Keep both in bucket 3's list", "Discard 8", "Sort the whole table"],
      0,
      "Different keys can share one bucket via a chain.",
    ),
    quiz(
      "ht-load",
      "A table has 6 distinct stored keys and 3 buckets. What is its load factor?",
      ["0.5", "2", "9"],
      1,
      "α = n/m = 6/3 = 2. Chaining permits this; one-key-per-bucket probing does not.",
    ),
    quiz(
      "ht-worst",
      "Can a hash lookup take O(n) in the worst case?",
      ["Yes, many keys may collide", "No, it is always O(1)"],
      0,
      "Poor distribution can create a long chain or probe sequence.",
    ),
    quiz(
      "ht-duplicate",
      "Insert key 7 twice in this set lab. How many copies are stored?",
      ["One", "Two", "Zero"],
      0,
      "This lab implements a set, so a duplicate does not increase its size.",
    ),
  ],
  challenges: [
    {
      id: "collision-lab",
      component: "collision-lab",
      hints: [
        "Use the remainder for the home bucket, then follow the chosen collision method.",
      ],
      successCondition: "Predict a collision route and lookup result.",
      scoring: "One point per correct prediction; unlimited retries.",
    },
  ],
  algorithm: {
    dataStructure: "Bucket array with either linear probing or bucket lists",
    pseudocode: [
      "home = normalized remainder(key, m)",
      "visit home (then later buckets for probing)",
      "compare keys; stop on equality (duplicate or found)",
      "insert at empty slot / append to chain; otherwise probe",
      "lookup: end of chain / empty slot / m probes ⇒ absent",
    ],
    time: {
      best: "O(1)",
      average: "Expected O(1), under assumptions",
      worst: "O(n) chaining; O(m) probing",
    },
    space: "O(m + n) for chaining; O(m) for probing",
    assumptions: [
      "Hashing and integer-key equality take constant time.",
      "Expected constant time requires a suitable hash distribution and bounded load factor; probing must stay below full load.",
      "This lab uses fixed capacity, without resizing or deletion. Integer remainder is illustrative, not a production hash for every workload.",
    ],
    tradeOffs: [
      "Chaining allocates per-key storage and can exceed one key per bucket.",
      "Probing uses contiguous bucket storage but clustering increases work as the table fills.",
      "Deletion in probing needs tombstones or careful repair; simply clearing a slot can break searches.",
    ],
    edgeCases: [
      "Repeated keys",
      "Empty input",
      "Full probing table",
      "Negative keys",
      "Many keys sharing one bucket",
    ],
  },
  provenance: [
    {
      localFilename: "4DS3_Lesson08_Space_Time_Tradeoffs_Fall2026.pdf",
      references: [
        "Pages 4–5: pre-structuring and trade-offs",
        "Pages 8–23: hashing, collisions, probing, load factor, chaining",
      ],
    },
  ],
};
