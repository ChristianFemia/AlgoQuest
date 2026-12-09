import { describe, it, expect } from "vitest";
import { linearSearchSteps } from "../src/lib/algorithms/linear-search";
import { hashIndex, hashTableSteps } from "../src/lib/algorithms/hash-table";
import {
  scanChallenges,
  collisionChallenges,
} from "../src/lib/algorithms/linear-hash-challenges";
import {
  linearSearchLesson,
  hashTableLesson,
} from "../src/content/linear-hash";
import { findPublishedLesson } from "../src/lib/lesson-registry";
import { lessons } from "../src/content/lessons";
describe("linear search", () => {
  it.each([
    { values: [], target: 3, index: null, count: 0 },
    { values: [8, 3, 8], target: 8, index: 0, count: 1 },
    { values: [8, 3, 8], target: 3, index: 1, count: 2 },
    { values: [-2, 5, 0], target: 0, index: 2, count: 3 },
    { values: [1, 2], target: 9, index: null, count: 2 },
  ])(
    "returns the first match or absence: $values / $target",
    ({ values, target, index, count }) => {
      const copy = [...values];
      const steps = linearSearchSteps(values, target);
      const end = steps.at(-1)!;
      expect(end.type).toBe(index === null ? "not-found" : "found");
      expect(end.index).toBe(index);
      expect(end.comparisons).toBe(count);
      expect(values).toEqual(copy);
      expect(
        steps.filter((s) => s.type === "inspect").map((s) => s.index),
      ).toEqual(Array.from({ length: count }, (_, i) => i));
      expect(Object.isFrozen(steps)).toBe(true);
      expect(Object.isFrozen(end)).toBe(true);
      expect(Object.isFrozen(end.values)).toBe(true);
    },
  );
  it("agrees with an independent first-index oracle across mixed arrays", () => {
    for (let n = 0; n <= 32; n++)
      for (let t = -3; t <= 3; t++) {
        const values = Array.from(
          { length: n },
          (_, i) => ((i * 7 + n) % 5) - 2,
        );
        const result = values.indexOf(t);
        const end = linearSearchSteps(values, t).at(-1)!;
        expect(end.index).toBe(result < 0 ? null : result);
        expect(end.comparisons).toBe(result < 0 ? n : result + 1);
      }
  });
  it("bounds traces and rejects unsafe inputs", () => {
    expect(linearSearchSteps(Array(32).fill(1), 2)).toHaveLength(66);
    for (const [values, target] of [
      [[1.5], 1],
      [[Infinity], 1],
      [Array(33).fill(1), 1],
      [[], NaN],
    ] as [number[], number][])
      expect(() => linearSearchSteps(values, target)).toThrow(RangeError);
  });
});
describe("hash table", () => {
  it("normalizes negative remainders and validates table dimensions", () => {
    expect(hashIndex(-1, 5)).toBe(4);
    expect(hashIndex(Number.MIN_SAFE_INTEGER, 11)).toBeGreaterThanOrEqual(0);
    for (const m of [0, 2, 12, 3.5]) expect(() => hashIndex(1, m)).toThrow();
  });
  it("probes across wraparound and finds a displaced key", () => {
    const steps = hashTableSteps([4, 9, 14], 14, 5, "linear");
    const end = steps.at(-1)!;
    expect(end.table).toEqual([[9], [14], [], [], [4]]);
    expect(end.slot).toBe(1);
    expect(end.type).toBe("found");
    const lookup = steps.filter((s) => s.operation === "lookup");
    expect(
      lookup
        .filter((s) => s.type === "inspect" && s.line === 1)
        .map((s) => s.slot),
    ).toEqual([4, 0, 1]);
    expect(end.comparisons - lookup[0].comparisons).toBe(3);
  });
  it("chains colliding keys and permits load greater than one", () => {
    const end = hashTableSteps([0, 3, 6, 9], 9, 3, "chaining").at(-1)!;
    expect(end.table).toEqual([[0, 3, 6, 9], [], []]);
    expect(end.size).toBe(4);
    expect(end.slot).toBe(0);
    expect(end.type).toBe("found");
  });
  it("rejects a new key in a full probing table and bounds unsuccessful lookup", () => {
    const steps = hashTableSteps([0, 3, 6, 9], 9, 3, "linear");
    const end = steps.at(-1)!;
    expect(steps.some((s) => s.type === "full" && s.key === 9)).toBe(true);
    expect(end.type).toBe("not-found");
    expect(end.size).toBe(3);
    const lookup = steps.filter((s) => s.operation === "lookup");
    expect(end.visits - lookup[0].visits).toBe(3);
  });
  it.each(["linear", "chaining"] as const)(
    "handles duplicates, negatives, empty tables, immutable deterministic traces in %s",
    (mode) => {
      const input = [-1, 4, -1];
      const steps = hashTableSteps(input, -1, 5, mode);
      expect(input).toEqual([-1, 4, -1]);
      expect(steps.at(-1)!.size).toBe(2);
      expect(steps.some((s) => s.type === "duplicate")).toBe(true);
      expect(steps[0].table.flat()).toEqual([]);
      expect(hashTableSteps(input, -1, 5, mode)).toEqual(steps);
      for (const step of steps) {
        expect(Object.isFrozen(step)).toBe(true);
        expect(Object.isFrozen(step.table)).toBe(true);
        expect(step.table.every(Object.isFrozen)).toBe(true);
      }
      expect(Object.isFrozen(steps)).toBe(true);
      expect(hashTableSteps([], 1, 5, mode).at(-1)!.type).toBe("not-found");
    },
  );
  it("agrees with independent set membership, including rejected full-table insertions", () => {
    for (const mode of ["linear", "chaining"] as const)
      for (const m of [3, 5, 7, 11])
        for (let target = -2; target < 14; target++) {
          const keys = [5, -1, 5, 0, 9, 7, 12, 2];
          const accepted: number[] = [];
          for (const k of keys)
            if (
              !accepted.includes(k) &&
              (mode === "chaining" || accepted.length < m)
            )
              accepted.push(k);
          const end = hashTableSteps(keys, target, m, mode).at(-1)!;
          expect(end.table.flat().sort((a, b) => a - b)).toEqual(
            [...accepted].sort((a, b) => a - b),
          );
          expect(end.type).toBe(
            accepted.includes(target) ? "found" : "not-found",
          );
        }
  });
  it("validates keys and caps worst-case traces", () => {
    expect(() => hashTableSteps(Array(17).fill(1), 1, 5, "linear")).toThrow();
    expect(() => hashTableSteps([1.2], 1, 5, "linear")).toThrow();
    expect(() => hashTableSteps([], Infinity, 5, "linear")).toThrow();
    expect(
      hashTableSteps(
        Array.from({ length: 16 }, (_, i) => i * 11),
        999,
        11,
        "linear",
      ).length,
    ).toBeLessThan(600);
  });
});
it("integrates complete lessons and engine-backed challenge answers", () => {
  for (const lesson of [linearSearchLesson, hashTableLesson]) {
    expect(findPublishedLesson(lessons, lesson.slug)).toBe(lesson);
    expect(lesson.quizzes).toHaveLength(6);
    expect(lesson.provenance.length).toBeGreaterThan(0);
  }
  expect(scanChallenges()[0].options[scanChallenges()[0].correctIndex]).toBe(
    "Index 1, two comparisons",
  );
  expect(
    collisionChallenges()[0].options[collisionChallenges()[0].correctIndex],
  ).toBe("Bucket 1");
});
