"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  useProgress,
  LessonVisit,
} from "@/components/progress/progress-provider";
import {
  freshCheckpoint,
  moveCheckpoint,
  markCorrect,
  flowScreen,
  flowLast,
  type FlowCheckpoint,
} from "@/lib/lesson-flow/checkpoint";
export function LessonSession({
  slug: SLUG,
  title,
  checkpointKind,
  challengeId,
  challengeCount,
  quizCount,
  render,
  notes,
  sandbox,
}: {
  slug: string;
  title: string;
  checkpointKind: FlowCheckpoint["kind"];
  challengeId: string;
  challengeCount: number;
  quizCount: number;
  render: (props: {
    cp: FlowCheckpoint;
    onReady: () => void;
    onCorrect: (index: number) => void;
  }) => ReactNode;
  notes: ReactNode;
  sandbox: ReactNode;
}) {
  const { data, status, store } = useProgress();
  const last = flowLast(checkpointKind);
  const cp = data.lessons[SLUG]?.checkpoint ?? freshCheckpoint(checkpointKind);
  const [mode, setMode] = useState<"lesson" | "notes" | "sandbox">("lesson");
  const [restart, setRestart] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const previous = useRef(`${cp.step}:${mode}`);
  const question = flowScreen(cp.step, checkpointKind).question;
  const canContinue =
    cp.step < cp.unlocked ||
    ["intro", "discover"].includes(flowScreen(cp.step, checkpointKind).kind) ||
    (question !== undefined && cp.correct[question]);
  useEffect(() => {
    const key = `${cp.step}:${mode}`;
    if (previous.current !== key) {
      panel.current?.scrollTo({ top: 0, behavior: "instant" });
      panel.current
        ?.querySelector<HTMLElement>("#flow-title, h1, h2")
        ?.focus({ preventScroll: true });
      previous.current = key;
    }
  }, [cp.step, mode]);
  function navigate(direction: "next" | "back") {
    const next = moveCheckpoint(cp, direction, canContinue);
    if (next !== cp) {
      store.checkpoint(SLUG, next);
    }
  }
  function correct(index: number) {
    const next = markCorrect(cp, index);
    store.checkpoint(SLUG, next);
    const isChallenge = index < challengeCount;
    const score = (
      isChallenge
        ? next.correct.slice(0, challengeCount)
        : next.correct.slice(challengeCount)
    ).filter(Boolean).length;
    const total = isChallenge ? challengeCount : quizCount;
    store.result(SLUG, isChallenge ? challengeId : "quiz", {
      best: score,
      total,
      complete: score === total,
    });
  }
  if (status === "loading")
    return (
      <main id="main" className="stack-flow flow-loading">
        <p role="status">Finding your place in the lesson…</p>
      </main>
    );
  return (
    <main id="main" className="stack-flow">
      <LessonVisit slug={SLUG} />
      <div className="flow-top">
        <Link href="/learn" className="flow-exit">
          Exit lesson
        </Link>
        <div className="flow-top-title">
          <strong>{title}</strong>
          <span>
            {mode === "lesson"
              ? `Step ${cp.step + 1} of ${last + 1}`
              : mode === "notes"
                ? "Field notes"
                : "Free-play sandbox"}
          </span>
        </div>
        <div className="flow-tabs" aria-label="Lesson resources">
          {(["lesson", "notes", "sandbox"] as const).map((tab) => (
            <button
              type="button"
              key={tab}
              aria-pressed={mode === tab}
              onClick={() => setMode(tab)}
            >
              {tab === "lesson"
                ? "Lesson"
                : tab === "notes"
                  ? "Notes"
                  : "Sandbox"}
            </button>
          ))}
        </div>
      </div>
      <div
        className="flow-progress"
        role="progressbar"
        aria-label="Lesson steps finished"
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={cp.unlocked}
      >
        <span style={{ width: `${(cp.unlocked / last) * 100}%` }} />
      </div>
      <div
        ref={panel}
        className="flow-viewport"
        tabIndex={0}
        role="region"
        aria-label={
          mode === "lesson" ? "Current lesson activity" : "Lesson reference"
        }
      >
        {mode === "lesson" ? (
          <div className="flow-screen" key={cp.step}>
            {render({
              cp,
              onReady: () =>
                store.checkpoint(SLUG, {
                  ...cp,
                  unlocked: Math.max(cp.unlocked, Math.min(last, cp.step + 1)),
                }),
              onCorrect: correct,
            })}
          </div>
        ) : (
          <div className="flow-reference">
            {mode === "notes" ? notes : sandbox}
          </div>
        )}
      </div>
      <footer className="flow-footer">
        <div className="flow-saving" role="status">
          {status === "memory"
            ? "Saving unavailable · this visit only"
            : "Place and progress saved on this browser"}
          <button
            type="button"
            className="flow-restart"
            onClick={() => setRestart((v) => !v)}
          >
            Start over
          </button>
        </div>
        {restart ? (
          <div
            className="flow-restart-confirm"
            role="group"
            aria-label="Restart lesson"
          >
            <span>Restart the lesson? Saved best scores will stay.</span>
            <button
              type="button"
              onClick={() => {
                store.checkpoint(SLUG, freshCheckpoint(checkpointKind));
                setMode("lesson");
                setRestart(false);
              }}
            >
              Restart lesson
            </button>
            <button type="button" onClick={() => setRestart(false)}>
              Keep my place
            </button>
          </div>
        ) : mode !== "lesson" ? (
          <button
            className="flow-continue"
            type="button"
            onClick={() => setMode("lesson")}
          >
            Back to lesson
          </button>
        ) : (
          <div className="flow-navigation">
            <button
              type="button"
              disabled={cp.step === 0}
              onClick={() => navigate("back")}
            >
              Back
            </button>
            {cp.step < last && (
              <button
                className="flow-continue"
                type="button"
                disabled={!canContinue}
                onClick={() => navigate("next")}
              >
                {cp.step === 0 ? "Let’s begin" : "Continue"}
              </button>
            )}
          </div>
        )}
      </footer>
    </main>
  );
}
