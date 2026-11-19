import { queuesLesson, circularQueuesLesson } from "./queues";
import { stacksLesson } from "./stacks";
import type { LessonDefinition } from "../types/lesson";
import { insertionSortLesson } from "./insertion-sort";
import { validateLessons } from "../lib/lesson-registry";
const upcoming: readonly LessonDefinition[] = [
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
  stacksLesson,
  queuesLesson,
  circularQueuesLesson,
  ...upcoming,
];
validateLessons(lessons);
