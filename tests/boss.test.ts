import { describe, it, expect, vi, afterEach } from "vitest";
import {
  BOSS_STEPS,
  BOSS_KEY,
  advanceBoss,
  freshBoss,
  parseBoss,
} from "../src/lib/boss/mission";
import { createBossStore } from "../src/lib/boss/store";
describe("Launch Control final boss", () => {
  it("connects the sorted output to search and dispatches the found supply after the oldest arrival", () => {
    const sort = BOSS_STEPS.filter((s) => s.phase === 0).at(-1)!;
    const search = BOSS_STEPS.filter((s) => s.phase === 1);
    expect(sort.after.values).toEqual(["2", "5", "7"]);
    expect(search[0].before.values).toEqual(sort.after.values);
    expect(
      search.filter((s) => s.answer.startsWith("Probe")).map((s) => s.answer),
    ).toEqual(["Probe index 1", "Probe index 2"]);
    expect(search.at(-1)!.after.values[search.at(-1)!.after.active!]).toBe("7");
    const queue = BOSS_STEPS.filter((s) => s.phase === 2);
    expect(queue[1].before.values).toEqual(["Scout", "Crate 7", "Tools"]);
    expect(queue[1].after).toEqual(queue[1].before); // Peek cannot dequeue.
    expect(queue[2].after.values).toEqual(["Crate 7", "Tools"]);
    expect(queue[3].after.values).toEqual(["Tools"]);
  });
  it("gates every step, keeps wrong choices unchanged, and restores checkpoints before and after Continue", () => {
    let state = advanceBoss(freshBoss());
    for (const step of BOSS_STEPS) {
      expect(step.options).toContain(step.answer);
      expect(new Set(step.options).size).toBe(step.options.length);
      expect(advanceBoss(state)).toBe(state);
      expect(
        advanceBoss(
          state,
          step.options.find((o) => o !== step.answer),
        ),
      ).toBe(state);
      state = advanceBoss(state, step.answer);
      expect(state.cleared).toBe(true);
      expect(parseBoss(JSON.stringify(state))).toEqual(state);
      state = advanceBoss(state);
      expect(parseBoss(JSON.stringify(state))).toEqual(state);
    }
    expect(state.index).toBe(BOSS_STEPS.length);
    expect(state.completed).toBe(true);
    expect(advanceBoss(state, "anything")).toBe(state);
    expect({ ...freshBoss(), completed: state.completed }).toEqual({
      version: 1,
      index: -1,
      cleared: false,
      completed: true,
    });
  });
  it("rejects invalid, oversized and incompatible saves", () => {
    for (const raw of [
      null,
      "{",
      "x".repeat(1001),
      "null",
      JSON.stringify({ version: 2 }),
      ...[-2, 1.5, BOSS_STEPS.length + 1].map((index) =>
        JSON.stringify({ ...freshBoss(), index }),
      ),
      JSON.stringify({ ...freshBoss(), cleared: true }),
      JSON.stringify({ ...freshBoss(), index: BOSS_STEPS.length }),
      JSON.stringify({ ...freshBoss(), index: 0, cleared: "yes" }),
    ])
      expect(parseBoss(raw)).toEqual(freshBoss());
  });
});
afterEach(() => vi.unstubAllGlobals());
it("persists boss checkpoints under a separate key without modifying lesson progress", () => {
  const entries = new Map([["algoquest.progress.v1", "keep this"]]);
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => entries.get(k) ?? null,
    setItem: (k: string, v: string) => entries.set(k, v),
  });
  const store = createBossStore(),
    listener = vi.fn();
  const unsubscribe = store.subscribe(listener);
  expect(store.getServerSnapshot().status).toBe("loading");
  store.load();
  store.write(advanceBoss(freshBoss()));
  expect(listener).toHaveBeenCalledTimes(2);
  expect(entries.get("algoquest.progress.v1")).toBe("keep this");
  expect(parseBoss(entries.get(BOSS_KEY)!)).toEqual(store.getSnapshot().save);
  const restored = createBossStore();
  restored.load();
  expect(restored.getSnapshot()).toEqual(store.getSnapshot());
  unsubscribe();
});
it("keeps a playable in-memory run when browser storage is blocked", () => {
  vi.stubGlobal("localStorage", {
    getItem: () => {
      throw Error("blocked");
    },
    setItem: () => {
      throw Error("blocked");
    },
  });
  const store = createBossStore();
  store.load();
  store.write(advanceBoss(freshBoss()));
  expect(store.getSnapshot().status).toBe("memory");
  expect(store.getSnapshot().save.index).toBe(0);
});
