import { expect, it } from "vitest";
import {
  freshCheckpoint,
  parseCheckpoint,
  moveCheckpoint,
  markCorrect,
  flowScreen,
  STACK_FLOW_LAST,
} from "../src/lib/lesson-flow/checkpoint";
import {
  emptyProgress,
  parseProgress,
  saveCheckpoint,
  saveResult,
  PROGRESS_KEY,
  type ProgressSpec,
} from "../src/lib/progress/model";
import { createProgressStore } from "../src/lib/progress/store";
import { vi, afterEach } from "vitest";
const specs: readonly ProgressSpec[] = [
  {
    slug: "data-structures/stacks",
    checkpoint: true,
    activities: [
      { id: "quiz", total: 6 },
      { id: "stack-prediction", total: 1 },
    ],
  },
];
afterEach(() => vi.unstubAllGlobals());
it("maps the entire lesson to one screen at a time", () => {
  const steps = Array.from({ length: 18 }, (_, i) => flowScreen(i));
  expect(steps.map((s) => s.kind)).toEqual([
    "intro",
    "predict",
    "operate",
    "discover",
    "predict",
    "operate",
    "discover",
    "predict",
    "operate",
    "discover",
    "question",
    "question",
    "question",
    "question",
    "question",
    "question",
    "question",
    "results",
  ]);
  expect(steps.slice(10, 17).map((s) => s.question)).toEqual([
    0, 1, 2, 3, 4, 5, 6,
  ]);
  expect(() => flowScreen(18)).toThrow();
});
it("requires an activity to finish before unlocking the next screen and supports Back", () => {
  let cp = freshCheckpoint();
  expect(moveCheckpoint(cp, "next")).toBe(cp);
  cp = moveCheckpoint(cp, "next", true);
  expect(cp.step).toBe(1);
  expect(cp.unlocked).toBe(1);
  expect(moveCheckpoint(cp, "next")).toBe(cp);
  cp = moveCheckpoint(cp, "back");
  expect(cp.step).toBe(0);
  expect(cp.unlocked).toBe(1);
  cp = moveCheckpoint(cp, "next");
  expect(cp.step).toBe(1);
  expect(parseCheckpoint(cp)).toEqual(cp);
});
it("saves only mastery flags and navigates through challenge, quizzes, and results", () => {
  let cp = freshCheckpoint();
  for (let step = 0; step < 10; step++) cp = moveCheckpoint(cp, "next", true);
  for (let i = 0; i < 7; i++) {
    expect(cp.step).toBe(10 + i);
    cp = markCorrect(cp, i);
    expect(cp.correct.filter(Boolean)).toHaveLength(i + 1);
    expect(parseCheckpoint(cp)).toEqual(cp);
    cp = moveCheckpoint(cp, "next", true);
    expect(parseCheckpoint(cp)).toEqual(cp);
  }
  expect(cp.step).toBe(STACK_FLOW_LAST);
  expect(cp.correct.every(Boolean)).toBe(true);
  expect(moveCheckpoint(cp, "next", true)).toBe(cp);
  expect(markCorrect(freshCheckpoint(), 0).correct.some(Boolean)).toBe(false);
});
it("rejects malformed, future, contradictory and out-of-range checkpoints", () => {
  const fresh = freshCheckpoint();
  for (const value of [
    null,
    [],
    {},
    { ...fresh, kind: "future" },
    { ...fresh, step: 1 },
    { ...fresh, unlocked: 18 },
    { ...fresh, step: 1.5 },
    { ...fresh, correct: [true] },
    { ...fresh, correct: Array(7).fill(true) },
    { ...fresh, step: 17, unlocked: 17 },
  ])
    expect(parseCheckpoint(value)).toBeUndefined();
});
it("preserves prior scores, ignores checkpoint data on unsupported lessons, and validates a storage round trip", () => {
  let data = saveResult(
    emptyProgress(),
    specs[0].slug,
    "quiz",
    { best: 6, total: 6, complete: true },
    specs,
  );
  const cp = moveCheckpoint(freshCheckpoint(), "next", true);
  data = saveCheckpoint(data, specs[0].slug, cp, specs);
  data = saveResult(
    data,
    specs[0].slug,
    "stack-prediction",
    { best: 1, total: 1, complete: true },
    specs,
  );
  expect(data.lessons[specs[0].slug].checkpoint).toEqual(cp);
  expect(data.lessons[specs[0].slug].activities.quiz.best).toBe(6);
  expect(parseProgress(JSON.stringify(data), specs)).toEqual(data);
  const without = specs.map((s) => ({ ...s, checkpoint: false }));
  expect(
    parseProgress(JSON.stringify(data), without).lessons[specs[0].slug]
      .checkpoint,
  ).toBeUndefined();
  expect(saveCheckpoint(data, "unknown/lesson", cp, specs)).toBe(data);
  const restarted = saveCheckpoint(
    data,
    specs[0].slug,
    freshCheckpoint(),
    specs,
  );
  expect(restarted.lessons[specs[0].slug].activities).toEqual(
    data.lessons[specs[0].slug].activities,
  );
});
it("resumes after reload and clears the checkpoint with the existing reset", () => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {
    localStorage: {
      getItem: (k: string) => data.get(k) ?? null,
      setItem: (k: string, v: string) => data.set(k, v),
      removeItem: (k: string) => data.delete(k),
    },
    addEventListener: () => {},
    removeEventListener: () => {},
  });
  const store = createProgressStore(specs);
  const off = store.subscribe(() => {});
  const cp = moveCheckpoint(freshCheckpoint(), "next", true);
  store.checkpoint(specs[0].slug, cp);
  const reloaded = createProgressStore(specs);
  const stop = reloaded.subscribe(() => {});
  expect(reloaded.getSnapshot().data.lessons[specs[0].slug].checkpoint).toEqual(
    cp,
  );
  expect(data.has(PROGRESS_KEY)).toBe(true);
  reloaded.reset();
  expect(reloaded.getSnapshot().data.lessons).toEqual({});
  expect(data.has(PROGRESS_KEY)).toBe(false);
  off();
  stop();
});
it("keeps the checkpoint in memory when browser storage is blocked", () => {
  vi.stubGlobal("window", {
    get localStorage() {
      throw new Error("denied");
    },
    addEventListener: () => {},
    removeEventListener: () => {},
  });
  const store = createProgressStore(specs);
  const off = store.subscribe(() => {});
  store.checkpoint(
    specs[0].slug,
    moveCheckpoint(freshCheckpoint(), "next", true),
  );
  expect(store.getSnapshot().status).toBe("memory");
  expect(store.getSnapshot().data.lessons[specs[0].slug].checkpoint?.step).toBe(
    1,
  );
  off();
});
