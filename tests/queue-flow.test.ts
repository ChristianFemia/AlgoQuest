import { expect, it } from "vitest";
import {
  freshCheckpoint,
  moveCheckpoint,
  markCorrect,
  parseCheckpoint,
  flowScreen,
  flowLast,
} from "../src/lib/lesson-flow/checkpoint";
import {
  emptyProgress,
  saveCheckpoint,
  parseProgress,
  saveResult,
} from "../src/lib/progress/model";
import { progressLessons } from "../src/content/progress-specs";
it("completes 19 queue screens with two challenges and six quiz questions", () => {
  let cp = freshCheckpoint("queue-flow-v1");
  expect(flowLast(cp.kind)).toBe(18);
  expect(cp.correct).toHaveLength(8);
  for (let step = 0; step < 10; step++) {
    expect(flowScreen(cp.step, cp.kind).kind).not.toBe("question");
    cp = moveCheckpoint(cp, "next", true);
  }
  for (let i = 0; i < 8; i++) {
    expect(flowScreen(cp.step, cp.kind).question).toBe(i);
    cp = markCorrect(cp, i);
    cp = moveCheckpoint(cp, "next", true);
    expect(parseCheckpoint(cp, "queue-flow-v1")).toEqual(cp);
  }
  expect(flowScreen(cp.step, cp.kind).kind).toBe("results");
  expect(cp.step).toBe(18);
  expect(cp.correct.every(Boolean)).toBe(true);
});
it("isolates Queue checkpoints from Stacks and retains both through serialization", () => {
  const queue = moveCheckpoint(freshCheckpoint("queue-flow-v1"), "next", true);
  const stack = moveCheckpoint(freshCheckpoint(), "next", true);
  let data = saveCheckpoint(
    emptyProgress(),
    "data-structures/queues",
    queue,
    progressLessons,
  );
  data = saveCheckpoint(data, "data-structures/stacks", stack, progressLessons);
  expect(
    saveCheckpoint(data, "data-structures/stacks", queue, progressLessons),
  ).toBe(data);
  expect(
    saveCheckpoint(data, "data-structures/queues", stack, progressLessons),
  ).toBe(data);
  data = saveResult(
    data,
    "data-structures/queues",
    "queue-rescue",
    { best: 1, total: 2, complete: false },
    progressLessons,
  );
  const restored = parseProgress(JSON.stringify(data), progressLessons);
  expect(restored.lessons["data-structures/queues"].checkpoint).toEqual(queue);
  expect(restored.lessons["data-structures/stacks"].checkpoint).toEqual(stack);
  expect(
    restored.lessons["data-structures/queues"].activities["queue-rescue"].best,
  ).toBe(1);
});
it("rejects queue records with wrong lengths, bad bounds, or premature completion", () => {
  const cp = freshCheckpoint("queue-flow-v1");
  expect(
    parseCheckpoint({ ...cp, correct: Array(7).fill(false) }),
  ).toBeUndefined();
  expect(parseCheckpoint({ ...cp, step: 19, unlocked: 19 })).toBeUndefined();
  expect(parseCheckpoint({ ...cp, step: 18, unlocked: 18 })).toBeUndefined();
  expect(parseCheckpoint(cp, "stack-flow-v1")).toBeUndefined();
  expect(flowLast("stack-flow-v1")).toBe(17);
});
