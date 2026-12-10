export const FLOW_RULES = {
  "stack-flow-v1": { questions: 7, challenges: 1 },
  "queue-flow-v1": { questions: 8, challenges: 2 },
  "insertion-flow-v1": { questions: 9, challenges: 3 },
  "circular-queue-flow-v1": { questions: 8, challenges: 2 },
  "binary-search-flow-v1": { questions: 8, challenges: 2 },
  "merge-sort-flow-v1": { questions: 8, challenges: 2 },
  "linear-search-flow-v1": { questions: 8, challenges: 2 },
  "hash-table-flow-v1": { questions: 8, challenges: 2 },
} as const;
export type FlowKind = keyof typeof FLOW_RULES;
export const STACK_FLOW_LAST = 17;
export type FlowCheckpoint = {
  kind: FlowKind;
  step: number;
  unlocked: number;
  correct: readonly boolean[];
  challengePoints?: readonly number[];
  assisted?: readonly boolean[];
};
export function flowLast(kind: FlowKind) {
  return 10 + FLOW_RULES[kind].questions;
}
export const freshCheckpoint = (
  kind: FlowKind = "stack-flow-v1",
): FlowCheckpoint => ({
  kind,
  step: 0,
  unlocked: 0,
  correct: Array(FLOW_RULES[kind].questions).fill(false),
  ...(kind === "insertion-flow-v1"
    ? { challengePoints: [0, 0, 0], assisted: [false, false, false] }
    : {}),
});
export function parseCheckpoint(
  value: unknown,
  expectedKind?: FlowKind,
): FlowCheckpoint | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return;
  const v = value as Record<string, unknown>;
  if (
    typeof v.kind !== "string" ||
    !Object.hasOwn(FLOW_RULES, v.kind) ||
    (expectedKind !== undefined && v.kind !== expectedKind)
  )
    return;
  const kind = v.kind as FlowKind;
  if (
    typeof v.step !== "number" ||
    typeof v.unlocked !== "number" ||
    !Number.isInteger(v.step) ||
    !Number.isInteger(v.unlocked) ||
    v.step < 0 ||
    v.step > v.unlocked ||
    v.unlocked > flowLast(kind) ||
    !Array.isArray(v.correct) ||
    v.correct.length !== FLOW_RULES[kind].questions ||
    v.correct.some((x) => typeof x !== "boolean")
  )
    return;
  if (
    v.correct.some(
      (x, i) =>
        (x && 10 + i > Number(v.unlocked)) ||
        (!x && 10 + i < Number(v.unlocked)),
    )
  )
    return;
  const cp: FlowCheckpoint = {
    kind,
    step: v.step,
    unlocked: v.unlocked,
    correct: [...v.correct],
  };
  if (kind === "insertion-flow-v1") {
    if (
      !Array.isArray(v.challengePoints) ||
      !Array.isArray(v.assisted) ||
      v.challengePoints.length !== 3 ||
      v.assisted.length !== 3 ||
      v.assisted.some((x) => typeof x !== "boolean")
    )
      return;
    const points = v.challengePoints,
      assisted = v.assisted;
    if (
      points.some(
        (p, i) => p !== (cp.correct[i] ? (assisted[i] ? 1 : 2) : 0),
      ) ||
      assisted.some((a, i) => a && 10 + i > cp.unlocked)
    )
      return;
    cp.challengePoints = [...points];
    cp.assisted = [...assisted];
  }
  return cp;
}
export function moveCheckpoint(
  cp: FlowCheckpoint,
  direction: "back" | "next",
  ready = false,
): FlowCheckpoint {
  const step =
    direction === "back"
      ? Math.max(0, cp.step - 1)
      : cp.step < cp.unlocked || ready
        ? Math.min(flowLast(cp.kind), cp.step + 1)
        : cp.step;
  return step === cp.step
    ? cp
    : { ...cp, step, unlocked: Math.max(cp.unlocked, step) };
}
export function markCorrect(cp: FlowCheckpoint, index: number): FlowCheckpoint {
  if (
    index !== cp.step - 10 ||
    index < 0 ||
    index >= cp.correct.length ||
    cp.correct[index]
  )
    return cp;
  const correct = [...cp.correct];
  correct[index] = true;
  const next = { ...cp, correct };
  if (cp.kind === "insertion-flow-v1" && index < 3) {
    const points = [...cp.challengePoints!];
    points[index] = cp.assisted![index] ? 1 : 2;
    next.challengePoints = points;
  }
  return next;
}
export function markAssisted(
  cp: FlowCheckpoint,
  index: number,
): FlowCheckpoint {
  if (
    cp.kind !== "insertion-flow-v1" ||
    index !== cp.step - 10 ||
    index < 0 ||
    index >= 3 ||
    cp.correct[index] ||
    cp.assisted![index]
  )
    return cp;
  const assisted = [...cp.assisted!];
  assisted[index] = true;
  return { ...cp, assisted };
}
export function flowScreen(
  step: number,
  kind: FlowKind = "stack-flow-v1",
): {
  kind: "intro" | "predict" | "operate" | "discover" | "question" | "results";
  stage?: number;
  question?: number;
} {
  if (!Number.isInteger(step) || step < 0 || step > flowLast(kind))
    throw new RangeError("Unknown lesson screen.");
  if (step === 0) return { kind: "intro" };
  if (step === flowLast(kind)) return { kind: "results" };
  if (step >= 10) return { kind: "question", question: step - 10 };
  const offset = step - 1;
  return {
    kind: (["predict", "operate", "discover"] as const)[offset % 3],
    stage: Math.floor(offset / 3),
  };
}
export function activityScore(
  cp: FlowCheckpoint,
  challengeCount: number,
  quizCount: number,
  index: number,
) {
  const challenge = index < challengeCount;
  const best =
    challenge && cp.kind === "insertion-flow-v1"
      ? cp.challengePoints!.reduce((a, b) => a + b, 0)
      : (challenge
          ? cp.correct.slice(0, challengeCount)
          : cp.correct.slice(challengeCount)
        ).filter(Boolean).length;
  const total =
    challenge && cp.kind === "insertion-flow-v1"
      ? 6
      : challenge
        ? challengeCount
        : quizCount;
  const complete = (
    challenge
      ? cp.correct.slice(0, challengeCount)
      : cp.correct.slice(challengeCount)
  ).every(Boolean);
  return { best, total, complete };
}
