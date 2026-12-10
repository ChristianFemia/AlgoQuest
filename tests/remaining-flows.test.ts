import { describe, it, expect } from "vitest";
import {
  FLOW_RULES,
  freshCheckpoint,
  moveCheckpoint,
  markCorrect,
  markAssisted,
  parseCheckpoint,
  flowScreen,
  flowLast,
  activityScore,
} from "../src/lib/lesson-flow/checkpoint";
import {
  engineChallenges,
  operationChoices,
  type EngineKind,
} from "../src/lib/lesson-flow/engine-lessons";
import { createAdventure } from "../src/lib/adventures/missions";
import { flowKinds } from "../src/content/flow-meta";
import { progressLessons } from "../src/content/progress-specs";
import { lessons } from "../src/content/lessons";
import {
  emptyProgress,
  saveCheckpoint,
  saveResult,
  parseProgress,
} from "../src/lib/progress/model";
const kinds: EngineKind[] = [
  "insertion-sort",
  "circular-queue",
  "binary-search",
  "merge-sort",
  "linear-search",
  "hash-table",
];
describe.each(kinds)("%s guided flow", (kind) => {
  it("integrates every challenge, quiz, and checkpoint through the full screen sequence", () => {
    const lesson = lessons.find((l) => l.visualizer === kind)!;
    const spec = progressLessons.find((s) => s.slug === lesson.slug)!;
    const challenges = engineChallenges(kind);
    const rule = FLOW_RULES[flowKinds[kind]];
    expect(spec.checkpointKind).toBe(flowKinds[kind]);
    expect(challenges.length).toBe(rule.challenges);
    expect(challenges.length + lesson.quizzes.length).toBe(rule.questions);
    let cp = freshCheckpoint(flowKinds[kind]);
    let data = emptyProgress();
    for (let step = 0; step < 10; step++) cp = moveCheckpoint(cp, "next", true);
    for (let q = 0; q < rule.questions; q++) {
      expect(flowScreen(cp.step, cp.kind)).toEqual({
        kind: "question",
        question: q,
      });
      cp = markCorrect(cp, q);
      data = saveCheckpoint(data, lesson.slug, cp, progressLessons);
      const score = activityScore(
        cp,
        challenges.length,
        lesson.quizzes.length,
        q,
      );
      data = saveResult(
        data,
        lesson.slug,
        q < challenges.length ? lesson.challenges[0].id : "quiz",
        score,
        progressLessons,
      );
      cp = moveCheckpoint(cp, "next", true);
      expect(parseCheckpoint(cp, cp.kind)).toEqual(cp);
    }
    expect(cp.step).toBe(flowLast(cp.kind));
    expect(flowScreen(cp.step, cp.kind).kind).toBe("results");
    expect(data.lessons[lesson.slug].activities.quiz).toEqual({
      best: 6,
      total: 6,
      complete: true,
    });
    expect(
      data.lessons[lesson.slug].activities[lesson.challenges[0].id].complete,
    ).toBe(true);
    data = saveCheckpoint(data, lesson.slug, cp, progressLessons);
    expect(parseProgress(JSON.stringify(data), progressLessons)).toEqual(data);
    expect(parseCheckpoint(cp, "stack-flow-v1")).toBeUndefined();
    expect(
      saveCheckpoint(data, "data-structures/stacks", cp, progressLessons),
    ).toBe(data);
  });
  it("offers the true next action with unique bounded alternatives at every engine step", () => {
    const a = createAdventure(kind);
    for (const chapter of a.chapters)
      for (let i = 0; i < chapter.frames.length - 1; i++) {
        const choices = operationChoices(a, chapter, i);
        expect(choices).toContain(chapter.frames[i + 1].action);
        expect(choices.length).toBeLessThanOrEqual(3);
        expect(new Set(choices).size).toBe(choices.length);
      }
    expect(
      operationChoices(a, a.chapters[0], a.chapters[0].frames.length - 1),
    ).toEqual([]);
  });
});
it("persists detective hint/retry penalties, never penalizes an already mastered case, and preserves old scores", () => {
  let cp = freshCheckpoint("insertion-flow-v1");
  for (let i = 0; i < 10; i++) cp = moveCheckpoint(cp, "next", true);
  cp = markAssisted(cp, 0);
  expect(parseCheckpoint(cp)).toEqual(cp);
  cp = markCorrect(cp, 0);
  expect(cp.challengePoints).toEqual([1, 0, 0]);
  cp = moveCheckpoint(cp, "next", true);
  cp = markCorrect(cp, 1);
  cp = moveCheckpoint(cp, "next", true);
  cp = markAssisted(cp, 2);
  cp = markCorrect(cp, 2);
  expect(activityScore(cp, 3, 6, 2)).toEqual({
    best: 4,
    total: 6,
    complete: true,
  });
  expect(parseCheckpoint(cp)).toEqual(cp);
  expect(markAssisted(cp, 2)).toBe(cp);
  const invalid = { ...cp, challengePoints: [2, 2, 2] };
  expect(parseCheckpoint(invalid)).toBeUndefined();
  expect(parseCheckpoint({ ...cp, assisted: [false, false] })).toBeUndefined();
  let data = emptyProgress();
  // The registry's challenge id is sourced from lesson content rather than a UI label.
  const lesson = lessons.find((l) => l.visualizer === "insertion-sort")!;
  data = saveResult(
    data,
    lesson.slug,
    lesson.challenges[0].id,
    { best: 6, total: 6, complete: true },
    progressLessons,
  );
  data = saveCheckpoint(data, lesson.slug, cp, progressLessons);
  data = saveResult(
    data,
    lesson.slug,
    lesson.challenges[0].id,
    activityScore(cp, 3, 6, 2),
    progressLessons,
  );
  expect(
    data.lessons[lesson.slug].activities[lesson.challenges[0].id].best,
  ).toBe(6);
});
it("keeps every lesson's checkpoints independent and rejects mismatched discriminators", () => {
  let data = emptyProgress();
  for (const spec of progressLessons) {
    const cp = moveCheckpoint(
      freshCheckpoint(spec.checkpointKind!),
      "next",
      true,
    );
    data = saveCheckpoint(data, spec.slug, cp, progressLessons);
  }
  const restored = parseProgress(JSON.stringify(data), progressLessons);
  expect(restored).toEqual(data);
  expect(Object.keys(restored.lessons)).toHaveLength(8);
  for (const spec of progressLessons)
    expect(restored.lessons[spec.slug].checkpoint!.kind).toBe(
      spec.checkpointKind,
    );
});
