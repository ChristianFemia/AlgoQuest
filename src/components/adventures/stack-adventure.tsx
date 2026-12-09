"use client";
import { useEffect, useRef, useReducer, useState } from "react";
import {
  missionReducer,
  startMission,
  stackMissions,
} from "@/lib/algorithms/stack-mission";
import { useLayoutMotion } from "@/hooks/use-layout-motion";
import { Pip } from "./pip";
export function GearIcon({ item }: { item: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {item === "Torch" ? (
        <>
          <path d="M15 21h10l-2 15h-6Z" />
          <path d="M20 3c8 8 9 13 0 16-9-3-8-8 0-16Z" />
        </>
      ) : item === "Rope" ? (
        <>
          <path d="M29 8C8 0 5 30 22 28c16-2 9-18-2-13-10 5-2 21 11 18" />
        </>
      ) : item === "Beacon" ? (
        <>
          <path d="M11 34h18l-3-19H14Z" />
          <path d="M20 3v5M5 10l5 4M35 10l-5 4M18 22h4v6h-4Z" />
        </>
      ) : item === "Key" ? (
        <>
          <circle cx="14" cy="13" r="8" />
          <path d="m20 19 14 14m-7-7 4-4m-1 7 4-4" />
        </>
      ) : item === "Coin" ? (
        <>
          <circle cx="20" cy="20" r="14" />
          <path d="m20 11 5 9-5 9-5-9Z" />
        </>
      ) : item === "Compass" ? (
        <>
          <circle cx="20" cy="20" r="14" />
          <path d="m26 12-3 11-10 5 4-11Z" />
        </>
      ) : (
        <>
          <path d="m5 10 10-4 10 4 10-4v25l-10 4-10-4-10 4ZM15 6v25m10-21v25" />
        </>
      )}
    </svg>
  );
}
export function StackAdventure() {
  const [state, dispatch] = useReducer(missionReducer, undefined, () =>
    startMission(),
  );
  const [choice, setChoice] = useState<number | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const previousStage = useRef(state.stage);
  useEffect(() => {
    if (previousStage.current !== state.stage) {
      heading.current?.focus();
      previousStage.current = state.stage;
    }
  }, [state.stage]);
  const mission = stackMissions[state.stage];
  const finished = state.done && state.stage === stackMissions.length - 1;
  const motion = useLayoutMotion<HTMLOListElement>(
    `${state.stage}:${state.items.join("|")}`,
  );
  function next() {
    dispatch({ type: "next" });
    setChoice(null);
  }
  return (
    <div className={`stack-adventure ${state.done ? "mission-cleared" : ""}`}>
      <div className="mission-topline">
        <span className="mission-label">✦ THE SIGNAL RUN</span>
        <span>
          Guided adventure · {state.stage + 1} / {stackMissions.length}
        </span>
      </div>
      <ol className="mission-route" aria-label="Mission stages">
        {stackMissions.map((m, i) => (
          <li
            key={m.title}
            className={
              i === state.stage
                ? "route-active"
                : i < state.stage
                  ? "route-done"
                  : ""
            }
            aria-current={i === state.stage ? "step" : undefined}
          >
            <span aria-hidden="true">{i < state.stage ? "✓" : "◆"}</span>
            {m.chapter}
          </li>
        ))}
      </ol>
      <div className="mission-layout">
        <div className="mission-story">
          <div className="eyebrow">{mission.chapter}</div>
          <h2 ref={heading} tabIndex={-1}>
            {finished ? "Signal restored." : mission.title}
          </h2>
          <p className="mission-intro">
            {finished
              ? "Pip’s kit is ready. You packed a light, uncovered the right tool, and made space for the Beacon. Three small jobs. One stack rule."
              : mission.intro}
          </p>
          <div className="pip-dialogue">
            <Pip mood={state.reaction} />
            <div>
              <span className="eyebrow">Pip · your trail partner</span>
              <p role="status" key={state.turn}>
                {state.message}
              </p>
            </div>
          </div>
          {!state.predicted ? (
            <form
              className="mission-prediction"
              onSubmit={(e) => {
                e.preventDefault();
                if (choice !== null) dispatch({ type: "predict", choice });
              }}
            >
              <fieldset>
                <legend>Before you try: {mission.prompt}</legend>
                {mission.options.map((option, i) => (
                  <label className="mission-choice" key={option}>
                    <input
                      type="radio"
                      name="mission-prediction"
                      value={i}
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
            <div className="mission-actions">
              <p className="mission-goal">
                <strong>Your move:</strong> {mission.goal}
              </p>
              {!state.done && (
                <div className="mission-action-buttons">
                  {state.stage === 0 ? (
                    <button
                      type="button"
                      onClick={() =>
                        dispatch({
                          type: "operate",
                          action: { type: "push", value: "Torch" },
                        })
                      }
                    >
                      Push Torch
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch({ type: "operate", action: { type: "pop" } })
                        }
                        disabled={state.removed}
                      >
                        Pop top item
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch({
                            type: "operate",
                            action: { type: "peek" },
                          })
                        }
                      >
                        Peek at top
                      </button>
                      {state.stage === 2 && (
                        <button
                          type="button"
                          onClick={() =>
                            dispatch({
                              type: "operate",
                              action: { type: "push", value: "Beacon" },
                            })
                          }
                        >
                          Push Beacon
                        </button>
                      )}
                    </>
                  )}
                </div>
              )}
              {state.done &&
                (finished ? (
                  <a className="mission-next" href="#experiment">
                    Try your own gear
                  </a>
                ) : (
                  <button className="mission-next" type="button" onClick={next}>
                    Continue the trail
                  </button>
                ))}
            </div>
          )}
          {finished && (
            <p className="mission-discovery">
              <strong>You discovered LIFO.</strong> Last in, first out. Try free
              play below, then finish the challenge and quiz to save your lab
              completion.
            </p>
          )}
          <button
            className="mission-restart"
            type="button"
            onClick={() => {
              dispatch({ type: "restart" });
              setChoice(null);
            }}
          >
            Restart adventure
          </button>
        </div>
        <div className="mission-scene">
          <div
            className={`relay-tower ${finished ? "relay-on" : ""}`}
            aria-hidden="true"
          >
            <span />
            <i />
            <i />
          </div>
          <div className="scene-mountains" aria-hidden="true" />
          <div className="scene-stars" aria-hidden="true">
            ✦ <span>✧</span> ✦
          </div>
          <div className="gear-tube-label">
            <strong>Your gear tube</strong>
            <span>{state.items.length} / 6 slots · opens at the top</span>
          </div>
          <div className="gear-tube">
            <div className="tube-opening" aria-hidden="true" />
            <ol ref={motion} aria-label="Gear tube, from top to bottom">
              {[...state.items].reverse().map((item, i) => (
                <li
                  key={`${state.stage}-${state.items.length - 1 - i}`}
                  data-motion-id={`${state.stage}-${state.items.length - 1 - i}`}
                  className={i === 0 ? "gear-top" : ""}
                >
                  <GearIcon item={item} />
                  <strong>{item}</strong>
                  <span>{i === 0 ? "TOP" : `depth ${i}`}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="mission-scene-caption">
            {state.last?.status === "full"
              ? "FULL · rejected push, no change"
              : state.last?.status === "success" && state.last.value
                ? `Last result: ${state.last.value}`
                : "Only the top item is accessible."}
          </div>
          <div
            className="mission-meter"
            role="progressbar"
            aria-label="Guided adventure stages finished"
            aria-valuemin={0}
            aria-valuemax={3}
            aria-valuenow={state.stage + (state.done ? 1 : 0)}
          >
            <span
              style={{
                width: `${((state.stage + (state.done ? 1 : 0)) / 3) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
