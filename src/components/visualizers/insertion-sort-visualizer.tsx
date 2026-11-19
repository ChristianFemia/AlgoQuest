"use client";
import { useMemo, useState, type FormEvent } from "react";
import {
  insertionSortSteps,
  type InsertionSortStep,
} from "@/lib/algorithms/insertion-sort";
import { insertionView } from "@/lib/algorithms/insertion-view";
import { parseSortInput } from "@/lib/algorithms/sort-input";
import { PlayerControls, useStepPlayer } from "./step-player";
const presets = [
  { label: "Mixed", values: [4, 2, 7, 3, 1] },
  { label: "Already sorted", values: [1, 2, 3, 4, 5] },
  { label: "Reverse order", values: [5, 4, 3, 2, 1] },
  { label: "Duplicates & negatives", values: [3, -2, 3, 0] },
];
export function ArraySnapshot({ step }: { step: InsertionSortStep }) {
  const view = insertionView(step);
  return (
    <>
      <div
        className="array-scroll"
        tabIndex={0}
        role="region"
        aria-label="Array snapshot; scroll horizontally for long inputs"
      >
        <div className="value-array">
          {step.values.map((value, index) => {
            const gap = index === view.gap,
              active = index === view.active;
            const sorted = index < step.sortedPrefix && !gap;
            return (
              <div
                key={
                  active
                    ? `${index}-${step.type}-${step.comparisons}-${step.shifts}`
                    : index
                }
                className={`value-cell ${gap ? "is-gap" : ""} ${active ? "is-active" : ""} ${sorted ? "is-sorted" : ""}`}
                aria-label={`Index ${index}: ${gap ? "gap" : value}${active ? ", active" : ""}${sorted ? ", in sorted prefix" : ""}`}
              >
                <span className="cell-marker">
                  {gap
                    ? "Gap"
                    : active
                      ? step.type === "compare"
                        ? "Compare"
                        : step.type === "insert"
                          ? "Inserted"
                          : "Shifted"
                      : sorted
                        ? "Prefix"
                        : "Waiting"}
                </span>
                <strong>{gap ? "·" : value}</strong>
                <small>index {index}</small>
              </div>
            );
          })}
        </div>
        {!step.values.length && (
          <p className="empty-array">Empty array · nothing to sort</p>
        )}
      </div>
      <div className="key-tray">
        <span>Held key</span>
        <strong>{view.gap !== null ? view.key : "—"}</strong>
        <span>
          {view.gap !== null
            ? "Safe here while the gap moves."
            : "No key held outside the array."}
        </span>
      </div>
    </>
  );
}
function TracePlayer({
  values,
  pseudocode,
}: {
  values: readonly number[];
  pseudocode: readonly string[];
}) {
  const steps = useMemo(() => insertionSortSteps(values), [values]);
  const controls = useStepPlayer(steps.length);
  const step = steps[controls.player.index];
  const view = insertionView(step);
  return (
    <div className="trace-player">
      <div className="trace-topline">
        <span className="eyebrow">
          {step.type === "complete" ? "Trace complete" : "Inside the algorithm"}
        </span>
        <span>
          Step {controls.player.index + 1} of {steps.length}
        </span>
      </div>
      <ArraySnapshot step={step} />
      <div
        className="trace-description"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        <strong>{step.type.replace("-", " ")}</strong>
        <p className="step-announcement" key={view.description}>
          {view.description}
        </p>
      </div>
      <div className="trace-metrics">
        <div>
          <strong>{step.comparisons}</strong>
          <span>Value comparisons</span>
        </div>
        <div>
          <strong>{step.shifts}</strong>
          <span>Rightward shifts</span>
        </div>
        <div>
          <strong>{step.sortedPrefix}</strong>
          <span>
            {["select", "compare", "shift"].includes(step.type)
              ? "Prefix before this pass"
              : "Sorted prefix length"}
          </span>
        </div>
      </div>
      <PlayerControls {...controls} />
      <p className="helper-text">
        Previous and Next pause playback. Reset keeps your input. Play starts
        only when you choose it.
      </p>
      <details className="pseudocode-panel" open>
        <summary>Follow the pseudocode</summary>
        <ol>
          {pseudocode.map((line, index) => (
            <li
              key={line}
              className={view.line === index ? "current-line" : ""}
              aria-current={view.line === index ? "step" : undefined}
            >
              <code>{line}</code>
              {view.line === index && (
                <span className="sr-only"> — current action</span>
              )}
            </li>
          ))}
        </ol>
      </details>
      <details className="storage-panel">
        <summary>Look at the raw array storage</summary>
        <p className="raw-values">[{step.values.join(", ")}]</p>
        <p>
          A shift copies a value right; it does not erase its old slot. The gap
          marks the slot we can overwrite. The held key preserves the value that
          belongs there.
        </p>
      </details>
    </div>
  );
}
export function InsertionSortVisualizer({
  pseudocode,
}: {
  pseudocode: readonly string[];
}) {
  const [values, setValues] = useState<readonly number[]>(presets[0].values);
  const [text, setText] = useState(presets[0].values.join(", "));
  const [error, setError] = useState("");
  const [revision, setRevision] = useState(0);
  function apply(next: readonly number[]) {
    setValues(next);
    setText(next.join(", "));
    setError("");
    setRevision((value) => value + 1);
  }
  function submit(event: FormEvent) {
    event.preventDefault();
    const result = parseSortInput(text);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    apply(result.values);
  }
  return (
    <div className="visualizer">
      <form onSubmit={submit} className="sort-input-form">
        <label htmlFor="sort-input">Your numbers</label>
        <div className="input-row">
          <input
            id="sort-input"
            value={text}
            onChange={(event) => {
              setText(event.target.value);
              if (error) setError("");
            }}
            maxLength={800}
            aria-describedby={`sort-help${error ? " sort-error" : ""}`}
            aria-invalid={!!error}
            autoComplete="off"
            spellCheck={false}
          />
          <button type="submit">Use these numbers</button>
        </div>
        <p id="sort-help" className="helper-text">
          Up to 32 safe integers, separated by commas. Negative numbers and
          duplicates work too. Leave blank to try an empty array.
        </p>
        {error && (
          <p id="sort-error" role="alert" className="input-error">
            {error}
          </p>
        )}
      </form>
      <div className="presets" aria-label="Example inputs">
        <span>Or try:</span>
        {presets.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => apply(preset.values)}
          >
            {preset.label}
          </button>
        ))}
      </div>
      <TracePlayer key={revision} values={values} pseudocode={pseudocode} />
    </div>
  );
}
