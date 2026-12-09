import { linearSearchLesson, hashTableLesson } from "./linear-hash";
import { binarySearchLesson, mergeSortLesson } from "./search-merge";
import { queuesLesson, circularQueuesLesson } from "./queues";
import { stacksLesson } from "./stacks";
import type { LessonDefinition } from "../types/lesson";
import { insertionSortLesson } from "./insertion-sort";
import { validateLessons } from "../lib/lesson-registry";
export const lessons: readonly LessonDefinition[] = [
  insertionSortLesson,
  stacksLesson,
  queuesLesson,
  circularQueuesLesson,
  binarySearchLesson,
  mergeSortLesson,
  linearSearchLesson,
  hashTableLesson,
];
validateLessons(lessons);
