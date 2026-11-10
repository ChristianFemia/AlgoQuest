import { describe, expect, it } from "vitest";
import {
  insertionSortSteps,
  MAX_SORT_INPUT,
} from "../src/lib/algorithms/insertion-sort";

describe("insertion-sort traces", () => {
  it.each([
    [[], []],
    [[4], [4]],
    [
      [3, 1, 2],
      [1, 2, 3],
    ],
    [
      [2, 2, 1],
      [1, 2, 2],
    ],
    [
      [-1, -5, 0],
      [-5, -1, 0],
    ],
    [
      [1, 2, 3],
      [1, 2, 3],
    ],
    [
      [4, 3, 2, 1],
      [1, 2, 3, 4],
    ],
  ])("sorts %j into %j", (input, output) => {
    const original = [...input];
    const steps = insertionSortSteps(input);
    expect(steps[0].type).toBe("start");
    expect(steps.at(-1)).toMatchObject({
      type: "complete",
      values: output,
      sortedPrefix: output.length,
    });
    expect(input).toEqual(original);
  });
  it("records an exact, rewindable trace", () => {
    const steps = insertionSortSteps([3, 1]);
    expect(steps).toEqual([
      {
        type: "start",
        values: [3, 1],
        sortedPrefix: 1,
        comparisons: 0,
        shifts: 0,
      },
      {
        type: "select",
        values: [3, 1],
        sortedPrefix: 1,
        comparisons: 0,
        shifts: 0,
        index: 1,
        key: 1,
      },
      {
        type: "compare",
        values: [3, 1],
        sortedPrefix: 1,
        comparisons: 1,
        shifts: 0,
        index: 0,
        key: 1,
        greater: true,
      },
      {
        type: "shift",
        values: [3, 3],
        sortedPrefix: 1,
        comparisons: 1,
        shifts: 1,
        from: 0,
        to: 1,
        key: 1,
      },
      {
        type: "insert",
        values: [1, 3],
        sortedPrefix: 2,
        comparisons: 1,
        shifts: 1,
        index: 0,
        key: 1,
      },
      {
        type: "complete",
        values: [1, 3],
        sortedPrefix: 2,
        comparisons: 1,
        shifts: 1,
      },
    ]);
    expect(Object.isFrozen(steps)).toBe(true);
    for (const step of steps) {
      expect(Object.isFrozen(step)).toBe(true);
      expect(Object.isFrozen(step.values)).toBe(true);
    }
    expect(steps[0].values).not.toBe(steps[1].values);
    expect(steps).toEqual(insertionSortSteps([3, 1]));
  });
  it("counts value comparisons, excludes index checks, and avoids shifting equal values", () => {
    expect(insertionSortSteps([1, 2, 3, 4]).at(-1)).toMatchObject({
      comparisons: 3,
      shifts: 0,
    });
    expect(insertionSortSteps([4, 3, 2, 1]).at(-1)).toMatchObject({
      comparisons: 6,
      shifts: 6,
    });
    expect(insertionSortSteps([2, 2]).at(-1)).toMatchObject({
      comparisons: 1,
      shifts: 0,
    });
  });
  it("matches an independent numeric sort across exhaustive small inputs", () => {
    const alphabet = [-1, 0, 1];
    for (let length = 0; length <= 6; length++) {
      for (let encoded = 0; encoded < 3 ** length; encoded++) {
        let remainder = encoded;
        const input = Array.from({ length }, () => {
          const value = alphabet[remainder % 3];
          remainder = Math.floor(remainder / 3);
          return value;
        });
        const trace = insertionSortSteps(input);
        expect(trace.at(-1)?.values).toEqual([...input].sort((a, b) => a - b));
        for (const step of trace) {
          const prefix = step.values.slice(0, step.sortedPrefix);
          expect(prefix).toEqual([...prefix].sort((a, b) => a - b));
        }
      }
    }
  });
  it("bounds the largest supported trace", () => {
    const trace = insertionSortSteps(
      Array.from({ length: MAX_SORT_INPUT }, (_, i) => MAX_SORT_INPUT - i),
    );
    // start + complete + select/insert per pass + compare/shift per inversion
    expect(trace.length).toBe(
      2 + 2 * (MAX_SORT_INPUT - 1) + MAX_SORT_INPUT * (MAX_SORT_INPUT - 1),
    );
    expect(trace.length).toBeLessThanOrEqual(1056);
  });
  it.each(
    [
      [NaN],
      [Infinity],
      [1.5],
      [Number.MAX_SAFE_INTEGER + 1],
      Array(33).fill(1),
    ].map((input) => ({ input })),
  )("rejects invalid input $input", ({ input }) => {
    expect(() => insertionSortSteps(input)).toThrow(RangeError);
  });
});
