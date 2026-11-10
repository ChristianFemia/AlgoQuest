import { describe, expect, it } from "vitest";
import { parseSortInput } from "../src/lib/algorithms/sort-input";
import { insertionSortSteps } from "../src/lib/algorithms/insertion-sort";
import { insertionView } from "../src/lib/algorithms/insertion-view";
import { initialPlayer, playerReducer } from "../src/lib/player";
import {
  detectiveInputs,
  detectivePoints,
  detectiveRound,
} from "../src/lib/algorithms/sorting-detective";
import { gradeAnswer } from "../src/lib/quiz";
import { insertionSortLesson } from "../src/content/insertion-sort";
describe("custom integer inputs", () => {
  it.each([
    { text: "", values: [] },
    { text: " 3, -2, +1, 3 ", values: [3, -2, 1, 3] },
    { text: "0", values: [0] },
    { text: "9007199254740991", values: [Number.MAX_SAFE_INTEGER] },
  ])("parses $text", ({ text, values }) =>
    expect(parseSortInput(text)).toEqual({ ok: true, values }),
  );
  it.each([
    "1,,2",
    "1,",
    ",1",
    "NaN",
    "1.5",
    "1 2",
    "1e3",
    "0x10",
    "9007199254740992",
    "x".repeat(801),
    Array(33).fill("1").join(","),
  ])("rejects %s", (text) => expect(parseSortInput(text).ok).toBe(false));
  it("accepts the maximum supported size", () => {
    const text = Array(32).fill("-1").join(",");
    const result = parseSortInput(text);
    expect(result.ok).toBe(true);
    if (result.ok)
      expect(insertionSortSteps(result.values).at(-1)?.values).toHaveLength(32);
  });
});
describe("playback state machine", () => {
  it("stops at completion and ignores late timer ticks", () => {
    let state = playerReducer(initialPlayer(3), { type: "play" });
    state = playerReducer(state, { type: "tick" });
    expect(state.index).toBe(1);
    state = playerReducer(state, { type: "tick" });
    expect(state).toMatchObject({ index: 2, playing: false });
    expect(playerReducer(state, { type: "tick" })).toEqual(state);
    expect(playerReducer(state, { type: "next" }).index).toBe(2);
  });
  it("pauses on manual navigation and resets without changing speed", () => {
    let state = playerReducer(initialPlayer(4), { type: "play" });
    state = playerReducer(state, { type: "tick" });
    state = playerReducer(state, { type: "next" });
    expect(state).toMatchObject({ index: 2, playing: false });
    state = playerReducer(state, { type: "speed", delay: 550 });
    state = playerReducer(state, { type: "reset" });
    expect(state).toMatchObject({ index: 0, playing: false, delay: 550 });
    expect(playerReducer(state, { type: "previous" }).index).toBe(0);
  });
  it("replays from the start and keeps pause deterministic", () => {
    let state = playerReducer(initialPlayer(2), { type: "next" });
    state = playerReducer(state, { type: "play" });
    expect(state).toMatchObject({ index: 0, playing: true });
    state = playerReducer(state, { type: "pause" });
    expect(playerReducer(state, { type: "tick" })).toEqual(state);
    expect(playerReducer(state, { type: "speed", delay: 0 })).toEqual(state);
  });
  it("handles single-step traces and rejects empty traces", () => {
    expect(playerReducer(initialPlayer(1), { type: "play" }).playing).toBe(
      false,
    );
    expect(() => initialPlayer(0)).toThrow(RangeError);
  });
});
describe("visualizer projection", () => {
  it("accounts for every value exactly once outside the logical gap", () => {
    for (const input of [[], [1], [3, 1], [3, -1, 3, 0], [5, 4, 3, 2, 1]]) {
      for (const step of insertionSortSteps(input)) {
        const view = insertionView(step);
        const visible = step.values.filter((_, index) => index !== view.gap);
        if (view.gap !== null && view.key !== null) visible.push(view.key);
        expect(visible.sort((a, b) => a - b)).toEqual(
          [...input].sort((a, b) => a - b),
        );
        expect(view.description.length).toBeGreaterThan(10);
        expect(view.line).toBeGreaterThanOrEqual(0);
        expect(view.line).toBeLessThan(8);
      }
    }
  });
  it("keeps the held key and comparison position during shifts", () => {
    const step = insertionSortSteps([3, 1]).find(
      (step) => step.type === "shift",
    )!;
    expect(insertionView(step)).toMatchObject({
      key: 1,
      gap: 0,
      active: 1,
      line: 4,
    });
  });
});
describe("engine-backed challenge and quiz", () => {
  it("derives every correct challenge answer from the following real event", () => {
    for (let round = 0; round < detectiveInputs.length; round++) {
      const puzzle = detectiveRound(round);
      const trace = insertionSortSteps(puzzle.input);
      const index = trace.findIndex(
        (step) => step.type === "compare" && step.greater,
      );
      expect(puzzle.before).toEqual(trace[index]);
      expect(puzzle.next).toEqual(trace[index + 1]);
      expect(puzzle.options[puzzle.correctIndex]).toMatch(/^Shift /);
      expect(puzzle).toEqual(detectiveRound(round));
      expect(new Set(puzzle.options).size).toBe(3);
    }
    expect(() => detectiveRound(3)).toThrow(RangeError);
  });
  it("awards reasoning points without timing penalties", () => {
    expect(detectivePoints(true, false, 1)).toBe(2);
    expect(detectivePoints(true, true, 1)).toBe(1);
    expect(detectivePoints(true, false, 2)).toBe(1);
    expect(detectivePoints(false, false, 1)).toBe(0);
  });
  it("grades every quiz option and always returns an explanation", () => {
    for (const question of insertionSortLesson.quizzes)
      for (let selected = 0; selected < question.options.length; selected++) {
        expect(gradeAnswer(question, selected)).toEqual({
          correct: selected === question.correctIndex,
          explanation: question.explanation,
        });
      }
    expect(() => gradeAnswer(insertionSortLesson.quizzes[0], -1)).toThrow(
      RangeError,
    );
  });
});
