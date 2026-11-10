import type { LessonDefinition } from "../types/lesson";
import { insertionSortLesson } from "./insertion-sort";
import { validateLessons } from "../lib/lesson-registry";
const upcoming: readonly LessonDefinition[] = [
  {
    slug: "data-structures/stacks",
    title: "Stacks",
    summary: "Explore why the last thing in is the first thing out.",
    estimatedMinutes: 10,
    tags: ["Data structures"],
    learningObjectives: ["Use push, pop, and peek"],
  },
  {
    slug: "data-structures/queues",
    title: "Queues",
    summary: "Keep things fair with a first-in, first-out waiting line.",
    estimatedMinutes: 12,
    tags: ["Data structures"],
    learningObjectives: ["Use enqueue and dequeue"],
  },
  {
    slug: "data-structures/circular-queues",
    title: "Circular queues",
    summary: "Make a queue wrap around and reuse its empty spaces.",
    estimatedMinutes: 15,
    tags: ["Data structures"],
    learningObjectives: ["Trace wraparound and full states"],
  },
  {
    slug: "searching/binary-search",
    title: "Binary search",
    summary: "Find your target by cutting a sorted search space in half.",
    estimatedMinutes: 12,
    tags: ["Searching"],
    learningObjectives: ["Trace low, high, and midpoint"],
  },
].map((lesson) => ({
  ...lesson,
  audience: "Beginners, ages 12–17",
  prerequisites: [],
  reviewStatus: "draft",
  sections: [],
  quizzes: [],
  challenges: [],
  provenance: [],
}));

export const lessons: readonly LessonDefinition[] = [
  insertionSortLesson,
  ...upcoming,
];
validateLessons(lessons);
