import { expect, it } from "vitest";
import { lessons } from "../src/content/lessons";
it("registers unique, safe upcoming lesson slugs with learning objectives", () => {
  expect(new Set(lessons.map((lesson) => lesson.slug)).size).toBe(
    lessons.length,
  );
  for (const lesson of lessons) {
    expect(lesson.slug).toMatch(/^[a-z-]+\/[a-z-]+$/);
    expect(lesson.learningObjectives.length).toBeGreaterThan(0);
    expect(lesson.estimatedMinutes).toBeGreaterThan(0);
    expect(lesson.reviewStatus).toBe("draft");
  }
});
