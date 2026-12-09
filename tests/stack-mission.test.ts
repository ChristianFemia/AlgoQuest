import { expect, it } from "vitest";
import {
  missionReducer,
  startMission,
  stackMissions,
} from "../src/lib/algorithms/stack-mission";
it("requires prediction before operating, and accepts curiosity rather than penalizing mistakes", () => {
  const initial = startMission();
  expect(
    missionReducer(initial, {
      type: "operate",
      action: { type: "push", value: "Torch" },
    }),
  ).toBe(initial);
  const wrong = missionReducer(initial, { type: "predict", choice: 0 });
  expect(wrong.predicted).toBe(true);
  expect(wrong.reaction).toBe("encourage");
  const next = missionReducer(wrong, {
    type: "operate",
    action: { type: "push", value: "Torch" },
  });
  expect(next.items).toEqual(["Map", "Torch"]);
  expect(next.done).toBe(true);
  expect(initial.items).toEqual(["Map"]);
});
it("only advances when a stage is solved and follows the tested stack rules through the whole adventure", () => {
  let s = startMission();
  expect(missionReducer(s, { type: "next" })).toBe(s);
  s = missionReducer(s, { type: "predict", choice: 1 });
  s = missionReducer(s, {
    type: "operate",
    action: { type: "push", value: "Torch" },
  });
  s = missionReducer(s, { type: "next" });
  expect(s.stage).toBe(1);
  s = missionReducer(s, { type: "predict", choice: 2 });
  s = missionReducer(s, { type: "operate", action: { type: "peek" } });
  expect(s.done).toBe(false);
  expect(s.last!.value).toBe("Rope");
  s = missionReducer(s, { type: "operate", action: { type: "pop" } });
  expect(s.items).toEqual(["Map", "Torch"]);
  expect(s.done).toBe(false);
  const items = s.items;
  s = missionReducer(s, { type: "operate", action: { type: "peek" } });
  expect(s.items).toBe(items);
  expect(s.done).toBe(true);
  s = missionReducer(s, { type: "next" });
  s = missionReducer(s, { type: "predict", choice: 1 });
  const full = s.items;
  s = missionReducer(s, {
    type: "operate",
    action: { type: "push", value: "Beacon" },
  });
  expect(s.items).toBe(full);
  expect(s.last!.status).toBe("full");
  expect(s.done).toBe(false);
  s = missionReducer(s, { type: "operate", action: { type: "peek" } });
  expect(s.items).toBe(full);
  expect(s.removed).toBe(false);
  s = missionReducer(s, { type: "operate", action: { type: "pop" } });
  expect(s.last!.value).toBe("Coin");
  s = missionReducer(s, {
    type: "operate",
    action: { type: "push", value: "Beacon" },
  });
  expect(s.items).toEqual(["Map", "Key", "Torch", "Rope", "Compass", "Beacon"]);
  expect(s.done).toBe(true);
  expect(s.reaction).toBe("cheer");
  expect(missionReducer(s, { type: "next" })).toBe(s);
  expect(missionReducer(s, { type: "restart" })).toEqual(startMission());
});
it("keeps stage blueprints deterministic and validates unknown stages", () => {
  expect(stackMissions).toHaveLength(3);
  expect(startMission()).toEqual(startMission());
  expect(() => startMission(3)).toThrow();
});
