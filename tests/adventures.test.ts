import { adventureMeta } from "../src/content/adventure-meta";
import { describe, it, expect } from "vitest";
import {
  createAdventure,
  advanceAdventure,
  initialAdventure,
  type AdventureKind,
} from "../src/lib/adventures/missions";
const kinds: AdventureKind[] = [
  "insertion-sort",
  "queue",
  "circular-queue",
  "binary-search",
  "merge-sort",
  "linear-search",
  "hash-table",
];
describe.each(kinds)("%s adventure", (kind) => {
  it("has three complete, bounded chapters and safe unique scene identities", () => {
    const adventure = createAdventure(kind);
    expect(adventure.chapters).toHaveLength(3);
    expect(adventure.name).toBe(adventureMeta[kind].name);
    expect(adventure.tagline).toBe(adventureMeta[kind].tagline);
    expect(createAdventure(kind)).toEqual(adventure);
    for (const chapter of adventure.chapters) {
      expect(chapter.frames.length).toBeGreaterThan(1);
      expect(chapter.frames.length).toBeLessThan(80);
      expect(chapter.options[chapter.answer]).toBeTruthy();
      expect(chapter.discovery).toBeTruthy();
      for (const frame of chapter.frames) {
        expect(frame.message).toBeTruthy();
        expect(new Set(frame.tokens.map((t) => t.id)).size).toBe(
          frame.tokens.length,
        );
      }
    }
  });
  it("gates on a prediction, rejects out-of-order moves without changing engine state, and completes every chapter", () => {
    const adventure = createAdventure(kind);
    const original = JSON.stringify(adventure);
    let s = initialAdventure();
    expect(advanceAdventure(adventure, s, { type: "next" })).toBe(s);
    expect(
      advanceAdventure(adventure, s, {
        type: "act",
        action: adventure.chapters[0].frames[1].action,
      }),
    ).toBe(s);
    expect(
      advanceAdventure(adventure, s, { type: "predict", choice: -1 }),
    ).toBe(s);
    for (let chapter = 0; chapter < 3; chapter++) {
      const c = adventure.chapters[chapter];
      s = advanceAdventure(adventure, s, {
        type: "predict",
        choice: (c.answer + 1) % c.options.length,
      });
      expect(s.prediction).not.toBeNull();
      const wrong = advanceAdventure(adventure, s, {
        type: "act",
        action: "Invent an action",
      });
      expect(wrong.frame).toBe(s.frame);
      expect(wrong.mood).toBe("encourage");
      s = wrong;
      for (let frame = 1; frame < c.frames.length; frame++) {
        s = advanceAdventure(adventure, s, {
          type: "act",
          action: c.frames[frame].action,
        });
        expect(s.frame).toBe(frame);
      }
      expect(s.mood).toBe("cheer");
      expect(s.message).toContain(c.discovery);
      const before = s;
      s = advanceAdventure(adventure, s, { type: "next" });
      if (chapter === 2) expect(s).toBe(before);
      else expect(s.chapter).toBe(chapter + 1);
    }
    expect(advanceAdventure(adventure, s, { type: "restart" })).toEqual(
      initialAdventure(),
    );
    expect(JSON.stringify(adventure)).toBe(original);
  });
  it("can rewind and retry a real engine transition", () => {
    const a = createAdventure(kind);
    let s = advanceAdventure(a, initialAdventure(), {
      type: "predict",
      choice: 0,
    });
    s = advanceAdventure(a, s, {
      type: "act",
      action: a.chapters[0].frames[1].action,
    });
    s = advanceAdventure(a, s, { type: "back" });
    expect(s.frame).toBe(0);
    s = advanceAdventure(a, s, {
      type: "act",
      action: a.chapters[0].frames[1].action,
    });
    expect(s.frame).toBe(1);
  });
});
it("shows independently expected sorting and searching results", () => {
  const insertion = createAdventure("insertion-sort");
  expect(
    insertion.chapters[0].frames.at(-1)!.tokens.map((t) => t.label),
  ).toEqual(["2", "4"]);
  expect(
    insertion.chapters[1].frames.at(-1)!.tokens.map((t) => t.label),
  ).toEqual(["1", "2", "4"]);
  // Held cargo is not displayed twice during a shift.
  expect(
    insertion.chapters[0].frames.some(
      (f) => f.held === "2" && f.tokens.some((t) => t.label === "—"),
    ),
  ).toBe(true);
  const merge = createAdventure("merge-sort");
  expect(merge.chapters[1].frames.at(-1)!.tokens.map((t) => t.label)).toEqual([
    "1",
    "2",
    "3",
  ]);
  expect(merge.chapters[2].frames.at(-1)!.tokens.map((t) => t.id)).toEqual([
    "0",
    "1",
  ]);
  const binary = createAdventure("binary-search");
  expect(
    binary.chapters[0].frames.at(-1)!.tokens.find((t) => t.state === "success")
      ?.caption,
  ).toContain("3");
  expect(binary.chapters[2].frames.at(-1)!.action).toBe(
    "Report missing signal",
  );
  const linear = createAdventure("linear-search");
  expect(
    linear.chapters[0].frames.at(-1)!.tokens.find((t) => t.state === "success")
      ?.caption,
  ).toBe("index 1");
  expect(linear.chapters[1].frames.at(-1)!.stats).toContain("Comparisons: 3");
  expect(linear.chapters[2].frames.at(-1)!.stats).toContain("Comparisons: 0");
});
it("preserves FIFO order, ring wraparound, and unchanged state on rejection", () => {
  const queue = createAdventure("queue");
  expect(queue.chapters[0].frames.at(-1)!.tokens.map((t) => t.label)).toEqual([
    "—",
    "Torch",
    "—",
    "—",
  ]);
  const peek = queue.chapters[2].frames;
  expect(peek[1].tokens.map((t) => t.label)).toEqual(
    peek[0].tokens.map((t) => t.label),
  );
  expect(peek.at(-1)!.message).toContain("Underflow");
  const ring = createAdventure("circular-queue");
  expect(ring.chapters[0].frames.at(-1)!.stats).toContain("Head: 0 · Tail: 0");
  expect(ring.chapters[0].frames.at(-1)!.stats).toContain("Size: 4/4");
  expect(ring.chapters[1].frames.at(-1)!.tokens.map((t) => t.label)).toEqual([
    "Rope",
    "Beacon",
    "Torch",
    "Coin",
  ]);
  const full = ring.chapters[2].frames;
  expect(full[1].tokens.map((t) => t.label)).toEqual(
    full[0].tokens.map((t) => t.label),
  );
  expect(full[1].message).toContain("Overflow");
});
it("shows collision paths, chaining, duplicate handling, and missing-key termination", () => {
  const hash = createAdventure("hash-table");
  expect(
    hash.chapters[0].frames.at(-1)!.tokens.find((t) => t.label === "14")
      ?.caption,
  ).toBe("bucket 1");
  const chained = hash.chapters[1].frames
    .at(-1)!
    .tokens.filter((t) => t.label !== "—");
  expect(chained.map((t) => t.caption)).toEqual([
    "bucket 4",
    "bucket 4",
    "bucket 4",
  ]);
  expect(
    hash.chapters[2].frames.at(-1)!.tokens.filter((t) => t.label === "7"),
  ).toHaveLength(1);
  expect(hash.chapters[2].frames.at(-1)!.action).toBe("Report missing signal");
});
