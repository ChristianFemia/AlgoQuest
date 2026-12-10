"use client";
import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import {
  createAdventure,
  advanceAdventure,
  initialAdventure,
  type AdventureKind,
  type Frame,
  type Token,
} from "@/lib/adventures/missions";
import { useLayoutMotion } from "@/hooks/use-layout-motion";
import { Pip } from "./pip";
function Tokens({
  tokens,
  label,
}: {
  tokens: readonly Token[];
  label: string;
}) {
  const motion = useLayoutMotion<HTMLDivElement>(
    tokens.map((t) => `${t.id}:${t.label}:${t.caption}`).join("|"),
  );
  return (
    <div
      className="adventure-tokens"
      ref={motion}
      role="list"
      aria-label={label}
    >
      {tokens.map((t) => (
        <div
          role="listitem"
          key={t.id}
          data-motion-id={t.id}
          className={`adventure-token token-${t.state ?? "waiting"}`}
        >
          <strong>{t.label}</strong>
          <small>{t.caption}</small>
        </div>
      ))}
      {!tokens.length && <span className="adventure-empty">Empty</span>}
    </div>
  );
}
export function AdventureBoard({
  frame,
  kind,
}: {
  frame: Frame;
  kind: AdventureKind;
}) {
  if (kind === "hash-table") {
    const buckets = Array.from({ length: 5 }, (_, i) => ({
      label: `bucket ${i}`,
      tokens: frame.tokens.filter((t) => t.caption === `bucket ${i}`),
    }));
    return (
      <div className="adventure-hash">
        {buckets.map((b) => (
          <div className="adventure-bucket" key={b.label}>
            <h4>{b.label}</h4>
            <Tokens label={b.label} tokens={b.tokens} />
          </div>
        ))}
      </div>
    );
  }
  return (
    <>
      <div
        className={
          kind === "circular-queue"
            ? "adventure-ring"
            : kind === "queue"
              ? "adventure-conveyor"
              : ""
        }
      >
        <Tokens
          tokens={frame.tokens}
          label={
            kind === "circular-queue" ? "Physical ring slots" : "Mission data"
          }
        />
      </div>
      {frame.held !== undefined && (
        <div className="adventure-held">
          Held cargo: <strong>{frame.held}</strong>
        </div>
      )}
      {frame.runs && (
        <div className="adventure-runs">
          {frame.runs.map((run) => (
            <section key={run.label}>
              <h4>{run.label}</h4>
              <Tokens tokens={run.tokens} label={run.label} />
            </section>
          ))}
        </div>
      )}
    </>
  );
}
export function LessonAdventure({ kind }: { kind: AdventureKind }) {
  const adventure = useMemo(() => createAdventure(kind), [kind]);
  const [state, dispatch] = useReducer(
    (
      state: ReturnType<typeof initialAdventure>,
      action: Parameters<typeof advanceAdventure>[2],
    ) => advanceAdventure(adventure, state, action),
    undefined,
    initialAdventure,
  );
  const [choice, setChoice] = useState<number | null>(null);
  const [hint, setHint] = useState(false);
  const chapter = adventure.chapters[state.chapter];
  const frame = chapter.frames[state.frame];
  const complete = state.frame === chapter.frames.length - 1;
  const finished = complete && state.chapter === adventure.chapters.length - 1;
  const heading = useRef<HTMLHeadingElement>(null);
  const previous = useRef(state.chapter);
  useEffect(() => {
    if (previous.current !== state.chapter) {
      heading.current?.focus();
      previous.current = state.chapter;
    }
  }, [state.chapter]);
  const chapterActions = [
    ...new Set(chapter.frames.slice(1).map((f) => f.action)),
  ];
  const extras = adventure.actions
    .filter((a) => !chapterActions.includes(a))
    .slice(0, Math.max(0, 3 - chapterActions.length));
  const actions = [...chapterActions, ...extras];
  function next() {
    dispatch({ type: "next" });
    setChoice(null);
    setHint(false);
  }
  return (
    <div
      className={`stack-adventure engine-adventure adventure-${kind} ${complete ? "mission-cleared" : ""}`}
    >
      <div className="mission-topline">
        <span className="mission-label">✦ {adventure.name.toUpperCase()}</span>
        <span>
          Guided adventure · {state.chapter + 1} / {adventure.chapters.length}
        </span>
      </div>
      <ol className="mission-route" aria-label="Mission chapters">
        {adventure.chapters.map((c, i) => (
          <li
            key={c.title}
            aria-current={i === state.chapter ? "step" : undefined}
            className={
              i === state.chapter
                ? "route-active"
                : i < state.chapter
                  ? "route-done"
                  : ""
            }
          >
            <span aria-hidden="true">{i < state.chapter ? "✓" : "◆"}</span>
            {c.title}
          </li>
        ))}
      </ol>
      <div className="mission-layout">
        <div className="mission-story">
          <div className="eyebrow">
            {finished ? "Mission complete" : `Chapter ${state.chapter + 1}`}
          </div>
          <h2 ref={heading} tabIndex={-1}>
            {finished ? `${adventure.name}: complete.` : chapter.title}
          </h2>
          <p className="mission-intro">
            {finished ? adventure.ending : chapter.intro}
          </p>
          <div className="pip-dialogue">
            <Pip mood={state.mood} />
            <div>
              <span className="eyebrow">Pip · your trail partner</span>
              <p role="status" key={state.turn}>
                {state.message}
              </p>
            </div>
          </div>
          {state.prediction === null ? (
            <form
              className="mission-prediction"
              onSubmit={(e) => {
                e.preventDefault();
                if (choice !== null) dispatch({ type: "predict", choice });
              }}
            >
              <fieldset>
                <legend>Predict: {chapter.prompt}</legend>
                {chapter.options.map((option, i) => (
                  <label key={option} className="mission-choice">
                    <input
                      type="radio"
                      name={`adventure-${kind}`}
                      checked={choice === i}
                      onChange={() => setChoice(i)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </fieldset>
              <button type="submit" disabled={choice === null}>
                Test my prediction
              </button>
            </form>
          ) : (
            <div className="mission-actions" id="mission-controls">
              {!complete ? (
                <>
                  <p className="mission-goal">
                    <strong>Your move:</strong> choose the next algorithm
                    action.
                  </p>
                  <div className="mission-action-buttons">
                    {actions.map((action) => (
                      <button
                        key={action}
                        type="button"
                        onClick={() => dispatch({ type: "act", action })}
                      >
                        {action}
                      </button>
                    ))}
                  </div>
                  <a className="mission-data-link" href="#mission-board">
                    View the current mission data
                  </a>
                  <div className="mission-tools">
                    <button
                      type="button"
                      disabled={state.frame === 0}
                      onClick={() => dispatch({ type: "back" })}
                    >
                      Step back
                    </button>
                    <button
                      type="button"
                      aria-expanded={hint}
                      onClick={() => setHint((v) => !v)}
                    >
                      {hint ? "Hide hint" : "Need a hint?"}
                    </button>
                  </div>
                  {hint && (
                    <p className="adventure-hint">
                      {chapter.hint}
                      <br />
                      <strong>Next engine action:</strong>{" "}
                      {chapter.frames[state.frame + 1].action}
                    </p>
                  )}
                </>
              ) : finished ? (
                <>
                  <p className="mission-discovery">
                    {chapter.discovery} Try your own inputs below, then finish
                    the challenge and quiz to save this lab’s completion.
                  </p>
                  <a className="mission-next" href="#experiment">
                    Try your own inputs
                  </a>
                </>
              ) : (
                <button className="mission-next" type="button" onClick={next}>
                  Continue the mission
                </button>
              )}
            </div>
          )}
          <button
            className="mission-restart"
            type="button"
            onClick={() => {
              dispatch({ type: "restart" });
              setChoice(null);
              setHint(false);
            }}
          >
            Restart adventure
          </button>
          <p className="adventure-practice-note">
            Guided practice restarts on reload. Your existing quiz and challenge
            scores stay saved.
          </p>
        </div>
        <div className="mission-scene">
          <div className="scene-stars" aria-hidden="true">
            ✦ <span>✧</span> ✦
          </div>
          <div className="scene-mountains" aria-hidden="true" />
          <div className="gear-tube-label">
            <strong>{adventure.board}</strong>
            <span>
              Engine step {state.frame + 1} / {chapter.frames.length}
            </span>
          </div>
          <div className="adventure-stats">
            {frame.stats.map((stat) => (
              <span key={stat}>{stat}</span>
            ))}
          </div>
          <div
            className="adventure-board"
            id="mission-board"
            key={state.chapter}
          >
            <AdventureBoard frame={frame} kind={kind} />
          </div>
          <a className="mission-data-link" href="#mission-controls">
            Back to actions
          </a>
          <p className="adventure-engine-message">{frame.message}</p>
          <div
            className="mission-meter"
            role="progressbar"
            aria-label="Adventure chapters completed"
            aria-valuemin={0}
            aria-valuemax={adventure.chapters.length}
            aria-valuenow={state.chapter + (complete ? 1 : 0)}
          >
            <span
              style={{
                width: `${((state.chapter + (complete ? 1 : 0)) / adventure.chapters.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
