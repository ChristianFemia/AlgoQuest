export type PlayerState = {
  index: number;
  count: number;
  playing: boolean;
  delay: number;
};
export type PlayerAction =
  | { type: "play" | "pause" | "next" | "previous" | "reset" | "tick" }
  | { type: "speed"; delay: number };
export function initialPlayer(count: number): PlayerState {
  if (!Number.isInteger(count) || count < 1)
    throw new RangeError("A player needs at least one step.");
  return { index: 0, count, playing: false, delay: 1100 };
}
export function playerReducer(
  state: PlayerState,
  action: PlayerAction,
): PlayerState {
  const last = state.count - 1;
  switch (action.type) {
    case "play":
      return {
        ...state,
        index: state.index === last ? 0 : state.index,
        playing: state.count > 1,
      };
    case "pause":
      return { ...state, playing: false };
    case "reset":
      return { ...state, index: 0, playing: false };
    case "previous":
      return { ...state, index: Math.max(0, state.index - 1), playing: false };
    case "next":
      return {
        ...state,
        index: Math.min(last, state.index + 1),
        playing: false,
      };
    case "tick": {
      if (!state.playing) return state;
      const index = Math.min(last, state.index + 1);
      return { ...state, index, playing: index < last };
    }
    case "speed":
      return [2200, 1100, 550].includes(action.delay)
        ? { ...state, delay: action.delay }
        : state;
  }
}
