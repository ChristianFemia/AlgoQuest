import { insertionSortSteps } from "../algorithms/insertion-sort";
import { insertionView } from "../algorithms/insertion-view";
import { mergeSortSteps } from "../algorithms/merge-sort";
import { binarySearchSteps } from "../algorithms/binary-search";
import { linearSearchSteps } from "../algorithms/linear-search";
import { hashTableSteps, type HashMode } from "../algorithms/hash-table";
import {
  createQueue,
  queueStep,
  describeQueueEvent,
  type QueueAction,
  type QueueState,
} from "../algorithms/queue";
export type AdventureKind =
  | "insertion-sort"
  | "queue"
  | "circular-queue"
  | "binary-search"
  | "merge-sort"
  | "linear-search"
  | "hash-table";
export type Token = {
  id: string;
  label: string;
  caption: string;
  state?: "active" | "muted" | "success";
};
export type Frame = {
  action: string;
  message: string;
  tokens: readonly Token[];
  stats: readonly string[];
  held?: string;
  runs?: readonly { label: string; tokens: readonly Token[] }[];
};
export type Chapter = {
  title: string;
  intro: string;
  prompt: string;
  options: readonly string[];
  answer: number;
  hint: string;
  discovery: string;
  frames: readonly Frame[];
};
export type Adventure = {
  kind: AdventureKind;
  name: string;
  tagline: string;
  ending: string;
  board: string;
  chapters: readonly Chapter[];
  actions: readonly string[];
};
const token = (
  id: string,
  label: string,
  caption: string,
  state?: Token["state"],
): Token => ({ id, label, caption, state });
function insertionFrames(values: readonly number[]): Frame[] {
  return insertionSortSteps(values)
    .filter((s) => s.type !== "compare")
    .map((s) => {
      const view = insertionView(s);
      return {
        action:
          s.type === "start"
            ? "Begin"
            : s.type === "select"
              ? "Lift next cargo"
              : s.type === "shift"
                ? "Shift larger cargo right"
                : s.type === "insert"
                  ? "Place held cargo"
                  : "Finish sorting",
        message: view.description,
        tokens: s.values.map((v, i) =>
          token(
            String(i),
            i === view.gap ? "—" : String(v),
            i === view.gap ? "Gap" : `index ${i}`,
            i === view.active
              ? "active"
              : i < s.sortedPrefix && i !== view.gap
                ? "success"
                : undefined,
          ),
        ),
        held:
          view.key !== null && view.gap !== null ? String(view.key) : undefined,
        stats: [`Comparisons: ${s.comparisons}`, `Shifts: ${s.shifts}`],
      };
    });
}
function searchFrames(
  values: readonly number[],
  target: number,
  binary: boolean,
): Frame[] {
  if (!binary)
    return linearSearchSteps(values, target).map((s) => ({
      action:
        s.type === "start"
          ? "Begin"
          : s.type === "inspect"
            ? "Inspect next crate"
            : s.type === "skip"
              ? "Move past this crate"
              : s.type === "found"
                ? "Report first match"
                : "Report missing signal",
      message: s.message,
      tokens: s.values.map((v, i) =>
        token(
          String(i),
          String(v),
          `index ${i}`,
          i === s.index
            ? s.type === "found"
              ? "success"
              : "active"
            : s.type === "not-found" || (s.index !== null && i < s.index)
              ? "muted"
              : undefined,
        ),
      ),
      stats: [`Target: ${target}`, `Comparisons: ${s.comparisons}`],
    }));
  const trace = binarySearchSteps(values, target);
  return trace.map((s, i) => ({
    action:
      s.type === "start"
        ? "Begin"
        : s.type === "probe"
          ? "Probe midpoint"
          : s.type === "found"
            ? "Report match"
            : s.type === "not-found"
              ? "Report missing signal"
              : s.low > trace[i - 1].low
                ? "Keep upper candidates"
                : "Keep lower candidates",
    message: s.message,
    tokens: s.values.map((v, j) =>
      token(
        String(j),
        String(v),
        j === s.mid ? `Mid · index ${j}` : `index ${j}`,
        j < s.low || j > s.high
          ? "muted"
          : j === s.mid
            ? s.type === "found"
              ? "success"
              : "active"
            : undefined,
      ),
    ),
    stats: [
      `Target: ${target}`,
      `Low: ${s.low} · High: ${s.high}`,
      `Probes: ${s.probes}`,
    ],
  }));
}
function mergeFrames(values: readonly number[]): Frame[] {
  const trace = mergeSortSteps(values).filter((s) => s.type !== "leaf");
  return trace.map((s, i) => {
    let action = "Begin";
    if (s.type === "split") action = "Split the run";
    if (s.type === "compare") action = "Compare the run heads";
    if (s.type === "take") {
      const item = s.output.at(-1)!;
      const previous = trace[i - 1];
      action = previous.left.some((v) => v.origin === item.origin)
        ? "Take left head"
        : "Take right head";
    }
    if (s.type === "merged") action = "Copy buffer back";
    if (s.type === "complete") action = "Finish merging";
    const tokens = (items: typeof s.items) =>
      items.map((v) =>
        token(String(v.origin), String(v.value), `original ${v.origin}`),
      );
    return {
      action,
      message: s.message,
      tokens: tokens(s.items),
      runs: [
        { label: "Left remaining", tokens: tokens(s.left) },
        { label: "Right remaining", tokens: tokens(s.right) },
        { label: "Output buffer", tokens: tokens(s.output) },
      ],
      stats: [
        `Comparisons: ${s.comparisons}`,
        `Placements: ${s.placements}`,
        `Depth: ${s.depth}`,
      ],
    };
  });
}
function hashFrames(
  keys: readonly number[],
  target: number,
  mode: HashMode,
): Frame[] {
  return hashTableSteps(keys, target, 5, mode)
    .filter((s) => s.type !== "inspect" || s.line === 2)
    .map((s) => ({
      action:
        s.type === "start"
          ? "Begin"
          : s.type === "hash"
            ? "Compute home bucket"
            : s.type === "inspect"
              ? "Compare stored key"
              : s.type === "collision"
                ? mode === "linear"
                  ? "Probe next bucket"
                  : "Extend home chain"
                : s.type === "insert"
                  ? "Store key"
                  : s.type === "found"
                    ? "Report match"
                    : s.type === "duplicate"
                      ? "Keep one copy"
                      : s.type === "full"
                        ? "Report full table"
                        : "Report missing signal",
      message: s.message,
      tokens: s.table.flatMap((bucket, i) =>
        bucket.length
          ? bucket.map((k) =>
              token(
                String(k),
                String(k),
                `bucket ${i}`,
                i === s.slot ? "active" : undefined,
              ),
            )
          : [
              token(
                `empty-${i}`,
                "—",
                `bucket ${i}`,
                i === s.slot ? "active" : undefined,
              ),
            ],
      ),
      stats: [
        `Method: ${mode === "linear" ? "probing" : "chaining"}`,
        `Key: ${s.key ?? "—"} · Home: ${s.home ?? "—"}`,
        `Stored: ${s.size}/5`,
        `Key comparisons: ${s.comparisons}`,
      ],
    }));
}
function queueFrames(
  seed: readonly string[],
  actions: readonly QueueAction[],
  ring: boolean,
): Frame[] {
  let state = createQueue(4);
  seed.forEach((value) => {
    state = queueStep(state, { type: "enqueue", value }).state;
  });
  const frame = (
    s: QueueState,
    action: string,
    message: string,
    active?: number,
  ): Frame => ({
    action,
    message,
    tokens: s.slots.map((v, i) =>
      token(
        `${i}-${v ?? "empty"}`,
        v ?? "—",
        `slot ${i}${i === s.head ? " · head" : ""}${i === s.tail ? " · tail" : ""}`,
        i === active ? "active" : v ? undefined : "muted",
      ),
    ),
    stats: [
      `Size: ${s.size}/4`,
      `Head: ${s.head} · Tail: ${s.tail}`,
      ring ? "Tail = next insertion slot" : "FIFO: oldest parcel first",
    ],
  });
  const frames = [
    frame(
      state,
      "Begin",
      ring
        ? "Physical slots are shown. Head serves next; Tail marks the next insertion slot."
        : "Parcels are stored in a bounded FIFO queue. Head marks the oldest parcel.",
    ),
  ];
  for (const action of actions) {
    const event = queueStep(state, action);
    state = event.state;
    frames.push(
      frame(
        state,
        action.type === "enqueue"
          ? `Enqueue ${action.value}`
          : action.type === "dequeue"
            ? "Dispatch front parcel"
            : "Peek at front",
        describeQueueEvent(event),
        event.index,
      ),
    );
  }
  return frames;
}
function chapter(
  title: string,
  intro: string,
  prompt: string,
  options: readonly string[],
  answer: number,
  hint: string,
  discovery: string,
  frames: readonly Frame[],
): Chapter {
  return { title, intro, prompt, options, answer, hint, discovery, frames };
}
export function createAdventure(kind: AdventureKind): Adventure {
  let name: string,
    tagline: string,
    ending: string,
    board: string,
    chapters: Chapter[];
  switch (kind) {
    case "insertion-sort":
      name = "Cargo Shuffle";
      tagline = "Bring order to the launch dock.";
      board = "Cargo rail · lightest first";
      ending =
        "The cargo rail is ready. Every held crate found its place in the sorted prefix.";
      chapters = [
        chapter(
          "Clear the first gap",
          "Pip’s launch crates arrived as [4, 2]. Lift the next crate, shift anything larger, and place the held crate.",
          "Which crate must shift right?",
          ["4", "2", "Neither"],
          0,
          "Compare the held key with the value immediately to its left.",
          "Insertion sort holds one key outside the array. Shifting opens a gap; inserting fills it.",
          insertionFrames([4, 2]),
        ),
        chapter(
          "A longer shuffle",
          "A new rail holds [2, 4, 1]. The light crate must move through the prefix.",
          "How many rightward shifts does key 1 need?",
          ["One", "Two", "Three"],
          1,
          "Both 4 and 2 are larger than 1.",
          "A key may need several shifts before reaching its place.",
          insertionFrames([2, 4, 1]),
        ),
        chapter(
          "Equal cargo, fair order",
          "The last rail holds [2, 2, 1]. Equal weights do not need to pass one another.",
          "Does the second 2 shift the first 2?",
          ["Yes", "No"],
          1,
          "This implementation shifts only values strictly larger than the key.",
          "Equal values keep their relative order. The usual insertion sort is stable.",
          insertionFrames([2, 2, 1]),
        ),
      ];
      break;
    case "queue":
      name = "Cloud Courier";
      tagline = "Keep the deliveries fair.";
      board = "Dispatch slots · FIFO";
      ending =
        "Deliveries are flowing. You served the oldest parcel, added at the back, and inspected without removing.";
      chapters = [
        chapter(
          "First at the gate",
          "Map and Torch arrived in that order. Help Pip dispatch the first delivery.",
          "Which parcel leaves first?",
          ["Torch", "Map"],
          1,
          "First in means first out.",
          "Dequeue returns the front parcel, not the newest arrival.",
          queueFrames(["Map", "Torch"], [{ type: "dequeue" }], false),
        ),
        chapter(
          "A new arrival",
          "Map and Torch are waiting. Beacon arrives now. Enqueue it, then dispatch the front parcel.",
          "Does Beacon leave before Map?",
          ["Yes", "No"],
          1,
          "Enqueue adds at the back.",
          "A new arrival does not jump the queue.",
          queueFrames(
            ["Map", "Torch"],
            [{ type: "enqueue", value: "Beacon" }, { type: "dequeue" }],
            false,
          ),
        ),
        chapter(
          "Look before dispatch",
          "Only Torch remains. Peek first, then dispatch it, then test one more dispatch.",
          "Does Peek remove Torch?",
          ["Yes", "No"],
          1,
          "Only Dequeue removes a parcel.",
          "Peek leaves size unchanged. Dequeue on an empty queue reports underflow without changing it.",
          queueFrames(
            ["Torch"],
            [{ type: "peek" }, { type: "dequeue" }, { type: "dequeue" }],
            false,
          ),
        ),
      ];
      break;
    case "circular-queue":
      name = "Orbital Dock";
      tagline = "Make every docking slot count.";
      board = "Orbital docking ring · four physical slots";
      ending =
        "The dock is working in a loop. Freed slots are reused, and size distinguishes a full ring from an empty one.";
      chapters = [
        chapter(
          "Fill the ring",
          "Four pods arrive at the dock. Enqueue them in arrival order and follow Tail around the ring.",
          "After four enqueues, what is Tail?",
          ["0", "4", "3"],
          0,
          "Tail advances modulo the capacity, which is four.",
          "Tail wraps to zero. Equal Head and Tail can represent a full ring when size is four.",
          queueFrames(
            [],
            ["Map", "Key", "Torch", "Coin"].map((value) => ({
              type: "enqueue",
              value,
            })),
            true,
          ),
        ),
        chapter(
          "Reuse the gap",
          "Four pods fill the ring. Dispatch two, then bring in Rope and Beacon.",
          "Where does Rope enter after two dispatches?",
          ["Slot 0", "Slot 2", "A new slot 4"],
          0,
          "Head moved, but Tail still marks the next insertion slot.",
          "Enqueue reuses the freed slots 0 and 1 while preserving FIFO order.",
          queueFrames(
            ["Map", "Key", "Torch", "Coin"],
            [
              { type: "dequeue" },
              { type: "dequeue" },
              { type: "enqueue", value: "Rope" },
              { type: "enqueue", value: "Beacon" },
            ],
            true,
          ),
        ),
        chapter(
          "No phantom space",
          "The ring is full again. Try to enqueue Beacon, dispatch one pod, then enqueue Beacon.",
          "What happens to the first enqueue?",
          ["It overwrites the oldest pod", "It is rejected"],
          1,
          "Size equals capacity. No free slot is available.",
          "A full ring rejects insertion. Dequeue frees exactly one slot for the next arrival.",
          queueFrames(
            ["Map", "Key", "Torch", "Coin"],
            [
              { type: "enqueue", value: "Beacon" },
              { type: "dequeue" },
              { type: "enqueue", value: "Beacon" },
            ],
            true,
          ),
        ),
      ];
      break;
    case "binary-search":
      name = "Signal Splitter";
      tagline = "Find the frequency. Halve the hunt.";
      board = "Sorted frequency scanner";
      ending =
        "You located a frequency, used a midpoint shortcut, and proved an absent signal is absent.";
      chapters = [
        chapter(
          "Cut the noise",
          "Pip needs frequency 7 in sorted [1, 3, 5, 7, 9]. Probe the midpoint, then keep the possible half.",
          "After probing 5, which side can contain 7?",
          ["Lower candidates", "Upper candidates"],
          1,
          "The frequencies are sorted and 7 is larger than 5.",
          "Sorted order lets you safely discard the midpoint and every smaller value.",
          searchFrames([1, 3, 5, 7, 9], 7, true),
        ),
        chapter(
          "A perfect first probe",
          "Scan [2, 4, 6] for frequency 4.",
          "How many midpoint probes find it?",
          ["One", "Two", "Three"],
          0,
          "The first midpoint is index 1.",
          "A midpoint match finishes immediately.",
          searchFrames([2, 4, 6], 4, true),
        ),
        chapter(
          "An absent signal",
          "Look for 5 in sorted [2, 4, 6]. Nearby is not the same as equal.",
          "Can frequency 4 count as a match for 5?",
          ["Yes", "No"],
          1,
          "Only equality is a match. Continue until the interval is empty.",
          "Low greater than High means there are no candidates left.",
          searchFrames([2, 4, 6], 5, true),
        ),
      ];
      break;
    case "linear-search":
      name = "Crate Detective";
      tagline = "Find the beacon in the jumble.";
      board = "Unsorted crate scanner";
      ending =
        "The crates gave up their secrets. You found the first match, checked every crate for absence, and handled an empty dock.";
      chapters = [
        chapter(
          "The first real match",
          "Search crate labels [9, 4, 7, 4] for 4. Check from left to right.",
          "Which index is returned?",
          ["1", "3"],
          0,
          "Stop at the first equal value.",
          "The later duplicate is never inspected.",
          searchFrames([9, 4, 7, 4], 4, false),
        ),
        chapter(
          "Leave no crate unchecked",
          "Search [5, 1, 8] for 3. These labels are not sorted.",
          "Can you stop because 5 is greater than 3?",
          ["Yes", "No"],
          1,
          "An unsorted list can hide a smaller value later.",
          "An absent target requires checking all three values.",
          searchFrames([5, 1, 8], 3, false),
        ),
        chapter(
          "The empty dock",
          "Pip reaches an empty dock and looks for label 6.",
          "How many value comparisons happen?",
          ["Zero", "One"],
          0,
          "There are no array values to inspect.",
          "An empty array reports absence with zero comparisons.",
          searchFrames([], 6, false),
        ),
      ];
      break;
    case "merge-sort":
      name = "Archive Weavers";
      tagline = "Split the records. Rebuild the story.";
      board = "Archive runs and output buffer";
      ending =
        "The archive is in order. Small sorted runs became a larger sorted run, with equal records kept in their original order.";
      chapters = [
        chapter(
          "Two scattered records",
          "The first archive strip is [4, 1]. Split it into single records and merge.",
          "Which value enters the output first?",
          ["4", "1"],
          1,
          "Compare the first remaining record in each sorted run.",
          "Single-record runs are sorted already; merging chooses the smaller head.",
          mergeFrames([4, 1]),
        ),
        chapter(
          "Weave a bigger strip",
          "Archive strip [3, 1, 2] needs several small merges.",
          "What is its final order?",
          ["1, 2, 3", "1, 3, 2"],
          0,
          "Only merge sorted runs; always take the smaller remaining head.",
          "Splitting alone does not sort. The merge combines sorted runs into a sorted result.",
          mergeFrames([3, 1, 2]),
        ),
        chapter(
          "Keep the twins in order",
          "Two records both have value 2. Their original indices distinguish them.",
          "On a tie, which occurrence is taken first?",
          ["Original index 0 (left)", "Original index 1 (right)"],
          0,
          "This merge implementation chooses the left occurrence on equality.",
          "Taking left on ties preserves stability: equal records retain their original order.",
          mergeFrames([2, 2]),
        ),
      ];
      break;
    case "hash-table":
      name = "Collision Workshop";
      tagline = "Give every key a place to land.";
      board = "Five-bucket key workshop";
      ending =
        "The workshop can find its keys. You followed collisions through probes and chains, then kept duplicates out.";
      chapters = [
        chapter(
          "One home, three keys",
          "Keys 4, 9, and 14 share home bucket 4 with five buckets. Use linear probing to store them, then look up 14.",
          "Where will 14 be stored?",
          ["Bucket 4", "Bucket 1", "Bucket 2"],
          1,
          "4 takes bucket 4. 9 wraps to 0. Continue one more slot for 14.",
          "Probing wraps and searches along the same route used for insertion.",
          hashFrames([4, 9, 14], 14, "linear"),
        ),
        chapter(
          "Share the home bucket",
          "Build the same set with chaining, then look up 14.",
          "Where does the chain for 14 live?",
          ["Bucket 1", "Bucket 4"],
          1,
          "Chaining stays in the home bucket instead of probing elsewhere.",
          "All three keys share bucket 4. The lookup compares keys within its chain.",
          hashFrames([4, 9, 14], 14, "chaining"),
        ),
        chapter(
          "One key, one record",
          "Insert [7, 7] into a set using probing. Then look up missing key 12, which also hashes to 2.",
          "How many distinct keys are stored?",
          ["One", "Two"],
          0,
          "A duplicate does not get a second record in this set.",
          "Duplicate detection keeps one copy. An empty bucket ends an unsuccessful probing lookup when there are no deletions.",
          hashFrames([7, 7], 12, "linear"),
        ),
      ];
      break;
  }
  return {
    kind,
    name,
    tagline,
    board,
    ending,
    chapters,
    actions: [
      ...new Set(
        chapters.flatMap((c) => c.frames.slice(1).map((f) => f.action)),
      ),
    ],
  };
}
export type AdventureState = {
  chapter: number;
  frame: number;
  prediction: number | null;
  message: string;
  mood: "curious" | "thinking" | "encourage" | "cheer";
  turn: number;
};
export const initialAdventure = (): AdventureState => ({
  chapter: 0,
  frame: 0,
  prediction: null,
  message: "Make a prediction, then choose actions to test it.",
  mood: "curious",
  turn: 0,
});
export type AdventureAction =
  | { type: "predict"; choice: number }
  | { type: "act"; action: string }
  | { type: "next" }
  | { type: "restart" }
  | { type: "back" };
export function advanceAdventure(
  adventure: Adventure,
  state: AdventureState,
  action: AdventureAction,
): AdventureState {
  if (action.type === "restart") return initialAdventure();
  const chapter = adventure.chapters[state.chapter];
  const complete = state.frame === chapter.frames.length - 1;
  if (action.type === "next")
    return complete && state.chapter < adventure.chapters.length - 1
      ? { ...initialAdventure(), chapter: state.chapter + 1 }
      : state;
  if (action.type === "back")
    return state.frame > 0
      ? {
          ...state,
          frame: state.frame - 1,
          mood: "thinking",
          message: "Rewound one engine step. Choose the next action again.",
          turn: state.turn + 1,
        }
      : state;
  if (action.type === "predict")
    return state.prediction === null &&
      Number.isInteger(action.choice) &&
      action.choice >= 0 &&
      action.choice < chapter.options.length
      ? {
          ...state,
          prediction: action.choice,
          message:
            "Prediction noted. Use the action buttons to test the algorithm’s rules.",
          mood: "thinking",
          turn: state.turn + 1,
        }
      : state;
  if (state.prediction === null || complete) return state;
  const next = chapter.frames[state.frame + 1];
  if (action.action !== next.action)
    return {
      ...state,
      message: `That does not match this mission’s next step. ${chapter.hint} Nothing changed; try another action.`,
      mood: "encourage",
      turn: state.turn + 1,
    };
  const done = state.frame + 1 === chapter.frames.length - 1;
  return {
    ...state,
    frame: state.frame + 1,
    message: done
      ? `${state.prediction === chapter.answer ? "Your prediction held up." : `The trace shows: ${chapter.options[chapter.answer]}.`} ${chapter.discovery}`
      : next.message,
    mood: done ? "cheer" : "thinking",
    turn: state.turn + 1,
  };
}
