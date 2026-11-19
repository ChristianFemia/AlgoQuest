"use client";

import { useLayoutMotion } from "@/hooks/use-layout-motion";
import { useReducer, type FormEvent } from "react";
import {
  STACK_CAPACITY,
  stackStep,
  type StackAction,
} from "@/lib/algorithms/stack";

const initial = {
  items: [] as readonly string[],
  message: "The stack is empty. Push a card to begin.",
};
type State = typeof initial;
function reducer(state: State, action: StackAction | { type: "reset" }) {
  if (action.type === "reset") return initial;
  const event = stackStep(state.items, action);
  const message =
    event.status === "full"
      ? "Stack full (overflow). Pop a card before pushing another."
      : event.status === "empty"
        ? `Cannot ${action.type}: the stack is empty (underflow).`
        : action.type === "push"
          ? `Pushed “${event.value}” onto the top.`
          : action.type === "pop"
            ? `Popped “${event.value}” from the top.`
            : `Peek found “${event.value}” on top. Nothing was removed.`;
  return { items: event.items, message };
}

export function StackVisualizer() {
  const [state, dispatch] = useReducer(reducer, initial);
  const stackMotion = useLayoutMotion<HTMLOListElement>(state.items.join("|"));
  function push(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const value = String(new FormData(form).get("card") ?? "").trim();
    if (!value) {
      const input = form.elements.namedItem("card") as HTMLInputElement;
      input.setCustomValidity("Enter a label for the card.");
      input.reportValidity();
      return;
    }
    dispatch({ type: "push", value });
    if (state.items.length < STACK_CAPACITY) form.reset();
  }
  return (
    <div className="visualizer">
      <div className="trace-topline">
        <span className="eyebrow">Card stack</span>
        <span>
          {state.items.length} / {STACK_CAPACITY} cards
        </span>
      </div>
      <ol
        ref={stackMotion}
        className="stack-cards"
        aria-label="Cards from top to bottom"
      >
        {[...state.items].reverse().map((item, depth) => (
          <li
            key={state.items.length - 1 - depth}
            data-motion-id={state.items.length - 1 - depth}
          >
            <span>{depth === 0 ? "Top" : `Depth ${depth}`}</span>
            <strong>{item}</strong>
          </li>
        ))}
      </ol>
      {!state.items.length && (
        <p className="empty-array">No cards on the stack</p>
      )}
      <form className="sort-input-form" onSubmit={push}>
        <label htmlFor="stack-card">Card label</label>
        <div className="input-row">
          <input
            id="stack-card"
            name="card"
            required
            maxLength={24}
            onInput={(event) => event.currentTarget.setCustomValidity("")}
          />
          <button type="submit">Push</button>
        </div>
      </form>
      <div className="player-controls">
        <div className="transport">
          <button type="button" onClick={() => dispatch({ type: "pop" })}>
            Pop
          </button>
          <button type="button" onClick={() => dispatch({ type: "peek" })}>
            Peek
          </button>
          <button type="button" onClick={() => dispatch({ type: "reset" })}>
            Reset stack
          </button>
        </div>
      </div>
      <p className="helper-text" role="status">
        {state.message}
      </p>
    </div>
  );
}
