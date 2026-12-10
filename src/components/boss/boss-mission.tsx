"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Pip } from "@/components/adventures/pip";
import {
  ActionReaction,
  BoardReaction,
  type Reaction,
} from "@/components/lesson-flow/action-reaction";
import { BOSS_STEPS, advanceBoss, freshBoss } from "@/lib/boss/mission";
import { createBossStore } from "@/lib/boss/store";
const phases = ["Repair", "Locate", "Launch"];
export function BossMission() {
  const [store] = useState(createBossStore);
  const { save, status } = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
  useEffect(() => store.load(), [store]);
  const [retry, setRetry] = useState(false),
    [hint, setHint] = useState(false),
    [turn, setTurn] = useState(0),
    [restart, setRestart] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    panel.current?.scrollTo({ top: 0, behavior: "instant" });
    panel.current
      ?.querySelector<HTMLElement>("h1")
      ?.focus({ preventScroll: true });
  }, [save.index]);
  const step = BOSS_STEPS[save.index],
    finished = save.index === BOSS_STEPS.length;
  const board = step && (save.cleared ? step.after : step.before);
  const reaction: Reaction = save.cleared
    ? "success"
    : retry
      ? "retry"
      : "idle";
  function next() {
    store.write(advanceBoss(save));
    setRetry(false);
    setHint(false);
    setTurn(0);
  }
  function choose(choice: string) {
    if (save.cleared) return;
    const next = advanceBoss(save, choice);
    setRetry(next === save);
    setTurn((v) => v + 1);
    if (next !== save) store.write(next);
  }
  return (
    <main id="main" className="stack-flow boss-flow">
      <div className="flow-top">
        <Link className="flow-exit" href="/learn">
          Exit mission
        </Link>
        <div className="flow-top-title">
          <strong>Final boss · Launch Control</strong>
          <span>
            {finished
              ? "Station restored"
              : save.index < 0
                ? "Mission briefing"
                : `Move ${save.index + 1} of ${BOSS_STEPS.length}`}
          </span>
        </div>
        <Link className="boss-help-link" href="/learn">
          Practice the lessons ↗
        </Link>
      </div>
      <div
        className="flow-progress"
        role="progressbar"
        aria-label="Station systems restored"
        aria-valuemin={0}
        aria-valuemax={BOSS_STEPS.length}
        aria-valuenow={Math.max(0, save.index) + (save.cleared ? 1 : 0)}
      >
        <span
          style={{
            width: `${((Math.max(0, save.index) + (save.cleared ? 1 : 0)) / BOSS_STEPS.length) * 100}%`,
          }}
        />
      </div>
      <div
        className="flow-viewport"
        ref={panel}
        tabIndex={0}
        role="region"
        aria-label="Current boss activity"
      >
        {status === "loading" ? (
          <p role="status">Finding your mission checkpoint…</p>
        ) : save.index < 0 ? (
          <div className="flow-welcome boss-briefing">
            <div className="boss-glitch" aria-hidden="true">
              <span>⌁</span>
              <strong>THE GLITCH</strong>
            </div>
            <span className="eyebrow">THREE SYSTEMS. ONE CLEVER BRAIN.</span>
            <h1 id="flow-title" tabIndex={-1}>
              The Glitch at
              <br />
              Launch Control.
            </h1>
            <p>
              The Glitch scrambled the cargo, hid the power supply, and jammed
              the launch desk. Help Pip get crate 7 to the station before the
              next adventure.
            </p>
            <div className="flow-intro-chips">
              <span>01 · Sort the cargo</span>
              <span>02 · Find crate 7</span>
              <span>03 · Launch fairly</span>
            </div>
            <p className="flow-small">
              Try after Insertion Sort, Binary Search, and Queues. Everyone can
              play. No timer, no lost lives, and your place saves here.
            </p>
            {save.completed && (
              <p className="boss-earned">
                ✦ Glitch Breaker earned · ready for a replay
              </p>
            )}
          </div>
        ) : finished ? (
          <div className="flow-welcome flow-results boss-victory">
            <div className="boss-medal" aria-hidden="true">
              ✦
            </div>
            <Pip mood="cheer" />
            <span className="eyebrow">FINAL BOSS CLEARED</span>
            <h1 id="flow-title" tabIndex={-1}>
              Launch Control is back!
            </h1>
            <p>
              Crate 7 is on its way. You sorted the rail, narrowed the search,
              and kept the dispatch queue fair.
            </p>
            <strong className="boss-earned">Glitch Breaker</strong>
            <div className="boss-recap">
              <p>
                <strong>Sort → Search</strong> Sorting made binary search’s
                discard rule safe.
              </p>
              <p>
                <strong>FIFO → Fair launch</strong> Scout launched before crate
                7 because it arrived first.
              </p>
            </div>
            <Link className="button" href="/learn">
              Explore the lessons
            </Link>
            <p className="flow-small">
              {status === "memory"
                ? "Saving is unavailable. Your badge lasts for this visit."
                : "Your Glitch Breaker badge is saved on this browser."}
            </p>
          </div>
        ) : (
          <div className="boss-activity flow-screen" key={save.index}>
            <ol className="boss-systems" aria-label="Station systems">
              {phases.map((phase, i) => (
                <li
                  key={phase}
                  aria-current={step.phase === i ? "step" : undefined}
                  className={
                    step.phase > i
                      ? "system-fixed"
                      : step.phase === i
                        ? "system-active"
                        : ""
                  }
                >
                  <span aria-hidden="true">
                    {step.phase > i ? "✓" : `0${i + 1}`}
                  </span>
                  {phase}
                </li>
              ))}
            </ol>
            <div className="flow-experiment boss-experiment">
              <div className="flow-experiment-copy">
                <span className="eyebrow">
                  SYSTEM {step.phase + 1} · {phases[step.phase]}
                </span>
                <h1 id="flow-title" tabIndex={-1}>
                  {step.title}
                </h1>
                <p>{step.prompt}</p>
                <div className="flow-operation-buttons">
                  {step.options.map((option) => (
                    <button
                      type="button"
                      key={option}
                      disabled={save.cleared}
                      onClick={() => choose(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                <ActionReaction reaction={reaction} turn={turn}>
                  {save.cleared
                    ? step.explanation
                    : retry
                      ? "That move won’t complete this repair. The station data is unchanged. Try another action, or ask Pip for a hint."
                      : "Follow the data on the board. Choose the action that fits the rule."}
                </ActionReaction>
                {!save.cleared && (
                  <>
                    <button
                      className="flow-hint-button"
                      type="button"
                      aria-expanded={hint}
                      onClick={() => setHint((v) => !v)}
                    >
                      {hint ? "Hide hint" : "Ask Pip for a hint"}
                    </button>
                    {hint && <p className="flow-hint">{step.hint}</p>}
                  </>
                )}
              </div>
              <BoardReaction reaction={reaction} turn={turn}>
                <div className="boss-board">
                  <div className="boss-board-header">
                    <span className="eyebrow">{board.title}</span>
                    <span aria-hidden="true">{save.cleared ? "✦" : "⌁"}</span>
                  </div>
                  <div
                    className="boss-data"
                    role="list"
                    aria-label={board.title}
                  >
                    {board.values.map((value, i) => (
                      <div
                        role="listitem"
                        key={i}
                        className={`${board.active === i ? "boss-data-active" : ""} ${board.captions[i].includes("ruled out") ? "boss-ruled-out" : ""}`}
                      >
                        <strong>{value}</strong>
                        <small>{board.captions[i]}</small>
                      </div>
                    ))}
                  </div>
                  {board.held != null && (
                    <p className="boss-held">
                      Held crate <strong>{board.held}</strong>
                    </p>
                  )}
                  <p className="boss-board-stats">{board.stats}</p>
                  <div className="boss-power">
                    <span>GLITCH CONTROL</span>
                    <div>
                      {phases.map((p, i) => (
                        <span
                          key={p}
                          className={step.phase > i ? "power-off" : ""}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </BoardReaction>
            </div>
          </div>
        )}
      </div>
      <footer className="flow-footer">
        <div className="flow-saving" role="status">
          {status === "loading"
            ? "Loading checkpoint…"
            : status === "memory"
              ? "Saving unavailable · this visit only"
              : "Mission saved on this browser"}
          {save.index >= 0 && (
            <button
              type="button"
              className="flow-restart"
              onClick={() => setRestart((v) => !v)}
            >
              Restart mission
            </button>
          )}
        </div>
        {restart ? (
          <div className="flow-restart-confirm">
            <span>Restart this run? Your earned badge stays.</span>
            <button
              type="button"
              onClick={() => {
                store.write({ ...freshBoss(), completed: save.completed });
                setRestart(false);
                setHint(false);
                setRetry(false);
              }}
            >
              Restart run
            </button>
            <button type="button" onClick={() => setRestart(false)}>
              Keep my place
            </button>
          </div>
        ) : (
          status !== "loading" &&
          !finished && (
            <button
              type="button"
              className="flow-continue"
              disabled={save.index >= 0 && !save.cleared}
              onClick={next}
            >
              {save.index < 0
                ? "Take on The Glitch"
                : save.index === BOSS_STEPS.length - 1
                  ? "Restore Launch Control"
                  : "Continue"}
            </button>
          )
        )}
      </footer>
    </main>
  );
}
