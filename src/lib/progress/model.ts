import {
  parseCheckpoint,
  type FlowCheckpoint,
} from "../lesson-flow/checkpoint";
export const PROGRESS_KEY = "algoquest.progress.v1";
export type ActivityResult = { best: number; total: number; complete: boolean };
export type LessonProgress = {
  activities: Record<string, ActivityResult>;
  checkpoint?: FlowCheckpoint;
};
export type ProgressData = {
  version: 1;
  lessons: Record<string, LessonProgress>;
};
export type ActivitySpec = {
  id: string;
  total: number;
  completionAtAnyScore?: boolean;
};
export type ProgressSpec = {
  slug: string;
  activities: readonly ActivitySpec[];
  checkpoint?: boolean;
  checkpointKind?: FlowCheckpoint["kind"];
};
export const emptyProgress = (): ProgressData => ({ version: 1, lessons: {} });
function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
/** Discard unknown lessons/activities and invalid scores; never execute stored content. */
export function parseProgress(
  raw: string | null,
  specs: readonly ProgressSpec[],
): ProgressData {
  const clean = emptyProgress();
  if (!raw || raw.length > 100000) return clean;
  try {
    const data: unknown = JSON.parse(raw);
    if (!record(data) || data.version !== 1 || !record(data.lessons))
      return clean;
    for (const spec of specs) {
      const entry = data.lessons[spec.slug];
      if (!record(entry) || !record(entry.activities)) continue;
      const activities: Record<string, ActivityResult> = {};
      for (const a of spec.activities) {
        const result = entry.activities[a.id];
        if (
          !record(result) ||
          !Number.isInteger(result.best) ||
          !Number.isInteger(result.total) ||
          result.total !== a.total ||
          typeof result.best !== "number" ||
          result.best < 0 ||
          result.best > a.total ||
          typeof result.complete !== "boolean" ||
          (result.complete &&
            result.best !== a.total &&
            !a.completionAtAnyScore)
        )
          continue;
        activities[a.id] = {
          best: result.best,
          total: a.total,
          complete: result.complete,
        };
      }
      const checkpoint = spec.checkpoint
        ? parseCheckpoint(
            entry.checkpoint,
            spec.checkpointKind ?? "stack-flow-v1",
          )
        : undefined;
      clean.lessons[spec.slug] = {
        activities,
        ...(checkpoint ? { checkpoint } : {}),
      };
    }
  } catch {
    /* Broken or unsupported data starts fresh. */
  }
  return clean;
}
export function visitLesson(
  data: ProgressData,
  slug: string,
  specs: readonly ProgressSpec[],
): ProgressData {
  if (!specs.some((s) => s.slug === slug) || data.lessons[slug]) return data;
  return { ...data, lessons: { ...data.lessons, [slug]: { activities: {} } } };
}
export function saveResult(
  data: ProgressData,
  slug: string,
  id: string,
  result: ActivityResult,
  specs: readonly ProgressSpec[],
): ProgressData {
  const spec = specs
    .find((s) => s.slug === slug)
    ?.activities.find((a) => a.id === id);
  if (
    !spec ||
    result.total !== spec.total ||
    !Number.isInteger(result.best) ||
    result.best < 0 ||
    result.best > result.total ||
    (result.complete &&
      result.best !== spec.total &&
      !spec.completionAtAnyScore)
  )
    return data;
  const old = data.lessons[slug]?.activities[id];
  const next = {
    best: Math.max(old?.best ?? 0, result.best),
    total: spec.total,
    complete: !!old?.complete || result.complete,
  };
  if (old && old.best === next.best && old.complete === next.complete)
    return data;
  return {
    ...data,
    lessons: {
      ...data.lessons,
      [slug]: {
        ...data.lessons[slug],
        activities: { ...data.lessons[slug]?.activities, [id]: next },
      },
    },
  };
}
export function lessonCompletion(data: ProgressData, spec: ProgressSpec) {
  const activities = data.lessons[spec.slug]?.activities ?? {};
  const done = spec.activities.filter((a) => activities[a.id]?.complete).length;
  return {
    done,
    total: spec.activities.length,
    started: !!data.lessons[spec.slug],
    complete: done === spec.activities.length && done > 0,
  };
}

export function saveCheckpoint(
  data: ProgressData,
  slug: string,
  value: FlowCheckpoint,
  specs: readonly ProgressSpec[],
): ProgressData {
  const spec = specs.find((s) => s.slug === slug && s.checkpoint);
  const checkpoint = spec
    ? parseCheckpoint(value, spec.checkpointKind ?? "stack-flow-v1")
    : undefined;
  if (!checkpoint || !specs.some((s) => s.slug === slug && s.checkpoint))
    return data;
  return {
    ...data,
    lessons: {
      ...data.lessons,
      [slug]: {
        ...data.lessons[slug],
        activities: { ...data.lessons[slug]?.activities },
        checkpoint,
      },
    },
  };
}
