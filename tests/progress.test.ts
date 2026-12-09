import { afterEach, describe, expect, it, vi } from "vitest";
import {
  emptyProgress,
  parseProgress,
  saveResult,
  visitLesson,
  lessonCompletion,
  PROGRESS_KEY,
  type ProgressSpec,
} from "../src/lib/progress/model";
import { createProgressStore } from "../src/lib/progress/store";
import { progressLessons } from "../src/content/progress-specs";
const specs: readonly ProgressSpec[] = [
  {
    slug: "test/lesson",
    activities: [
      { id: "quiz", total: 6 },
      { id: "game", total: 6, completionAtAnyScore: true },
    ],
  },
];
const result = { best: 6, total: 6, complete: true };
afterEach(() => vi.unstubAllGlobals());
describe("progress validation and scoring", () => {
  it("accepts only versioned known activities with valid scores", () => {
    const data = {
      version: 1,
      lessons: {
        "unknown/lesson": { activities: { quiz: result } },
        "test/lesson": { activities: { quiz: result, unknown: result } },
      },
    };
    expect(parseProgress(JSON.stringify(data), specs)).toEqual({
      version: 1,
      lessons: { "test/lesson": { activities: { quiz: result } } },
    });
    for (const raw of [
      null,
      "broken",
      "[]",
      '{"version":2}',
      JSON.stringify({ version: 1, lessons: null }),
      "x".repeat(100001),
    ])
      expect(parseProgress(raw, specs)).toEqual(emptyProgress());
  });
  it.each([
    { best: -1, total: 6, complete: false },
    { best: 7, total: 6, complete: false },
    { best: 1.5, total: 6, complete: false },
    { best: 6, total: 5, complete: true },
    { best: 0, total: 6, complete: true },
    { best: 6, total: 6, complete: "yes" },
  ])("drops malformed results: %j", (bad) => {
    const raw = JSON.stringify({
      version: 1,
      lessons: { "test/lesson": { activities: { quiz: bad } } },
    });
    expect(parseProgress(raw, specs).lessons["test/lesson"].activities).toEqual(
      {},
    );
  });
  it("retains best scores and completed states when practicing again", () => {
    let data = saveResult(
      emptyProgress(),
      "test/lesson",
      "quiz",
      { best: 2, total: 6, complete: false },
      specs,
    );
    data = saveResult(data, "test/lesson", "quiz", result, specs);
    const again = saveResult(
      data,
      "test/lesson",
      "quiz",
      { best: 1, total: 6, complete: false },
      specs,
    );
    expect(again).toBe(data);
    expect(again.lessons["test/lesson"].activities.quiz).toEqual(result);
    expect(lessonCompletion(again, specs[0])).toMatchObject({
      done: 1,
      complete: false,
    });
    const done = saveResult(
      again,
      "test/lesson",
      "game",
      { best: 3, total: 6, complete: true },
      specs,
    );
    expect(lessonCompletion(done, specs[0])).toMatchObject({
      done: 2,
      complete: true,
    });
    expect(parseProgress(JSON.stringify(done), specs)).toEqual(done);
  });
  it("records visits without marking a lesson completed; unknown writes are ignored", () => {
    const data = visitLesson(emptyProgress(), "test/lesson", specs);
    expect(lessonCompletion(data, specs[0])).toEqual({
      done: 0,
      total: 2,
      started: true,
      complete: false,
    });
    expect(visitLesson(data, "test/lesson", specs)).toBe(data);
    expect(visitLesson(data, "unknown", specs)).toBe(data);
    expect(saveResult(data, "test/lesson", "unknown", result, specs)).toBe(
      data,
    );
    expect(
      saveResult(
        data,
        "test/lesson",
        "quiz",
        { best: 0, total: 6, complete: true },
        specs,
      ),
    ).toBe(data);
  });
  it("provides specs for every quiz and challenge without missing totals", () => {
    expect(progressLessons).toHaveLength(8);
    for (const lesson of progressLessons) {
      expect(lesson.activities).toHaveLength(2);
      for (const activity of lesson.activities)
        expect(Number.isInteger(activity.total) && activity.total > 0).toBe(
          true,
        );
    }
  });
});
function browser({
  readFail = false,
  writeFail = false,
  removeFail = false,
} = {}) {
  const data = new Map<string, string>();
  const events = new Map<
    string,
    Set<(event: { key: string | null }) => void>
  >();
  const localStorage = {
    getItem: (key: string) => {
      if (readFail) throw new Error("denied");
      return data.get(key) ?? null;
    },
    setItem: (key: string, value: string) => {
      if (writeFail) throw new Error("quota");
      data.set(key, value);
    },
    removeItem: (key: string) => {
      if (removeFail) throw new Error("denied");
      data.delete(key);
    },
  };
  vi.stubGlobal("window", {
    localStorage,
    addEventListener: (
      name: string,
      fn: (event: { key: string | null }) => void,
    ) => {
      if (!events.has(name)) events.set(name, new Set());
      events.get(name)!.add(fn);
    },
    removeEventListener: (
      name: string,
      fn: (event: { key: string | null }) => void,
    ) => events.get(name)?.delete(fn),
  });
  return {
    data,
    localStorage,
    event: (key: string | null) =>
      events.get("storage")?.forEach((fn) => fn({ key })),
    events,
  };
}
describe("SSR-safe progress storage", () => {
  it("constructs without a browser and returns a stable empty server snapshot", () => {
    const store = createProgressStore(specs);
    expect(store.getServerSnapshot().status).toBe("loading");
    expect(store.getServerSnapshot()).toBe(store.getServerSnapshot());
    expect(store.getSnapshot()).toBe(store.getSnapshot());
  });
  it("saves, reloads in a new store, and resets only AlgoQuest data", () => {
    const b = browser();
    b.data.set("other-app", "keep");
    const store = createProgressStore(specs);
    const notify = vi.fn();
    const unsubscribe = store.subscribe(notify);
    store.result("test/lesson", "quiz", result);
    expect(b.data.has(PROGRESS_KEY)).toBe(true);
    const reload = createProgressStore(specs);
    const off = reload.subscribe(() => {});
    expect(
      reload.getSnapshot().data.lessons["test/lesson"].activities.quiz,
    ).toEqual(result);
    store.reset();
    expect(b.data.get("other-app")).toBe("keep");
    expect(b.data.has(PROGRESS_KEY)).toBe(false);
    expect(store.getSnapshot().data).toEqual(emptyProgress());
    expect(notify).toHaveBeenCalled();
    unsubscribe();
    off();
    expect(b.events.get("storage")?.size).toBe(0);
  });
  it.each([{ readFail: true }, { writeFail: true }])(
    "keeps learning functional when storage is blocked: %j",
    (failure) => {
      browser(failure);
      const store = createProgressStore(specs);
      let off = store.subscribe(() => {});
      store.result("test/lesson", "quiz", result);
      expect(store.getSnapshot().status).toBe("memory");
      expect(
        store.getSnapshot().data.lessons["test/lesson"].activities.quiz
          .complete,
      ).toBe(true);
      off();
      off = store.subscribe(() => {});
      expect(
        store.getSnapshot().data.lessons["test/lesson"].activities.quiz
          .complete,
      ).toBe(true);
      off();
    },
  );
  it("handles corrupt data, other-tab writes, and external clears", () => {
    const b = browser();
    b.data.set(PROGRESS_KEY, "broken");
    const store = createProgressStore(specs);
    const off = store.subscribe(() => {});
    expect(store.getSnapshot().data).toEqual(emptyProgress());
    const data = saveResult(
      emptyProgress(),
      "test/lesson",
      "quiz",
      result,
      specs,
    );
    b.data.set(PROGRESS_KEY, JSON.stringify(data));
    b.event(PROGRESS_KEY);
    expect(store.getSnapshot().data).toEqual(data);
    store.result("test/lesson", "game", { best: 4, total: 6, complete: true });
    expect(lessonCompletion(store.getSnapshot().data, specs[0]).complete).toBe(
      true,
    );
    b.data.clear();
    b.event(null);
    expect(store.getSnapshot().data).toEqual(emptyProgress());
    off();
  });
  it("reports reset failures without crashing", () => {
    const b = browser({ removeFail: true });
    const store = createProgressStore(specs);
    const off = store.subscribe(() => {});
    store.result("test/lesson", "quiz", result);
    store.reset();
    expect(store.getSnapshot().status).toBe("memory");
    expect(store.getSnapshot().data).toEqual(emptyProgress());
    expect(b.data.has(PROGRESS_KEY)).toBe(true);
    off();
  });
});
