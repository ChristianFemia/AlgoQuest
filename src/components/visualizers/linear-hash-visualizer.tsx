"use client";
import { useLayoutMotion } from "@/hooks/use-layout-motion";
import { useMemo, useState, type FormEvent } from "react";
import { linearSearchSteps } from "@/lib/algorithms/linear-search";
import { hashTableSteps, type HashMode } from "@/lib/algorithms/hash-table";
import { parseSortInput } from "@/lib/algorithms/sort-input";
import { PlayerControls, useStepPlayer } from "./step-player";
type Props = { pseudocode: readonly string[] };
function Code({ lines, active }: { lines: readonly string[]; active: number }) {
  return (
    <details className="pseudocode-panel" open>
      <summary>Follow the pseudocode</summary>
      <ol>
        {lines.map((line, i) => (
          <li
            key={line}
            className={i === active ? "current-line" : ""}
            aria-current={i === active ? "step" : undefined}
          >
            <code>{line}</code>
          </li>
        ))}
      </ol>
    </details>
  );
}
function LinearPlayer({
  values,
  target,
  pseudocode,
}: Props & { values: readonly number[]; target: number }) {
  const steps = useMemo(
    () => linearSearchSteps(values, target),
    [values, target],
  );
  const controls = useStepPlayer(steps.length);
  const step = steps[controls.player.index];
  return (
    <div className="trace-player">
      <div className="trace-topline">
        <span className="eyebrow">{step.type}</span>
        <span>
          Step {controls.player.index + 1} of {steps.length}
        </span>
      </div>
      <div className="search-bounds">
        <span>Target: {target}</span>
        <span>Value comparisons: {step.comparisons}</span>
      </div>
      <div className="linear-scan-pointer" aria-hidden="true">
        <span
          style={{
            width: `${values.length ? ((step.index === null ? (step.type === "not-found" ? values.length : 0) : step.index + 1) / values.length) * 100 : 0}%`,
          }}
        />
      </div>
      <div
        className="array-scroll"
        tabIndex={0}
        role="region"
        aria-label="Linear search array"
      >
        <div className="value-array">
          {values.map((value, i) => (
            <div
              key={i}
              className={`value-cell ${i === step.index ? "is-active" : ""} ${step.index !== null && i < step.index ? "search-discarded" : ""}`}
            >
              <span className="cell-marker">
                {i === step.index
                  ? step.type === "found"
                    ? "Found"
                    : step.type === "skip"
                      ? "No match"
                      : "Checking"
                  : step.type === "not-found"
                    ? "No match"
                    : step.index !== null && i < step.index
                      ? "Checked"
                      : "Waiting"}
              </span>
              <strong>{value}</strong>
              <small>index {i}</small>
            </div>
          ))}
        </div>
        {!values.length && (
          <p className="empty-array">Empty array · nothing to inspect</p>
        )}
      </div>
      <div role="status" className="trace-description">
        <p className="step-announcement" key={step.message}>
          {step.message}
        </p>
      </div>
      <PlayerControls {...controls} />
      <p className="helper-text">
        One comparison means checking one array value against the target. Input
        is never sorted for you.
      </p>
      <Code lines={pseudocode} active={step.line} />
    </div>
  );
}
function HashPlayer({
  values,
  target,
  capacity,
  mode,
  pseudocode,
}: Props & {
  values: readonly number[];
  target: number;
  capacity: number;
  mode: HashMode;
}) {
  const steps = useMemo(
    () => hashTableSteps(values, target, capacity, mode),
    [values, target, capacity, mode],
  );
  const controls = useStepPlayer(steps.length);
  const step = steps[controls.player.index];
  const hashMotion = useLayoutMotion<HTMLOListElement>(
    `${controls.player.index}`,
  );
  const lookupStart = steps.findIndex((s) => s.operation === "lookup");
  const baseline = steps[lookupStart];
  return (
    <div className="trace-player">
      <div className="trace-topline">
        <span className="eyebrow">
          {step.operation === "build" ? "Build the set" : "Lookup"} ·{" "}
          {step.type}
        </span>
        <span>
          Step {controls.player.index + 1} of {steps.length}
        </span>
      </div>
      <div className="search-bounds">
        <span>Key: {step.key ?? "—"}</span>
        <span>Home: {step.home ?? "—"}</span>
        <span>Stored: {step.size}</span>
        <span>
          Load: {step.size}/{capacity} = {(step.size / capacity).toFixed(2)}
        </span>
        <span>Bucket visits: {step.visits}</span>
        <span>Key comparisons: {step.comparisons}</span>
      </div>
      <ol
        ref={hashMotion}
        className="hash-buckets"
        aria-label="Hash table buckets"
      >
        {step.table.map((bucket, i) => (
          <li
            key={i}
            className={`hash-bucket ${i === step.slot ? "is-active" : ""}`}
          >
            <span className="cell-marker">
              Bucket {i}
              {i === step.slot ? " · active" : ""}
              {i === step.home ? " · home" : ""}
            </span>
            <div className="hash-chain">
              {bucket.map((key) => (
                <strong
                  className={key === step.key ? "hash-key-current" : ""}
                  key={key}
                  data-motion-id={key}
                >
                  {key}
                </strong>
              ))}
              {!bucket.length && <span className="helper-text">Empty</span>}
            </div>
          </li>
        ))}
      </ol>
      <div role="status" className="trace-description">
        <p
          className="step-announcement"
          key={`${controls.player.index}-${step.message}`}
        >
          {step.message}
        </p>
      </div>
      <PlayerControls {...controls} />
      <button
        type="button"
        className="hash-lookup-jump"
        onClick={() => {
          controls.dispatch({ type: "reset" });
          for (let i = 0; i < lookupStart; i++)
            controls.dispatch({ type: "next" });
        }}
      >
        Jump to lookup
      </button>
      {step.operation === "lookup" && (
        <p className="worked-example">
          This lookup: {step.visits - baseline.visits} bucket visits and{" "}
          {step.comparisons - baseline.comparisons} key comparisons. A plain
          scan of the stored keys would need up to {step.size} comparisons.
        </p>
      )}
      <p className="helper-text">
        Counts above are cumulative for building and lookup. A bucket visit is
        counted separately from comparisons with occupied keys. No resizing or
        deletion; duplicate keys are ignored.{" "}
        {mode === "linear"
          ? "A full table rejects new keys, and lookup still checks at most every bucket."
          : "Chains may contain more than one key, so load can exceed 1."}
      </p>
      <Code lines={pseudocode} active={step.line} />
    </div>
  );
}
function Lab({ kind, pseudocode }: Props & { kind: "linear" | "hash" }) {
  const hash = kind === "hash";
  const [text, setText] = useState(hash ? "4, 9, 14" : "8, 3, 8, 1, 6");
  const [target, setTarget] = useState(hash ? "14" : "1");
  const [capacity, setCapacity] = useState(5);
  const [mode, setMode] = useState<HashMode>("linear");
  const [error, setError] = useState("");
  const [run, setRun] = useState({
    values: hash ? [4, 9, 14] : [8, 3, 8, 1, 6],
    target: hash ? 14 : 1,
    capacity: 5,
    mode: "linear" as HashMode,
    id: 0,
  });
  function submit(e: FormEvent) {
    e.preventDefault();
    try {
      const parsed = parseSortInput(text);
      if (!parsed.ok) throw new Error(parsed.message);
      const values = parsed.values;
      const key = Number(target);
      if (!/^[+-]?\d+$/.test(target.trim()) || !Number.isSafeInteger(key))
        throw new Error("Enter a safe-integer target.");
      if (hash) hashTableSteps(values, key, capacity, mode);
      else linearSearchSteps(values, key);
      setRun({ values, target: key, capacity, mode, id: run.id + 1 });
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Check the inputs.");
    }
  }
  return (
    <div className="visualizer">
      <form className="lab-inputs" onSubmit={submit}>
        <label>
          {hash ? "Keys to insert" : "Array values"}
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-describedby={`${kind}-help ${kind}-error`}
          />
        </label>
        <label>
          {hash ? "Lookup key" : "Target"}
          <input
            inputMode="numeric"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
          />
        </label>
        {hash && (
          <>
            <label>
              Bucket count
              <select
                value={capacity}
                onChange={(e) => setCapacity(Number(e.target.value))}
              >
                {[3, 5, 7, 11].map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Collision method
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as HashMode)}
              >
                <option value="linear">Linear probing</option>
                <option value="chaining">Chaining</option>
              </select>
            </label>
          </>
        )}
        <button type="submit" className="primary-control">
          {hash ? "Build a new trace" : "Search this array"}
        </button>
      </form>
      <p className="helper-text" id={`${kind}-help`}>
        Comma-separated safe integers;{" "}
        {hash ? "up to 16 keys" : "up to 32 values"}. Leave the list blank to
        try an empty input. Change settings, then submit to reset the trace.
      </p>
      <p role="alert" id={`${kind}-error`}>
        {error}
      </p>
      {hash ? (
        <HashPlayer key={run.id} {...run} pseudocode={pseudocode} />
      ) : (
        <LinearPlayer key={run.id} {...run} pseudocode={pseudocode} />
      )}
    </div>
  );
}
export function LinearSearchVisualizer(props: Props) {
  return <Lab kind="linear" {...props} />;
}
export function HashTableVisualizer(props: Props) {
  return <Lab kind="hash" {...props} />;
}
