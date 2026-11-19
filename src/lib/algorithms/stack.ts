export const STACK_CAPACITY = 6;
export type StackAction =
  { type: "push"; value: string } | { type: "pop" | "peek" };
export type StackEvent = {
  items: readonly string[];
  status: "success" | "empty" | "full";
  value?: string;
};

/** Items are stored bottom to top. Rejected operations preserve the previous state. */
export function stackStep(
  items: readonly string[],
  action: StackAction,
): StackEvent {
  if (action.type === "push") {
    return items.length >= STACK_CAPACITY
      ? { items, status: "full" }
      : {
          items: [...items, action.value],
          status: "success",
          value: action.value,
        };
  }
  if (!items.length) return { items, status: "empty" };
  return {
    items: action.type === "pop" ? items.slice(0, -1) : items,
    status: "success",
    value: items[items.length - 1],
  };
}
