import { describe, expect, it } from "vitest";
import {
  createQueue,
  queueStep,
  queueOrder,
  wraparoundExample,
  type QueueAction,
} from "../src/lib/algorithms/queue";
import { queueChallenges } from "../src/lib/algorithms/queue-challenges";
import { queuesLesson, circularQueuesLesson } from "../src/content/queues";
import { validateLessons } from "../src/lib/lesson-registry";

describe("immutable ring queue", () => {
  it.each([0, -1, 9, 1.5, NaN, Infinity])("rejects capacity %s", (capacity) =>
    expect(() => createQueue(capacity)).toThrow(RangeError),
  );
  it("preserves FIFO and earlier snapshots", () => {
    const empty = createQueue(3);
    const a = queueStep(empty, { type: "enqueue", value: "Map" });
    const b = queueStep(a.state, { type: "enqueue", value: "Key" });
    expect(queueStep(b.state, { type: "peek" })).toMatchObject({
      value: "Map",
      state: b.state,
      status: "success",
    });
    expect(queueStep(b.state, { type: "peek" }).state).toBe(b.state);
    const popped = queueStep(b.state, { type: "dequeue" });
    expect(popped.value).toBe("Map");
    expect(queueOrder(popped.state)).toEqual(["Key"]);
    expect(queueOrder(b.state)).toEqual(["Map", "Key"]);
    expect(empty.size).toBe(0);
    expect(Object.isFrozen(b.state)).toBe(true);
    expect(Object.isFrozen(b.state.slots)).toBe(true);
    expect(Object.isFrozen(popped)).toBe(true);
  });
  it("rejects full and empty operations without modifying indices", () => {
    const empty = createQueue(1);
    for (const type of ["dequeue", "peek"] as const)
      expect(queueStep(empty, { type })).toMatchObject({
        state: empty,
        status: "empty",
      });
    const full = queueStep(empty, { type: "enqueue", value: "A" }).state;
    expect(full).toMatchObject({ head: 0, tail: 0, size: 1 });
    expect(queueStep(full, { type: "enqueue", value: "B" }).state).toBe(full);
    expect(queueStep(full, { type: "enqueue", value: "B" }).status).toBe(
      "full",
    );
    expect(queueStep(full, { type: "dequeue" })).toMatchObject({
      value: "A",
      state: { size: 0, head: 0, tail: 0 },
    });
  });
  it("reuses slots across wraparound with physical and logical orders distinguished", () => {
    const events = wraparoundExample();
    const state = events.at(-1)!.state;
    expect(state).toEqual({
      slots: ["Rope", "Book", "Torch", "Coin"],
      head: 2,
      tail: 2,
      size: 4,
    });
    expect(queueOrder(state)).toEqual(["Torch", "Coin", "Rope", "Book"]);
    expect(events.filter((event) => event.wrapped).length).toBe(1);
    expect(queueStep(state, { type: "dequeue" })).toMatchObject({
      value: "Torch",
      state: { head: 3, tail: 2, size: 3 },
    });
  });
  it.each(["", "   ", "x".repeat(25)])("rejects invalid job %j", (value) =>
    expect(() => queueStep(createQueue(), { type: "enqueue", value })).toThrow(
      RangeError,
    ),
  );
  it.each([1, 2, 3, 4, 5, 6, 7, 8])(
    "matches an independent FIFO model over repeated wraps at capacity %s",
    (capacity) => {
      let state = createQueue(capacity);
      const model: string[] = [];
      let seed = 17;
      for (let i = 0; i < 500; i++) {
        seed = (seed * 16807) % 2147483647;
        const kind = seed % 3;
        const action: QueueAction =
          kind === 0
            ? { type: "enqueue", value: `Job${i % 3}` }
            : { type: kind === 1 ? "dequeue" : "peek" };
        const previous = state;
        const event = queueStep(state, action);
        if (action.type === "enqueue") {
          if (model.length === capacity) {
            expect(event.status).toBe("full");
            expect(event.state).toBe(previous);
          } else {
            model.push(action.value);
            expect(event.status).toBe("success");
          }
        } else if (!model.length) {
          expect(event.status).toBe("empty");
          expect(event.state).toBe(previous);
        } else {
          expect(event.value).toBe(model[0]);
          if (action.type === "dequeue") model.shift();
        }
        state = event.state;
        expect(queueOrder(state)).toEqual(model);
        expect(state.size).toBe(model.length);
        expect(state.slots.filter((value) => value !== null)).toHaveLength(
          model.length,
        );
        expect(state.tail).toBe((state.head + state.size) % capacity);
      }
    },
  );
});
it("registers complete lessons and valid, deterministic engine-backed challenges", () => {
  expect(() =>
    validateLessons([queuesLesson, circularQueuesLesson]),
  ).not.toThrow();
  expect(
    queueChallenges(false)[0].options[queueChallenges(false)[0].correctIndex],
  ).toBe("Key");
  const circular = queueChallenges(true);
  expect(circular[0].options[circular[0].correctIndex]).toBe(
    "Head 2, Tail 2, size 4",
  );
  expect(circular[1].options[circular[1].correctIndex]).toBe("Slot 2");
  for (const mode of [true, false]) {
    expect(queueChallenges(mode)).toEqual(queueChallenges(mode));
    for (const question of queueChallenges(mode)) {
      expect(question.correctIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex).toBeLessThan(question.options.length);
    }
  }
});
