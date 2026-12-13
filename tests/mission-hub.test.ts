import { it, expect } from "vitest";
import { hubProgress } from "../src/lib/progress/mission-hub";
import {
  emptyProgress,
  visitLesson,
  saveResult,
} from "../src/lib/progress/model";
import { progressLessons } from "../src/content/progress-specs";
it("starts with the first mission for a new visitor", () => {
  const hub = hubProgress(emptyProgress(), progressLessons);
  expect(hub.next).toBe(0);
  expect(hub.completed).toBe(0);
  expect(hub.states.every((s) => !s.started)).toBe(true);
});
it("resumes an unfinished visited mission ahead of an earlier unvisited mission", () => {
  const data = visitLesson(
    emptyProgress(),
    progressLessons[3].slug,
    progressLessons,
  );
  expect(hubProgress(data, progressLessons).next).toBe(3);
});
it("skips completed missions and offers the boss when every lesson is complete", () => {
  let data = emptyProgress();
  for (let i = 0; i < progressLessons.length; i++) {
    const spec = progressLessons[i];
    for (const activity of spec.activities)
      data = saveResult(
        data,
        spec.slug,
        activity.id,
        { best: activity.total, total: activity.total, complete: true },
        progressLessons,
      );
    const hub = hubProgress(data, progressLessons);
    expect(hub.completed).toBe(i + 1);
    expect(hub.next).toBe(i + 1 === progressLessons.length ? -1 : i + 1);
  }
});
it("does not treat a partial activity score as lesson completion", () => {
  const spec = progressLessons[0];
  const data = saveResult(
    emptyProgress(),
    spec.slug,
    "quiz",
    { best: 2, total: 6, complete: false },
    progressLessons,
  );
  const hub = hubProgress(data, progressLessons);
  expect(hub.next).toBe(0);
  expect(hub.completed).toBe(0);
  expect(hub.states[0].started).toBe(true);
});
