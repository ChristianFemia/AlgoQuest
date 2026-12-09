import { binarySearchLesson } from "../src/content/search-merge";
import { expect, it } from "vitest";
import { lessons } from "../src/content/lessons";
import { insertionSortLesson } from "../src/content/insertion-sort";
import {
  findPublishedLesson,
  validateLessons,
} from "../src/lib/lesson-registry";
it("registers safe, unique lesson slugs and keeps unfinished lessons off public routes", () => {
  expect(() => validateLessons(lessons)).not.toThrow();
  expect(
    lessons
      .filter((lesson) => lesson.reviewStatus === "published")
      .map((lesson) => lesson.slug),
  ).toEqual([
    "sorting/insertion-sort",
    "data-structures/stacks",
    "data-structures/queues",
    "data-structures/circular-queues",
    "searching/binary-search",
    "sorting/merge-sort",
    "searching/linear-search",
    "data-structures/hash-tables",
  ]);
  expect(findPublishedLesson(lessons, "sorting/insertion-sort")).toBe(
    insertionSortLesson,
  );
  expect(
    findPublishedLesson(lessons, "searching/not-implemented"),
  ).toBeUndefined();
  expect(findPublishedLesson(lessons, "missing/lesson")).toBeUndefined();
  expect(
    findPublishedLesson(
      [{ ...binarySearchLesson, reviewStatus: "draft" }],
      binarySearchLesson.slug,
    ),
  ).toBeUndefined();
});
it("rejects duplicate or unsafe slugs and incomplete published lessons", () => {
  expect(() =>
    validateLessons([insertionSortLesson, insertionSortLesson]),
  ).toThrow();
  expect(() =>
    validateLessons([{ ...insertionSortLesson, slug: "../unsafe" }]),
  ).toThrow();
  expect(() =>
    validateLessons([{ ...insertionSortLesson, sections: [] }]),
  ).toThrow();
  expect(() =>
    validateLessons([{ ...insertionSortLesson, quizzes: [] }]),
  ).toThrow();
  expect(() =>
    validateLessons([
      {
        ...insertionSortLesson,
        quizzes: insertionSortLesson.quizzes.map((question) => ({
          ...question,
          correctIndex: 99,
        })),
      },
    ]),
  ).toThrow();
});
