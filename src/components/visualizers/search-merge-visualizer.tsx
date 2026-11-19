"use client";
import { useLayoutMotion } from "@/hooks/use-layout-motion";
import { useState, useMemo, type FormEvent } from "react";
import {
  binarySearchSteps,
  type SearchStep,
} from "@/lib/algorithms/binary-search";
import {
  mergeSortSteps,
  type MergeItem,
  type MergeStep,
} from "@/lib/algorithms/merge-sort";
import { parseSortInput } from "@/lib/algorithms/sort-input";
import { PlayerControls, useStepPlayer } from "./step-player";
type Props = { pseudocode: readonly string[] };
function Pseudocode({
  lines,
  active,
}: {
  lines: readonly string[];
  active: number;
}) {
  return (
    <details className="pseudocode-panel" open>
      <summary>Follow the pseudocode</summary>
      <ol>
        {lines.map((line, index) => (
          <li
            key={index}
            className={active === index ? "current-line" : ""}
            aria-current={active === index ? "step" : undefined}
          >
            <code>{line}</code>
          </li>
        ))}
      </ol>
    </details>
  );
}
function SearchPlayer({
  values,
  target,
  pseudocode,
}: Props & { values: readonly number[]; target: number }) {
  const steps = useMemo(
    () => binarySearchSteps(values, target),
    [values, target],
  );
  const controls = useStepPlayer(steps.length);
  const step: SearchStep = steps[controls.player.index];
  return (
    <div className="trace-player">
      <div className="trace-topline">
        <span className="eyebrow">{step.type}</span>
        <span>
          Step {controls.player.index + 1} of {steps.length}
        </span>
      </div>
      <div className="search-bounds">
        <span>Target: {step.target}</span>
        <span>Low: {step.low}</span>
        <span>High: {step.high}</span>
        <span>Mid: {step.mid ?? "—"}</span>
        <span>Probes: {step.probes}</span>
      </div>
      <div
        className="array-scroll"
        tabIndex={0}
        role="region"
        aria-label="Binary search array"
      >
        <div className="value-array">
          {step.values.map((value, index) => (
            <div
              key={
                index === step.mid
                  ? `${index}-${step.type}-${step.probes}`
                  : index
              }
              className={`value-cell ${index === step.mid ? "is-active" : ""} ${index < step.low || index > step.high ? "search-discarded" : ""}`}
            >
              <span className="cell-marker">
                {index === step.mid
                  ? step.type === "found"
                    ? "Found"
                    : "Midpoint"
                  : index < step.low || index > step.high
                    ? "Discarded"
                    : "Candidate"}
              </span>
              <strong>{value}</strong>
              <small>index {index}</small>
            </div>
          ))}
        </div>
        {!values.length && (
          <p className="empty-array">Empty array · no candidates</p>
        )}
      </div>
      <div role="status" aria-live="polite" className="trace-description">
        <p className="step-announcement" key={step.message}>
          {step.message}
        </p>
      </div>
      <PlayerControls {...controls} />
      <p className="helper-text">
        One midpoint probe compares one value with the target. This is an
        educational count, not the number of JavaScript operators executed.
      </p>
      <Pseudocode lines={pseudocode} active={step.line} />
    </div>
  );
}
function Run({ label, items }: { label: string; items: readonly MergeItem[] }) {
  const runMotion = useLayoutMotion<HTMLDivElement>(
    items.map((item) => item.origin).join(","),
  );
  return (
    <div
      className={`merge-run ${label === "Output buffer" ? "merge-output" : ""}`}
    >
      <h3>{label}</h3>
      <div ref={runMotion} className="merge-tokens">
        {items.map((item) => (
          <span key={item.origin} data-motion-id={item.origin}>
            <strong>{item.value}</strong>
            <small>original {item.origin}</small>
          </span>
        ))}
        {!items.length && <span className="helper-text">Empty</span>}
      </div>
    </div>
  );
}
function MergePlayer({
  values,
  pseudocode,
}: Props & { values: readonly number[] }) {
  const steps = useMemo(() => mergeSortSteps(values), [values]);
  const controls = useStepPlayer(steps.length);
  const step: MergeStep = steps[controls.player.index];
  return (
    <div className="trace-player">
      <div className="trace-topline">
        <span className="eyebrow">
          {step.type} · depth {step.depth}
        </span>
        <span>
          Step {controls.player.index + 1} of {steps.length}
        </span>
      </div>
      <p className="helper-text">
        Active range [{step.low}, {step.high}).{" "}
        {["split", "compare", "take", "merged"].includes(step.type) && (
          <>Split point {step.mid}. </>
        )}
        The high endpoint is excluded. The full array updates after a merge
        completes.
      </p>
      <Run label="Full array" items={step.items} />
      {step.type !== "start" &&
        step.type !== "complete" &&
        step.type !== "leaf" && (
          <>
            <div className="merge-halves">
              <Run
                label={
                  step.type === "split"
                    ? "Left half (not yet sorted)"
                    : "Left run · remaining"
                }
                items={
                  step.type === "split"
                    ? step.items.slice(step.low, step.mid)
                    : step.left
                }
              />
              <Run
                label={
                  step.type === "split"
                    ? "Right half (not yet sorted)"
                    : "Right run · remaining"
                }
                items={
                  step.type === "split"
                    ? step.items.slice(step.mid, step.high)
                    : step.right
                }
              />
            </div>
            <Run label="Output buffer" items={step.output} />
          </>
        )}
      <div role="status" aria-live="polite" className="trace-description">
        <p className="step-announcement" key={step.message}>
          {step.message}
        </p>
      </div>
      <div className="search-bounds">
        <span>Head-to-head comparisons: {step.comparisons}</span>
        <span>Buffer placements: {step.placements}</span>
      </div>
      <PlayerControls {...controls} />
      <p className="helper-text">
        “Original” labels identify equal values so you can check stability.
        Placements count writes to the output buffer, including leftovers;
        copies back to the full array are not counted.
      </p>
      <Pseudocode lines={pseudocode} active={step.line} />
    </div>
  );
}
function InputWorkbench({
  mode,
  pseudocode,
}: Props & { mode: "search" | "merge" }) {
  const [text, setText] = useState(
    mode === "search" ? "1, 3, 5, 7, 9" : "4, 1, 3, 2",
  );
  const [targetText, setTargetText] = useState("7");
  const [applied, setApplied] = useState({
    values: mode === "search" ? [1, 3, 5, 7, 9] : [4, 1, 3, 2],
    target: 7,
    revision: 0,
  });
  const [error, setError] = useState("");
  function submit(event: FormEvent) {
    event.preventDefault();
    const parsed = parseSortInput(text);
    if (!parsed.ok) {
      setError(parsed.message);
      return;
    }
    let target = 7;
    if (mode === "search") {
      if (
        !/^[+-]?\d+$/.test(targetText.trim()) ||
        !Number.isSafeInteger(Number(targetText))
      ) {
        setError("Target must be a safe whole number.");
        return;
      }
      target = Number(targetText);
      try {
        binarySearchSteps(parsed.values, target);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Invalid search input");
        return;
      }
    }
    setApplied((previous) => ({
      values: parsed.values,
      target,
      revision: previous.revision + 1,
    }));
    setError("");
  }
  return (
    <div className="visualizer">
      <form className="sort-input-form" onSubmit={submit}>
        <label htmlFor="lesson-numbers">Your numbers</label>
        <div className="input-row">
          <input
            id="lesson-numbers"
            value={text}
            onChange={(event) => setText(event.target.value)}
            maxLength={800}
            aria-describedby={`numbers-help${error ? " workbench-error" : ""}`}
            aria-invalid={!!error}
          />
          {mode === "search" && (
            <>
              <label htmlFor="search-target" className="target-label">
                Target
              </label>
              <input
                id="search-target"
                className="target-input"
                placeholder="Target"
                aria-label="Target"
                value={targetText}
                onChange={(event) => setTargetText(event.target.value)}
                maxLength={20}
              />
            </>
          )}
          <button type="submit">Apply input</button>
        </div>
        <p className="helper-text" id="numbers-help">
          Up to 32 comma-separated safe integers; blank means an empty array.{" "}
          {mode === "search"
            ? "Ascending order required. The target is entered in the second field. Inputs are never silently sorted."
            : "Duplicates and negative values are welcome."}
        </p>
        {error && (
          <p className="input-error" role="alert" id="workbench-error">
            {error}
          </p>
        )}
      </form>
      {mode === "search" ? (
        <SearchPlayer
          key={applied.revision}
          values={applied.values}
          target={applied.target}
          pseudocode={pseudocode}
        />
      ) : (
        <MergePlayer
          key={applied.revision}
          values={applied.values}
          pseudocode={pseudocode}
        />
      )}
    </div>
  );
}
export function BinarySearchVisualizer(props: Props) {
  return <InputWorkbench {...props} mode="search" />;
}
export function MergeSortVisualizer(props: Props) {
  return <InputWorkbench {...props} mode="merge" />;
}
