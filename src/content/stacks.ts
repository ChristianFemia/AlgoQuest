import type { LessonDefinition } from "../types/lesson";

export const stacksLesson: LessonDefinition = {
  slug: "data-structures/stacks",
  title: "Stacks",
  summary:
    "Help Pip pack for a signal run. Discover why the last thing in is the first thing out.",
  audience: "Beginners, ages 13–17",
  prerequisites: ["No previous lesson needed"],
  estimatedMinutes: 12,
  tags: ["Data structures"],
  learningObjectives: [
    "Explain last in, first out (LIFO)",
    "Predict push, pop, and peek results",
    "Recognize full and empty stack errors",
  ],
  reviewStatus: "published",
  visualizer: "stack",
  sections: [
    {
      heading: "Think of a pile of cards",
      explanation:
        "Put each new card on top. When you take a card, take the one on top first. A stack follows the same rule: the most recently added item is the first available to remove.",
      example:
        "Push Red, then Blue. Peek reads Blue and leaves both cards in place. Pop removes Blue. Red is now on top.",
      terminology: [
        "LIFO: last in, first out",
        "Push: add at the top",
        "Pop: remove and return the top",
        "Peek: read the top without removing it",
      ],
    },
    {
      heading: "What if you run out of cards or space?",
      explanation:
        "Popping or peeking an empty stack cannot return a card. Pushing onto a bounded stack that is full cannot add another card. These rejected actions leave the stack unchanged.",
      example:
        "Fill the simulator with six cards. Try another Push, then Pop once and try again. The new card fits after the Pop.",
      terminology: [
        "Underflow: an operation needs a card but the stack is empty",
        "Overflow: a push would exceed the stack capacity",
      ],
    },
  ],
  quizzes: [
    {
      id: "lifo",
      prompt: "Push A, then B, then C. Which card does Pop remove first?",
      options: ["A", "B", "C"],
      correctIndex: 2,
      explanation: "C went in last, so it sits on top and comes out first.",
    },
    {
      id: "peek",
      prompt: "What happens to the size of the stack when you Peek?",
      options: [
        "It stays the same",
        "It decreases by one",
        "It increases by one",
      ],
      correctIndex: 0,
      explanation: "Peek reads the top card without removing it.",
    },
    {
      id: "empty",
      prompt: "What happens if you Pop an empty stack?",
      options: [
        "It creates a card",
        "The operation reports underflow",
        "It removes the bottom card",
      ],
      correctIndex: 1,
      explanation:
        "There is no top card to return, so the empty stack stays unchanged.",
    },
    {
      id: "full",
      prompt:
        "A stack with room for six cards already has six. How do you make room for another?",
      options: ["Peek once", "Push twice", "Pop once"],
      correctIndex: 2,
      explanation:
        "Pop removes a card and frees one slot. Peek does not change the size.",
    },
    {
      id: "undo",
      prompt: "Why is a stack useful for Undo?",
      options: [
        "The newest edit should be undone first",
        "The oldest edit should be undone first",
        "Edits are sorted alphabetically",
      ],
      correctIndex: 0,
      explanation:
        "The newest edit is on top of the history stack, so undo can remove it first.",
    },
    {
      id: "cost",
      prompt:
        "With a fixed array and top index, how many slots does a successful Pop need to read?",
      options: ["Every slot", "One slot", "Half the slots"],
      correctIndex: 1,
      explanation:
        "The top index identifies the slot directly. Pop reads it, then moves the index down.",
    },
  ],
  challenges: [
    {
      id: "stack-prediction",
      component: "stack-prediction",
      hints: ["Track the top after each operation."],
      successCondition: "Identify what Peek returns.",
      scoring: "Immediate feedback with unlimited retries.",
    },
  ],
  algorithm: {
    dataStructure: "Bounded array stack",
    pseudocode: [
      "size = 0",
      "push(x): if size == capacity, report overflow",
      "         A[size] = x; size += 1",
      "pop():  if size == 0, report underflow",
      "         size -= 1; return A[size]",
      "peek(): if size == 0, report underflow",
      "         return A[size - 1]",
    ],
    time: { worst: "O(1) per operation with a fixed array" },
    space: "O(n) for n slots",
    assumptions: ["A fixed array tracks its size"],
    tradeOffs: [
      "Direct access to the top",
      "No access to arbitrary items through the stack interface",
    ],
    edgeCases: ["Empty stack", "Full stack", "Repeated labels"],
  },
  provenance: [],
};
