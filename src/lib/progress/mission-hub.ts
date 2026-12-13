import {
  lessonCompletion,
  type ProgressData,
  type ProgressSpec,
} from "./model";
/** Resume an unfinished visited lesson first; after all lessons, head to the boss. */
export function hubProgress(
  data: ProgressData,
  specs: readonly ProgressSpec[],
) {
  const states = specs.map((spec) => lessonCompletion(data, spec));
  const started = states.findIndex((s) => s.started && !s.complete);
  const next = started >= 0 ? started : states.findIndex((s) => !s.complete);
  return { states, next, completed: states.filter((s) => s.complete).length };
}
