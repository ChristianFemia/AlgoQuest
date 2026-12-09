export const STACK_FLOW_LAST = 17;
export type FlowCheckpoint = {
  kind: "stack-flow-v1" | "queue-flow-v1";
  step: number;
  unlocked: number;
  correct: readonly boolean[];
};
export function flowLast(kind: FlowCheckpoint["kind"]) {
  return kind === "queue-flow-v1" ? 18 : STACK_FLOW_LAST;
}
export const freshCheckpoint = (
  kind: FlowCheckpoint["kind"] = "stack-flow-v1",
): FlowCheckpoint => ({
  kind,
  step: 0,
  unlocked: 0,
  correct: Array(kind === "queue-flow-v1" ? 8 : 7).fill(false),
});
export function parseCheckpoint(
  value: unknown,
  expectedKind?: FlowCheckpoint["kind"],
): FlowCheckpoint | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return;
  const v = value as Record<string, unknown>;
  if (
    (v.kind !== "stack-flow-v1" && v.kind !== "queue-flow-v1") ||
    (expectedKind !== undefined && v.kind !== expectedKind) ||
    typeof v.step !== "number" ||
    typeof v.unlocked !== "number" ||
    !Number.isInteger(v.step) ||
    !Number.isInteger(v.unlocked) ||
    v.step < 0 ||
    v.step > v.unlocked ||
    v.unlocked > (v.kind === "queue-flow-v1" ? 18 : STACK_FLOW_LAST) ||
    !Array.isArray(v.correct) ||
    v.correct.length !== (v.kind === "queue-flow-v1" ? 8 : 7) ||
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
    kind: v.kind as FlowCheckpoint["kind"],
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
        ? Math.min(flowLast(cp.kind), cp.step + 1)
        : cp.step;
  if (step === cp.step) return cp;
  return { ...cp, step, unlocked: Math.max(cp.unlocked, step) };
}
export function markCorrect(cp: FlowCheckpoint, index: number): FlowCheckpoint {
  if (index !== cp.step - 10 || index < 0 || index >= cp.correct.length)
    return cp;
  const correct = [...cp.correct];
  correct[index] = true;
  return { ...cp, correct };
}
export function flowScreen(
  step: number,
  kind: FlowCheckpoint["kind"] = "stack-flow-v1",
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
