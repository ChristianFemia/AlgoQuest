import { insertionSortSteps } from "../algorithms/insertion-sort";
import { insertionView } from "../algorithms/insertion-view";
import { binarySearchSteps } from "../algorithms/binary-search";
import {
  createQueue,
  queueStep,
  queueOrder,
  describeQueueEvent,
} from "../algorithms/queue";
export type BossBoard = {
  title: string;
  values: readonly string[];
  captions: readonly string[];
  active?: number | null;
  held?: number | null;
  stats: string;
};
export type BossStep = {
  phase: number;
  title: string;
  prompt: string;
  options: readonly string[];
  answer: string;
  hint: string;
  explanation: string;
  before: BossBoard;
  after: BossBoard;
};
const cargo = [7, 2, 5];
const sorted = insertionSortSteps(cargo).at(-1)!.values;
const plain = (values: readonly number[]): BossBoard => ({
  title: "Cargo rail · crate IDs",
  values: values.map(String),
  captions: values.map((_, i) => `index ${i}`),
  stats: "Target supply crate: 7",
});
function strategy(
  phase: number,
  title: string,
  prompt: string,
  options: readonly string[],
  answer: string,
  hint: string,
  board: BossBoard,
): BossStep {
  return {
    phase,
    title,
    prompt,
    options,
    answer,
    hint,
    explanation: hint,
    before: board,
    after: board,
  };
}
export function createBossMission(): readonly BossStep[] {
  const result: BossStep[] = [];
  result.push(
    strategy(
      0,
      "Untangle the cargo",
      "The Glitch scrambled [7, 2, 5]. What prepares it for binary search?",
      ["Sort the crate IDs", "Search the unsorted rail", "Reverse the queue"],
      "Sort the crate IDs",
      "Binary search needs ascending order. Sorting first makes its half-discarding rule safe.",
      plain(cargo),
    ),
  );
  const trace = insertionSortSteps(cargo);
  const labels = {
    select: "Lift the next crate",
    compare: "Compare with the held crate",
    shift: "Shift the larger crate right",
    insert: "Insert the held crate",
    complete: "Confirm the sorted rail",
    start: "Start",
  };
  function sortBoard(step: (typeof trace)[number]): BossBoard {
    const view = insertionView(step);
    return {
      ...plain(step.values),
      values: step.values.map((v, i) => (i === view.gap ? "—" : String(v))),
      held: view.gap !== null ? view.key : null,
      active: view.active,
      stats: `${step.comparisons} comparisons · ${step.shifts} shifts`,
    };
  }
  for (let i = 1; i < trace.length; i++) {
    const before = trace[i - 1],
      after = trace[i],
      answer = labels[after.type];
    const options = [
      answer,
      ...Object.values(labels)
        .filter((v) => v !== answer && v !== "Start")
        .slice(i % 3, (i % 3) + 2),
    ];
    result.push({
      phase: 0,
      title: "Repair the sorting rail",
      prompt: "Choose the next insertion-sort action.",
      options: options
        .slice(i % options.length)
        .concat(options.slice(0, i % options.length)),
      answer,
      hint:
        after.type === "select"
          ? "Hold the next unsorted crate outside the rail."
          : after.type === "compare"
            ? "Check the value to the left against the held key before moving it."
            : after.type === "shift"
              ? "The compared value is larger than the held key. Move it one slot right."
              : after.type === "insert"
                ? "The held key has found its gap. Place it back on the rail."
                : "Every crate is now in ascending order.",
      explanation: insertionView(after).description,
      before: sortBoard(before),
      after: sortBoard(after),
    });
  }
  result.push(
    strategy(
      1,
      "Lock onto crate 7",
      "The rail is sorted. Which search can discard half the candidates at each probe?",
      ["Binary search", "Guess a random crate", "Use FIFO dispatch"],
      "Binary search",
      "Probe the midpoint of a sorted interval, then use the comparison to keep only the possible half.",
      plain(sorted),
    ),
  );
  const search = binarySearchSteps(sorted, 7);
  const searchBoard = (s: (typeof search)[number]): BossBoard => ({
    ...plain(s.values),
    active: s.mid,
    captions: s.values.map((_, i) =>
      i < s.low || i > s.high
        ? `index ${i} · ruled out`
        : `index ${i} · candidate`,
    ),
    stats: `Target: 7 · interval ${s.low}–${s.high} · ${s.probes} probes`,
  });
  for (let i = 1; i < search.length; i++) {
    const before = search[i - 1],
      after = search[i];
    const answer =
      after.type === "probe"
        ? `Probe index ${after.mid}`
        : after.type === "found"
          ? "Confirm crate 7"
          : after.low > before.low
            ? "Keep the upper half"
            : "Keep the lower half";
    const options =
      after.type === "probe"
        ? sorted.map((_, j) => `Probe index ${j}`)
        : after.type === "found"
          ? ["Report no match", answer, "Discard the matching crate"]
          : [
              "Keep the lower half",
              "Keep the upper half",
              "Keep the entire rail",
            ];
    result.push({
      phase: 1,
      title: "Find the supply crate",
      prompt:
        after.type === "probe"
          ? "Which index is the midpoint of the current candidate interval?"
          : after.type === "found"
            ? "The probed ID equals 7. What now?"
            : "Compare the probed value with 7. Which candidates can stay?",
      options,
      answer,
      hint:
        after.type === "probe"
          ? `Use low + floor((high − low) / 2), with low=${before.low} and high=${before.high}.`
          : after.type === "found"
            ? "An exact match ends the search."
            : "A midpoint smaller than the target rules out itself and everything to its left.",
      explanation: after.message,
      before: searchBoard(before),
      after: searchBoard(after),
    });
  }
  let queue = createQueue(3);
  for (const value of ["Scout", "Crate 7", "Tools"])
    queue = queueStep(queue, { type: "enqueue", value }).state;
  const queueBoard = (q: typeof queue): BossBoard => ({
    title: "Launch queue · front → back",
    values: queueOrder(q),
    captions: queueOrder(q).map((_, i) =>
      i === 0 ? "front · next to launch" : "waiting",
    ),
    active: 0,
    stats: `${q.size} deliveries waiting · FIFO`,
  });
  result.push(
    strategy(
      2,
      "Beat the dispatch jam",
      "Scout arrived before Crate 7. Which rule keeps those deliveries fair?",
      ["LIFO · newest first", "FIFO · oldest first", "Largest crate ID first"],
      "FIFO · oldest first",
      "A queue serves arrivals in order. Scout launches before Crate 7; newly arriving jobs cannot jump ahead.",
      queueBoard(queue),
    ),
  );
  for (const type of ["peek", "dequeue", "dequeue"] as const) {
    const before = queue,
      event = queueStep(queue, { type });
    queue = event.state;
    result.push({
      phase: 2,
      title:
        type === "peek" ? "Check the launch desk" : "Launch in arrival order",
      prompt:
        type === "peek"
          ? "Read the front ticket without removing it."
          : "Send the front delivery. Crate 7 must wait for Scout’s turn.",
      options: [
        "Peek at front",
        "Dequeue front delivery",
        "Pop the newest delivery",
      ],
      answer: type === "peek" ? "Peek at front" : "Dequeue front delivery",
      hint:
        type === "peek"
          ? "Peek reads; dequeue removes. The queue must stay unchanged for this check."
          : "Dequeue removes the oldest waiting delivery at the front.",
      explanation: describeQueueEvent(event),
      before: queueBoard(before),
      after: queueBoard(queue),
    });
  }
  return result;
}
export const BOSS_STEPS = createBossMission();
export const BOSS_KEY = "algoquest.boss.v1";
export type BossSave = {
  version: 1;
  index: number;
  cleared: boolean;
  completed: boolean;
};
export const freshBoss = (): BossSave => ({
  version: 1,
  index: -1,
  cleared: false,
  completed: false,
});
export function parseBoss(raw: string | null): BossSave {
  try {
    if (!raw || raw.length > 1000) return freshBoss();
    const v = JSON.parse(raw);
    if (
      v?.version !== 1 ||
      !Number.isInteger(v.index) ||
      v.index < -1 ||
      v.index > BOSS_STEPS.length ||
      typeof v.cleared !== "boolean" ||
      typeof v.completed !== "boolean" ||
      (v.index === -1 && v.cleared) ||
      (v.index === BOSS_STEPS.length && (!v.completed || v.cleared))
    )
      return freshBoss();
    return {
      version: 1,
      index: v.index,
      cleared: v.cleared,
      completed: v.completed,
    };
  } catch {
    return freshBoss();
  }
}
export function advanceBoss(state: BossSave, choice?: string): BossSave {
  if (state.index === BOSS_STEPS.length) return state;
  if (state.index === -1 || state.cleared) {
    const index = state.index + 1;
    return {
      ...state,
      index,
      cleared: false,
      completed: state.completed || index === BOSS_STEPS.length,
    };
  }
  return choice === BOSS_STEPS[state.index].answer
    ? { ...state, cleared: true }
    : state;
}
