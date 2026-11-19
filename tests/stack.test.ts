import { describe, expect, it } from "vitest";
import { STACK_CAPACITY, stackStep } from "../src/lib/algorithms/stack";

describe("bounded stack", () => {
  it("returns the latest card first, without mutating earlier snapshots", () => {
    const original = Object.freeze(["Map"]);
    const pushed = stackStep(original, { type: "push", value: "Torch" });
    expect(pushed.items).toEqual(["Map", "Torch"]);
    const peeked = stackStep(pushed.items, { type: "peek" });
    expect(peeked.value).toBe("Torch");
    expect(peeked.items).toBe(pushed.items);
    expect(stackStep(pushed.items, { type: "pop" })).toEqual({
      items: ["Map"],
      status: "success",
      value: "Torch",
    });
    expect(original).toEqual(["Map"]);
    expect(pushed.items).toEqual(["Map", "Torch"]);
  });

  it.each(["pop", "peek"] as const)("rejects %s on an empty stack", (type) => {
    expect(stackStep([], { type })).toEqual({ items: [], status: "empty" });
  });

  it("rejects overflow and accepts another push after a pop", () => {
    const full = Object.freeze(
      Array.from({ length: STACK_CAPACITY }, (_, i) => String(i)),
    );
    expect(stackStep(full, { type: "push", value: "extra" })).toEqual({
      items: full,
      status: "full",
    });
    const popped = stackStep(full, { type: "pop" });
    expect(popped.value).toBe(String(STACK_CAPACITY - 1));
    expect(
      stackStep(popped.items, { type: "push", value: "extra" }).items,
    ).toEqual([...full.slice(0, -1), "extra"]);
  });
});
