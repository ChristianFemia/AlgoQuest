export const STACK_FLOW_LAST = 17;
export type FlowCheckpoint = {
  kind: "stack-flow-v1";
  step: number;
  unlocked: number;
  correct: readonly boolean[];
};
export const freshCheckpoint = (): FlowCheckpoint => ({
  kind: "stack-flow-v1",
  step: 0,
  unlocked: 0,
  correct: Array(7).fill(false),
});
export function parseCheckpoint(value: unknown): FlowCheckpoint | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return;
  const v = value as Record<string, unknown>;
  if (
    v.kind !== "stack-flow-v1" ||
    typeof v.step !== "number" ||
    typeof v.unlocked !== "number" ||
    !Number.isInteger(v.step) ||
    !Number.isInteger(v.unlocked) ||
    v.step < 0 ||
    v.step > v.unlocked ||
    v.unlocked > STACK_FLOW_LAST ||
    !Array.isArray(v.correct) ||
    v.correct.length !== 7 ||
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
  return {
    kind: "stack-flow-v1",
    step: v.step,
    unlocked: v.unlocked,
    correct: [...v.correct],
  };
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
        ? Math.min(STACK_FLOW_LAST, cp.step + 1)
        : cp.step;
  if (step === cp.step) return cp;
  return { ...cp, step, unlocked: Math.max(cp.unlocked, step) };
}
export function markCorrect(cp: FlowCheckpoint, index: number): FlowCheckpoint {
  if (index !== cp.step - 10 || index < 0 || index > 6) return cp;
  const correct = [...cp.correct];
  correct[index] = true;
  return { ...cp, correct };
}
export function flowScreen(step: number): {
  kind: "intro" | "predict" | "operate" | "discover" | "question" | "results";
  stage?: number;
  question?: number;
} {
  if (!Number.isInteger(step) || step < 0 || step > STACK_FLOW_LAST)
    throw new RangeError("Unknown lesson screen.");
  if (step === 0) return { kind: "intro" };
  if (step === STACK_FLOW_LAST) return { kind: "results" };
  if (step >= 10) return { kind: "question", question: step - 10 };
  const offset = step - 1;
  return {
    kind: (["predict", "operate", "discover"] as const)[offset % 3],
    stage: Math.floor(offset / 3),
  };
}
