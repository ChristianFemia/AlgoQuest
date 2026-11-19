import type { LessonDefinition, QuizQuestion } from "../types/lesson";
const common = {
  audience: "Beginners, ages 12–17",
  tags: ["Data structures"],
  reviewStatus: "published" as const,
  provenance: [],
  algorithm: {
    dataStructure: "Bounded circular array queue",
    pseudocode: [
      "head = tail = size = 0",
      "enqueue(x): if size == capacity, stop with overflow",
      "  slots[tail] = x",
      "  tail = (tail + 1) % capacity; size += 1",
      "dequeue(): if size == 0, stop with underflow",
      "  x = slots[head]; clear slots[head]",
      "  head = (head + 1) % capacity; size -= 1; return x",
      "peek(): if size == 0, stop with underflow",
      "  return slots[head]",
    ],
    time: { worst: "O(1) slot/index work per operation" },
    space: "O(C) underlying storage for capacity C",
    assumptions: [
      "Head is next removal; tail is next insertion",
      "Zero-based indices; an explicit size distinguishes full from empty",
      "Snapshot copying overhead is separate",
    ],
    tradeOffs: [
      "Fixed capacity gives predictable storage but can overflow",
      "A ring reuses free slots without shifting every job",
      "A linked queue can grow but needs extra node pointers",
    ],
    edgeCases: [
      "Capacity one",
      "Empty and full queues",
      "Repeated labels",
      "Multiple wraps",
      "Rejected operations leave state unchanged",
    ],
  },
};
const q = (
  id: string,
  prompt: string,
  options: string[],
  correctIndex: number,
  explanation: string,
): QuizQuestion => ({ id, prompt, options, correctIndex, explanation });
export const queuesLesson: LessonDefinition = {
  ...common,
  slug: "data-structures/queues",
  title: "Queues",
  summary: "Keep things fair with a first-in, first-out waiting line.",
  visualizer: "queue",
  estimatedMinutes: 15,
  prerequisites: ["No previous lesson needed"],
  learningObjectives: [
    "Explain first in, first out (FIFO)",
    "Predict enqueue, dequeue, and peek results",
    "Distinguish head/front from tail/back",
    "Recognize empty and full states",
  ],
  sections: [
    {
      heading: "Take your place in line",
      explanation:
        "Imagine a printer shared by a classroom. The first job to arrive should be printed first. A queue records this waiting order: new jobs join at the back, and the oldest waiting job leaves from the front.",
      example:
        "Enqueue Map, then Key, then Torch. The order is Map → Key → Torch. Dequeue returns Map, leaving Key at the front. A new Coin job joins behind Torch.",
      terminology: [
        "FIFO: first in, first out",
        "Enqueue: join at the back",
        "Dequeue: remove and return the front",
        "Peek: read the front without removing it",
      ],
    },
    {
      heading: "Two ends, two different jobs",
      explanation:
        "The head identifies the front job. The tail marks where the next job will be inserted in our array implementation. Unlike a stack, the newest job does not get served first. A queue can be implemented with a linked list or an array; the FIFO rule stays the same.",
      example:
        "Enqueue Blue and Green, then Peek twice. Both peeks return Blue and the size stays two. Dequeue removes Blue; Green now waits at the front.",
      terminology: [
        "Head/front: next job to be served",
        "Tail: next insertion position in this implementation",
        "A queue is a rule for access, not one specific memory layout",
      ],
    },
    {
      heading: "When a job cannot be accepted",
      explanation:
        "Our simulator has a fixed capacity. Enqueue on a full queue reports overflow. Dequeue or Peek on an empty queue reports underflow. Rejected actions preserve every waiting job and its order.",
      example:
        "Choose capacity 1. Enqueue Map, then try to enqueue Key. Map stays in place. Dequeue Map, then Key can join.",
      terminology: [
        "Overflow: no free slot",
        "Underflow: no waiting job",
        "Other queue implementations can grow dynamically",
      ],
    },
  ],
  challenges: [
    {
      id: "queue-rescue",
      component: "queue-rescue",
      hints: ["Serve the oldest waiting job."],
      successCondition: "Predict the next served job and explain Peek.",
      scoring: "Check answers with unlimited retries; no time penalty.",
    },
  ],
  quizzes: [
    q(
      "fifo",
      "Enqueue A, B, and C. What does the first Dequeue return?",
      ["A", "B", "C"],
      0,
      "A has waited longest. FIFO removes the oldest waiting item.",
    ),
    q(
      "join",
      "Where does a new job join?",
      ["At the front", "At the back", "In a random position"],
      1,
      "Enqueue adds at the back so earlier jobs keep their place.",
    ),
    q(
      "peek",
      "What changes when you Peek at a nonempty queue?",
      [
        "The front job is removed",
        "The size increases",
        "No job is removed and the size is unchanged",
      ],
      2,
      "Peek reads the front value only; Dequeue removes it.",
    ),
    q(
      "empty",
      "What should Dequeue do when the queue is empty?",
      [
        "Return a made-up job",
        "Report underflow and preserve the empty state",
        "Remove the newest job",
      ],
      1,
      "The operation has no job to return. An explicit empty result prevents accidental access to invalid storage.",
    ),
    q(
      "full",
      "A bounded queue is full. What makes room for another job?",
      ["Peek", "Dequeue", "Enqueue again"],
      1,
      "Dequeue removes a job. Peek leaves all slots occupied.",
    ),
    q(
      "implementation",
      "Which implementation can remove the front without shifting all remaining items?",
      [
        "A circular array with a head index",
        "An array that shifts every item left on each removal",
        "Neither",
      ],
      0,
      "A ring advances head by one and reuses the freed slot later. The simulator separately copies snapshots for review.",
    ),
  ],
};
export const circularQueuesLesson: LessonDefinition = {
  ...common,
  slug: "data-structures/circular-queues",
  title: "Circular queues",
  summary: "Reuse empty slots while keeping the same FIFO order.",
  visualizer: "circular-queue",
  estimatedMinutes: 18,
  prerequisites: ["Queue operations: enqueue, dequeue, and peek"],
  learningObjectives: [
    "Separate FIFO order from physical slot order",
    "Trace head and next-insertion tail",
    "Apply modulo to wrap an index",
    "Use size to distinguish full from empty",
  ],
  sections: [
    {
      heading: "A line that reuses its space",
      explanation:
        "A circular queue still serves jobs in FIFO order. Its array slots form a logical ring: after the last slot, an index returns to slot 0. Removing a job frees a slot without sliding all the other jobs left.",
      example:
        "With capacity 4, enqueue Map, Key, Torch, Coin. Dequeue twice, then enqueue Rope and Book. Physical slots contain Rope, Book, Torch, Coin; the waiting order is Torch → Coin → Rope → Book.",
      terminology: [
        "Logical order: the order jobs will be served",
        "Physical slots: positions in the fixed array",
        "Wraparound: advance past the last slot to slot 0",
      ],
    },
    {
      heading: "Follow the pointers, not the picture",
      explanation:
        "Head is the next removal position; tail is the next insertion position. Our indices start at 0. Advance either index with (index + 1) % capacity. The percent symbol means remainder: at capacity 4, (3 + 1) % 4 is 0.",
      example:
        "After filling four slots, both head and tail are 0, but size is 4. Dequeue twice advances head to 2. Enqueue twice writes slots 0 and 1, then tail reaches 2. The queue is full again.",
      terminology: [
        "Modulo/remainder: %",
        "Tail means next insertion, not last occupied slot",
        "The simulator translates one-based lecture indices to zero-based array indices",
      ],
    },
    {
      heading: "Same indices, different states",
      explanation:
        "Matching head and tail indices alone cannot tell you whether the queue is empty or full. We store size: 0 means empty, capacity means full. This design can use every slot. Other designs reserve one empty slot and use a different full test.",
      example:
        "At capacity 1, head and tail are always 0. The size still distinguishes an empty queue from a queue holding one job.",
      terminology: [
        "size counts waiting jobs",
        "All capacity slots are usable in this design",
        "Overflow and underflow preserve the state",
      ],
    },
  ],
  challenges: [
    {
      id: "ring-prediction",
      component: "circular-queue-challenge",
      hints: ["Track head, tail, and size separately."],
      successCondition: "Predict indices and next insertion after wraparound.",
      scoring: "Check each prediction with explanations and unlimited retries.",
    },
  ],
  quizzes: [
    q(
      "wrap",
      "Capacity is 5 and tail is 4. After a successful Enqueue, what is tail?",
      ["5", "0", "3"],
      1,
      "(4 + 1) % 5 = 0. The next insertion position wraps to slot 0.",
    ),
    q(
      "tail",
      "What does tail mean in our simulator?",
      [
        "The last occupied slot",
        "The oldest job",
        "The next insertion position",
      ],
      2,
      "Tail points to where the next successful Enqueue will write. Full queues reject that write until space is freed.",
    ),
    q(
      "equal",
      "Head equals tail. What else must you check?",
      [
        "Size",
        "Whether labels are alphabetical",
        "The most recent Peek result",
      ],
      0,
      "Size 0 means empty, while size equal to capacity means full.",
    ),
    q(
      "fifo",
      "Physical slots 0–3 contain Rope, Book, Torch, Coin. Head is 2 and size is 4. Which comes out first?",
      ["Rope", "Book", "Torch"],
      2,
      "Head identifies Torch as the front. Physical slot 0 is not automatically first.",
    ),
    q(
      "full",
      "In this size-counted queue, how many jobs fit at capacity 4?",
      ["3", "4", "5"],
      1,
      "All four slots can be used because size distinguishes full from empty. Reserving one slot is a different design.",
    ),
    q(
      "work",
      "Ignoring teaching snapshots, how much slot/index work does one successful Enqueue perform?",
      ["O(1)", "O(n²)", "It must shift every job"],
      0,
      "The ring writes one slot and advances tail once. Snapshot copying in our visualizer has an additional O(capacity) cost.",
    ),
  ],
};
