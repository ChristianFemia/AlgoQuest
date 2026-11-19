import { describe, expect, it } from "vitest";
import { binarySearchSteps } from "../src/lib/algorithms/binary-search";
import { mergeSortSteps } from "../src/lib/algorithms/merge-sort";
import {
  searchChallenges,
  mergeChallenges,
} from "../src/lib/algorithms/search-merge-challenges";
function* inputs() {
  for (let length = 0; length <= 6; length++)
    for (let encoded = 0; encoded < 3 ** length; encoded++) {
      let remainder = encoded;
      yield Array.from({ length }, () => {
        const value = [-1, 0, 1][remainder % 3];
        remainder = Math.floor(remainder / 3);
        return value;
      });
    }
}
describe("binary search traces", () => {
  it("tracks exact inclusive bounds and successful probing", () => {
    const trace = binarySearchSteps([1, 3, 5, 7, 9], 7);
    expect(
      trace.map((step) => [
        step.type,
        step.low,
        step.high,
        step.mid,
        step.probes,
      ]),
    ).toEqual([
      ["start", 0, 4, null, 0],
      ["probe", 0, 4, 2, 1],
      ["narrow", 3, 4, null, 1],
      ["probe", 3, 4, 3, 2],
      ["found", 3, 4, 3, 2],
    ]);
    expect(Object.isFrozen(trace)).toBe(true);
    expect(Object.isFrozen(trace[0])).toBe(true);
    expect(Object.isFrozen(trace[0].values)).toBe(true);
    expect(trace[0].values).toBe(trace[1].values);
  });
  it.each([
    { values: [], target: 0 },
    { values: [4], target: 3 },
    { values: [1, 3, 5], target: 4 },
  ])("reports absence for $values", ({ values, target }) =>
    expect(binarySearchSteps(values, target).at(-1)?.type).toBe("not-found"),
  );
  it("handles duplicate matches without promising the first", () =>
    expect(binarySearchSteps([2, 2, 2], 2).at(-1)).toMatchObject({
      type: "found",
      mid: 1,
    }));
  it("agrees with independent membership checks and strictly shrinks after unsuccessful probes", () => {
    for (const raw of inputs()) {
      const values = [...raw].sort((a, b) => a - b);
      for (const target of [-2, -1, 0, 1, 2]) {
        const original = [...values];
        const trace = binarySearchSteps(values, target);
        const end = trace.at(-1)!;
        expect(end.type === "found").toBe(values.includes(target));
        if (end.type === "found") expect(values[end.mid!]).toBe(target);
        let interval = values.length;
        for (const step of trace) {
          if (step.type === "probe") {
            expect(step.mid).toBeGreaterThanOrEqual(step.low);
            expect(step.mid).toBeLessThanOrEqual(step.high);
          }
          if (step.type === "narrow") {
            const size = Math.max(0, step.high - step.low + 1);
            expect(size).toBeLessThan(interval);
            interval = size;
          }
        }
        expect(values).toEqual(original);
      }
    }
  });
  it("bounds the largest trace", () =>
    expect(
      binarySearchSteps(
        Array.from({ length: 32 }, (_, i) => i),
        32,
      ).length,
    ).toBe(14));
  it.each([
    { values: [2, 1], target: 1 },
    { values: [NaN], target: 0 },
    { values: [1.5], target: 0 },
    { values: Array(33).fill(1), target: 1 },
    { values: [], target: Infinity },
  ])("rejects invalid $values / $target", ({ values, target }) =>
    expect(() => binarySearchSteps(values, target)).toThrow(RangeError),
  );
});
describe("stable merge-sort traces", () => {
  it("produces independent sorted outputs and preserves every occurrence", () => {
    for (const input of inputs()) {
      const original = [...input];
      const trace = mergeSortSteps(input);
      const end = trace.at(-1)!;
      expect(end.type).toBe("complete");
      expect(end.items.map((item) => item.value)).toEqual(
        [...input].sort((a, b) => a - b),
      );
      for (let i = 1; i < end.items.length; i++)
        if (end.items[i - 1].value === end.items[i].value)
          expect(end.items[i - 1].origin).toBeLessThan(end.items[i].origin);
      for (const step of trace) {
        expect(
          step.items.map((item) => item.origin).sort((a, b) => a - b),
        ).toEqual(input.map((_, i) => i));
        if (
          step.type === "compare" ||
          step.type === "take" ||
          step.type === "merged"
        ) {
          expect(
            [...step.left, ...step.right, ...step.output]
              .map((item) => item.origin)
              .sort((a, b) => a - b),
          ).toEqual(
            step.items
              .slice(step.low, step.high)
              .map((item) => item.origin)
              .sort((a, b) => a - b),
          );
          const out = step.output.map((item) => item.value);
          expect(out).toEqual([...out].sort((a, b) => a - b));
        }
      }
      expect(input).toEqual(original);
    }
  });
  it("counts buffer writes and comparisons independently", () => {
    const trace = mergeSortSteps([4, 1, 3, 2]);
    expect(trace.at(-1)).toMatchObject({ comparisons: 5, placements: 8 });
    expect(trace.filter((step) => step.type === "compare")).toHaveLength(5);
    expect(trace.filter((step) => step.type === "take")).toHaveLength(8);
    expect(trace).toEqual(mergeSortSteps([4, 1, 3, 2]));
    for (const step of trace) {
      expect(Object.isFrozen(step)).toBe(true);
      expect(Object.isFrozen(step.items)).toBe(true);
      expect(Object.isFrozen(step.output)).toBe(true);
    }
    expect(Object.isFrozen(trace)).toBe(true);
  });
  it("takes the left occurrence first on ties", () => {
    const trace = mergeSortSteps([2, 2]);
    expect(trace.find((step) => step.type === "take")?.output[0].origin).toBe(
      0,
    );
  });
  it("handles reverse input at the cap within the trace bound", () => {
    const trace = mergeSortSteps(Array.from({ length: 32 }, (_, i) => 32 - i));
    expect(trace.length).toBeLessThan(512);
    expect(trace.at(-1)?.items.map((item) => item.value)).toEqual(
      Array.from({ length: 32 }, (_, i) => i + 1),
    );
  });
  it.each([
    { values: [NaN] },
    { values: [Infinity] },
    { values: [0.5] },
    { values: [Number.MAX_SAFE_INTEGER + 1] },
    { values: Array(33).fill(1) },
  ])("rejects invalid $values", ({ values }) =>
    expect(() => mergeSortSteps(values)).toThrow(RangeError),
  );
});
it("creates deterministic challenge answers from engine outcomes", () => {
  expect(
    searchChallenges()[0].options[searchChallenges()[0].correctIndex],
  ).toBe("3 through 4");
  expect(searchChallenges()[1].correctIndex).toBe(2);
  expect(mergeChallenges()[0].options[mergeChallenges()[0].correctIndex]).toBe(
    "1",
  );
  expect(mergeChallenges()[1].correctIndex).toBe(1);
  for (const generate of [searchChallenges, mergeChallenges]) {
    expect(generate()).toEqual(generate());
    for (const question of generate()) {
      expect(question.correctIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex).toBeLessThan(question.options.length);
    }
  }
});
