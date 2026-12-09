import { stackStep, type StackAction, type StackEvent } from "./stack";
export const stackMissions = [
  {
    title: "Pack the light",
    chapter: "At base camp",
    intro:
      "The relay is quiet. Pip needs a light for the trail. There’s a Map in the gear tube already. Push a Torch on top.",
    prompt: "After pushing Torch, which item will be on top?",
    options: ["Map", "Torch"],
    answer: 1,
    initial: ["Map"],
    goal: "Push Torch",
    discovery:
      "Push adds to the top. Torch went in last, so it is the first item you can take out.",
  },
  {
    title: "Find the buried torch",
    chapter: "On the trail",
    intro:
      "Rope was packed after Torch. The tube opens only at the top. Remove the Rope, then check what is underneath.",
    prompt: "What will the first Pop return?",
    options: ["Torch", "Map", "Rope"],
    answer: 2,
    initial: ["Map", "Torch", "Rope"],
    goal: "Pop Rope, then Peek at Torch",
    discovery:
      "Pop removes the top item. Peek reads the new top without taking it out. That is last in, first out: LIFO.",
  },
  {
    title: "Make room for the signal",
    chapter: "At the relay",
    intro:
      "You found a Beacon, but all six slots are full. Make room, then pack it. Only the top of this stack is accessible.",
    prompt: "Which action will free a slot?",
    options: ["Peek", "Pop", "Push Beacon"],
    answer: 1,
    initial: ["Map", "Key", "Torch", "Rope", "Compass", "Coin"],
    goal: "Pop Coin, then Push Beacon",
    discovery:
      "A bounded stack rejects a push when full. Pop frees one slot; Peek does not. The rejected action leaves the stack unchanged.",
  },
] as const;
export type MissionState = {
  stage: number;
  items: readonly string[];
  predicted: boolean;
  done: boolean;
  removed: boolean;
  message: string;
  reaction: "curious" | "thinking" | "cheer" | "encourage";
  last: StackEvent | null;
  turn: number;
};
export function startMission(stage = 0): MissionState {
  const mission = stackMissions[stage];
  if (!mission) throw new RangeError("Unknown mission stage.");
  return {
    stage,
    items: [...mission.initial],
    predicted: false,
    done: false,
    removed: false,
    message: "Make a prediction. Then test it on the gear tube.",
    reaction: "curious",
    last: null,
    turn: 0,
  };
}
export type MissionAction =
  | { type: "predict"; choice: number }
  | { type: "operate"; action: StackAction }
  | { type: "next" }
  | { type: "restart" };
export function missionReducer(
  state: MissionState,
  action: MissionAction,
): MissionState {
  if (action.type === "restart") return startMission();
  if (action.type === "next")
    return state.done && state.stage < stackMissions.length - 1
      ? startMission(state.stage + 1)
      : state;
  if (state.done) return state;
  if (action.type === "predict") {
    const correct = action.choice === stackMissions[state.stage].answer;
    return {
      ...state,
      predicted: true,
      message: correct
        ? "That’s my prediction too. Let’s test it."
        : "Interesting prediction. Let’s test the top-only rule and see.",
      reaction: correct ? "thinking" : "encourage",
      turn: state.turn + 1,
    };
  }
  if (!state.predicted) return state;
  const event = stackStep(state.items, action.action);
  const removed =
    state.removed ||
    (event.status === "success" &&
      action.action.type === "pop" &&
      event.value === (state.stage === 1 ? "Rope" : "Coin"));
  const done =
    event.status === "success" &&
    (state.stage === 0
      ? action.action.type === "push" && event.value === "Torch"
      : state.stage === 1
        ? removed && action.action.type === "peek" && event.value === "Torch"
        : removed && action.action.type === "push" && event.value === "Beacon");
  const message = done
    ? stackMissions[state.stage].discovery
    : event.status === "full"
      ? "No room yet. That’s overflow. Pop the top item, then try again."
      : event.status === "empty"
        ? "There is no top item. That’s underflow. Nothing changed."
        : action.action.type === "peek"
          ? `Peek reads ${event.value}. The stack still holds ${event.items.length} items.`
          : action.action.type === "pop"
            ? `Pop returned ${event.value}. The item underneath is now on top.`
            : `Push placed ${event.value} on top.`;
  return {
    ...state,
    items: event.items,
    predicted: true,
    done,
    removed,
    last: event,
    message,
    reaction: done
      ? "cheer"
      : event.status === "success"
        ? "thinking"
        : "encourage",
    turn: state.turn + 1,
  };
}
