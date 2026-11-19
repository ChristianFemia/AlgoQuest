export const MAX_QUEUE_CAPACITY = 8;
export type QueueState = {
  readonly slots: readonly (string | null)[];
  readonly head: number;
  readonly tail: number;
  readonly size: number;
};
export type QueueAction =
  { type: "enqueue"; value: string } | { type: "dequeue" | "peek" };
export type QueueEvent = {
  readonly state: QueueState;
  readonly type: QueueAction["type"];
  readonly status: "success" | "empty" | "full";
  readonly value?: string;
  readonly index?: number;
  readonly wrapped: boolean;
};
function freeze(state: QueueState): QueueState {
  return Object.freeze({ ...state, slots: Object.freeze([...state.slots]) });
}
export function createQueue(capacity = 4): QueueState {
  if (
    !Number.isInteger(capacity) ||
    capacity < 1 ||
    capacity > MAX_QUEUE_CAPACITY
  )
    throw new RangeError(`Capacity must be 1–${MAX_QUEUE_CAPACITY}.`);
  return freeze({
    slots: Array(capacity).fill(null),
    head: 0,
    tail: 0,
    size: 0,
  });
}
/** A pure teaching transition: index/slot work is O(1); immutable snapshots cost O(capacity). */
export function queueStep(state: QueueState, action: QueueAction): QueueEvent {
  if (
    action.type === "enqueue" &&
    (!action.value.trim() || action.value.length > 24)
  )
    throw new RangeError("Use a nonempty label of at most 24 characters.");
  const base = { type: action.type, wrapped: false };
  if (action.type === "enqueue") {
    if (state.size === state.slots.length)
      return Object.freeze({ ...base, state, status: "full" });
    const slots = [...state.slots];
    slots[state.tail] = action.value.trim();
    const tail = (state.tail + 1) % slots.length;
    return Object.freeze({
      ...base,
      status: "success",
      value: slots[state.tail]!,
      index: state.tail,
      wrapped: tail === 0,
      state: freeze({ ...state, slots, tail, size: state.size + 1 }),
    });
  }
  if (!state.size) return Object.freeze({ ...base, state, status: "empty" });
  const value = state.slots[state.head]!;
  if (action.type === "peek")
    return Object.freeze({
      ...base,
      state,
      status: "success",
      value,
      index: state.head,
    });
  const slots = [...state.slots];
  slots[state.head] = null;
  const head = (state.head + 1) % slots.length;
  return Object.freeze({
    ...base,
    status: "success",
    value,
    index: state.head,
    wrapped: head === 0,
    state: freeze({ ...state, slots, head, size: state.size - 1 }),
  });
}
export function queueOrder(state: QueueState): readonly string[] {
  return Array.from(
    { length: state.size },
    (_, offset) => state.slots[(state.head + offset) % state.slots.length]!,
  );
}
export function describeQueueEvent(event: QueueEvent) {
  if (event.status === "full")
    return "Overflow: the queue is full. Serve a job before adding another. No state changed.";
  if (event.status === "empty")
    return `Underflow: cannot ${event.type} an empty queue. No state changed.`;
  const extra = event.wrapped ? " The index wrapped back to slot 0." : "";
  if (event.type === "enqueue")
    return `Enqueued “${event.value}” in slot ${event.index}, at the back.${extra}`;
  if (event.type === "dequeue")
    return `Dequeued “${event.value}” from slot ${event.index}, at the front.${extra}`;
  return `Peek reads “${event.value}” at the front without removing it.`;
}
export function wraparoundExample() {
  let state = createQueue(4);
  const events: QueueEvent[] = [];
  const actions: QueueAction[] = [
    ...["Map", "Key", "Torch", "Coin"].map((value) => ({
      type: "enqueue" as const,
      value,
    })),
    { type: "dequeue" },
    { type: "dequeue" },
    { type: "enqueue", value: "Rope" },
    { type: "enqueue", value: "Book" },
  ];
  for (const action of actions) {
    const event = queueStep(state, action);
    events.push(event);
    state = event.state;
  }
  return events;
}
