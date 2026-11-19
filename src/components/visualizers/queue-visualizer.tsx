"use client";
import { useLayoutMotion } from "@/hooks/use-layout-motion";
import { useReducer, type FormEvent } from "react";
import {
  createQueue,
  queueStep,
  queueOrder,
  describeQueueEvent,
  wraparoundExample,
  type QueueAction,
  type QueueState,
} from "@/lib/algorithms/queue";
type Frame = { state: QueueState; message: string };
type Player = { frames: readonly Frame[]; index: number };
type Action =
  | QueueAction
  | { type: "reset"; capacity: number }
  | { type: "previous" }
  | { type: "next" }
  | { type: "example" };
function initial(capacity = 4): Player {
  return {
    frames: [
      {
        state: createQueue(capacity),
        message: "Empty queue. Enqueue a job to begin.",
      },
    ],
    index: 0,
  };
}
function reduce(player: Player, action: Action): Player {
  if (action.type === "reset") return initial(action.capacity);
  if (action.type === "previous" || action.type === "next")
    return {
      ...player,
      index: Math.max(
        0,
        Math.min(
          player.frames.length - 1,
          player.index + (action.type === "next" ? 1 : -1),
        ),
      ),
    };
  if (action.type === "example") {
    const frames = [
      ...initial().frames,
      ...wraparoundExample().map((event) => ({
        state: event.state,
        message: describeQueueEvent(event),
      })),
    ];
    return { frames, index: frames.length - 1 };
  }
  const event = queueStep(player.frames[player.index].state, action);
  const frames = [
    ...player.frames.slice(0, player.index + 1),
    { state: event.state, message: describeQueueEvent(event) },
  ].slice(-50);
  return { frames, index: frames.length - 1 };
}
export function QueueVisualizer({
  circular = false,
}: {
  circular?: boolean;
  pseudocode?: readonly string[];
}) {
  const [player, dispatch] = useReducer(reduce, undefined, () => initial());
  const { state, message } = player.frames[player.index];
  const queueMotion = useLayoutMotion<HTMLOListElement>(
    `${state.head}:${state.tail}:${state.size}:${state.slots.join("|")}`,
  );
  function enqueue(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const input = form.elements.namedItem("job") as HTMLInputElement;
    if (!input.value.trim()) {
      input.setCustomValidity("Enter a job label.");
      input.reportValidity();
      return;
    }
    dispatch({ type: "enqueue", value: input.value });
    if (state.size < state.slots.length) form.reset();
  }
  return (
    <div className="visualizer queue-simulator">
      <div className="trace-topline">
        <span className="eyebrow">
          {circular ? "Circular storage" : "Waiting line"}
        </span>
        <span>
          {state.size} / {state.slots.length} jobs ·{" "}
          {state.size === 0
            ? "Empty"
            : state.size === state.slots.length
              ? "Full"
              : "Space available"}
        </span>
      </div>
      <div className="queue-order">
        <h3>FIFO order · front → back</h3>
        <ol ref={queueMotion} className="queue-jobs">
          {queueOrder(state).map((job, index) => (
            <li
              key={(state.head + index) % state.slots.length}
              data-motion-id={(state.head + index) % state.slots.length}
            >
              <small>
                {index === 0
                  ? "Front / next served"
                  : index === state.size - 1
                    ? "Back / newest"
                    : `Waiting ${index + 1}`}
              </small>
              <strong>{job}</strong>
            </li>
          ))}
        </ol>
        {!state.size && <p className="empty-array">No waiting jobs</p>}
      </div>
      {circular && (
        <>
          <div className="queue-index-summary">
            <span>
              Head: <strong>{state.head}</strong>{" "}
              {state.size ? "(next removal)" : "(empty)"}
            </span>
            <span>
              Tail: <strong>{state.tail}</strong> (next insertion)
            </span>
            <span>
              Size: <strong>{state.size}</strong>
            </span>
          </div>
          <p className="helper-text">
            Zero-based slots. Tail is the next insertion position, not the last
            occupied slot. When full, it cannot be written until a job is
            removed.
          </p>
          <div
            className="array-scroll"
            tabIndex={0}
            role="region"
            aria-label="Circular queue storage slots"
          >
            <ol className="queue-slots">
              {state.slots.map((job, index) => (
                <li
                  key={index}
                  className={index === state.head ? "slot-head" : ""}
                >
                  <span>Slot {index}</span>
                  <strong>{job ?? "Empty"}</strong>
                  <small>
                    {[
                      index === state.head ? "Head" : "",
                      index === state.tail ? "Tail (next)" : "",
                    ]
                      .filter(Boolean)
                      .join(" · ") || "—"}
                  </small>
                </li>
              ))}
            </ol>
          </div>
          <p className="helper-text">
            Move an index with (index + 1) % capacity. Slots stay in place; only
            the head and tail advance.
          </p>
        </>
      )}
      <form className="sort-input-form" onSubmit={enqueue}>
        <label htmlFor="queue-job">Job label</label>
        <div className="input-row">
          <input
            id="queue-job"
            name="job"
            required
            maxLength={24}
            onInput={(event) => event.currentTarget.setCustomValidity("")}
          />
          <button type="submit">Enqueue</button>
        </div>
      </form>
      <div className="player-controls">
        <div className="transport">
          <button type="button" onClick={() => dispatch({ type: "dequeue" })}>
            Dequeue
          </button>
          <button type="button" onClick={() => dispatch({ type: "peek" })}>
            Peek
          </button>
          <button
            type="button"
            onClick={() =>
              dispatch({ type: "reset", capacity: state.slots.length })
            }
          >
            Reset queue
          </button>
        </div>
        <label>
          Capacity{" "}
          <select
            aria-label="Queue capacity"
            value={state.slots.length}
            onChange={(event) =>
              dispatch({ type: "reset", capacity: Number(event.target.value) })
            }
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
      </div>
      <p className="helper-text">
        Changing capacity resets the queue. A full or empty operation reports an
        error and keeps the state intact.
      </p>
      <p
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="queue-feedback"
      >
        {message}
      </p>
      {circular && (
        <button type="button" onClick={() => dispatch({ type: "example" })}>
          Load wraparound example
        </button>
      )}
      <div className="queue-history">
        <span>
          History {player.index + 1} / {player.frames.length}
        </span>
        <button
          type="button"
          disabled={player.index === 0}
          onClick={() => dispatch({ type: "previous" })}
        >
          Previous state
        </button>
        <button
          type="button"
          disabled={player.index === player.frames.length - 1}
          onClick={() => dispatch({ type: "next" })}
        >
          Next state
        </button>
      </div>
      <p className="helper-text">
        Keeps up to 50 states. Acting after going back creates a new history
        branch. Nothing is saved after reload.
      </p>
    </div>
  );
}
export function CircularQueueVisualizer() {
  return <QueueVisualizer circular />;
}
