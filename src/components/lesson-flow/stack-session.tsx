"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import type { QuizQuestion } from "@/types/lesson";
import {
  useProgress,
  LessonVisit,
} from "@/components/progress/progress-provider";
import { Pip } from "@/components/adventures/pip";
import { GearIcon } from "@/components/adventures/stack-adventure";
import {
  stackMissions,
  startMission,
  missionReducer,
  type MissionState,
} from "@/lib/algorithms/stack-mission";
import {
  freshCheckpoint,
  moveCheckpoint,
  markCorrect,
  flowScreen,
  STACK_FLOW_LAST,
  type FlowCheckpoint,
} from "@/lib/lesson-flow/checkpoint";
import { useLayoutMotion } from "@/hooks/use-layout-motion";
const SLUG = "data-structures/stacks";
const challenge: QuizQuestion = {
  id: "stack-prediction",
  prompt:
    "Your gear tube holds Map, Key, Torch from bottom to top. Pop once, then Push Coin. What does Peek return?",
  options: ["Map", "Torch", "Coin"],
  correctIndex: 2,
  explanation:
    "Pop removes Torch. Push puts Coin above Key. Peek reads Coin without removing it.",
};
function solvedStage(stage: number) {
  let s = missionReducer(startMission(stage), {
    type: "predict",
    choice: stackMissions[stage].answer,
  });
  if (stage === 0)
    s = missionReducer(s, {
      type: "operate",
      action: { type: "push", value: "Torch" },
    });
  else {
    s = missionReducer(s, { type: "operate", action: { type: "pop" } });
    s = missionReducer(s, {
      type: "operate",
      action:
        stage === 1 ? { type: "peek" } : { type: "push", value: "Beacon" },
    });
  }
  return s;
}
function Inventory({
  state,
  compact = false,
}: {
  state: MissionState;
  compact?: boolean;
}) {
  const motion = useLayoutMotion<HTMLOListElement>(state.items.join("|"));
  return (
    <div className={`flow-inventory ${compact ? "inventory-preview" : ""}`}>
      <span className="eyebrow">Gear tube · {state.items.length}/6 slots</span>
      <ol ref={motion} aria-label="Gear tube from top to bottom">
        {[...state.items].reverse().map((item, i) => (
          <li
            key={state.items.length - i - 1}
            data-motion-id={state.items.length - i - 1}
          >
            <GearIcon item={item} />
            <strong>{item}</strong>
            <small>{i === 0 ? "TOP" : `depth ${i}`}</small>
          </li>
        ))}
      </ol>
      {compact && state.items.length > 2 && (
        <p className="flow-inventory-more">
          {state.items.length - 2} more items below
        </p>
      )}
    </div>
  );
}
function Question({
  question,
  onCorrect,
  mastered,
}: {
  question: QuizQuestion;
  onCorrect: () => void;
  mastered: boolean;
}) {
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const correct = choice === question.correctIndex;
  return (
    <div className="flow-question">
      <form
        id="flow-question-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (choice === null) return;
          setChecked(true);
          if (correct) onCorrect();
        }}
      >
        <fieldset>
          <legend>{question.prompt}</legend>
          {question.options.map((option, i) => (
            <label
              className={`flow-choice ${checked && i === choice ? (correct ? "choice-right" : "choice-retry") : ""}`}
              key={option}
            >
              <input
                type="radio"
                name={question.id}
                checked={choice === i}
                disabled={checked}
                onChange={() => setChoice(i)}
              />
              <span>{option}</span>
            </label>
          ))}
        </fieldset>
        {!checked ? (
          <button
            className="flow-check"
            type="submit"
            disabled={choice === null}
          >
            Check answer
          </button>
        ) : (
          <div
            className={`flow-feedback ${correct ? "is-right" : "is-retry"}`}
            role="status"
          >
            <strong>
              {correct
                ? "You’ve got it."
                : "A useful mistake. Let’s unpack it."}
            </strong>
            <p>{question.explanation}</p>
            {!correct && (
              <button
                type="button"
                onClick={() => {
                  setChecked(false);
                  setChoice(null);
                }}
              >
                Try again
              </button>
            )}
          </div>
        )}
      </form>
      {mastered && !checked && (
        <p className="flow-restored">
          You already answered this correctly. Continue, or practise it again.
        </p>
      )}
    </div>
  );
}
function Screen({
  cp,
  quizzes,
  onReady,
  onCorrect,
}: {
  cp: FlowCheckpoint;
  quizzes: readonly QuizQuestion[];
  onReady: () => void;
  onCorrect: (index: number) => void;
}) {
  const screen = flowScreen(cp.step);
  const stage = screen.stage ?? 0;
  const mission = stackMissions[stage];
  const [choice, setChoice] = useState<number | null>(null);
  const [predicted, setPredicted] = useState(cp.step < cp.unlocked);
  const [state, setState] = useState(() =>
    screen.kind === "discover" ||
    (screen.kind === "operate" && cp.step < cp.unlocked)
      ? solvedStage(stage)
      : missionReducer(startMission(stage), {
          type: "predict",
          choice: mission.answer,
        }),
  );
  const [feedback, setFeedback] = useState("");
  if (screen.kind === "intro")
    return (
      <div className="flow-welcome">
        <Pip />
        <span className="eyebrow">The Signal Run · Stacks</span>
        <h1 id="flow-title" tabIndex={-1}>
          One opening.
          <br />A whole new way to think.
        </h1>
        <p>
          Help Pip pack a gear tube that opens only at the top. Make a
          prediction, try an action, and discover the rule.
        </p>
        <div className="flow-intro-chips">
          <span>3 experiments</span>
          <span>1 challenge</span>
          <span>6 quick questions</span>
        </div>
        <p className="flow-small">
          Take your time. Your place saves on this browser.
        </p>
      </div>
    );
  if (screen.kind === "results")
    return (
      <div className="flow-welcome flow-results">
        <Pip mood="cheer" />
        <span className="eyebrow">Signal restored</span>
        <h1 id="flow-title" tabIndex={-1}>
          You’ve got stacks.
        </h1>
        <p>
          You used Push, Pop, and Peek, handled a full tube, and answered every
          challenge and quiz question correctly.
        </p>
        <div className="flow-result-score">
          <strong>{cp.correct.filter(Boolean).length}/7</strong>
          <span>questions understood · unlimited retries</span>
        </div>
        <p>Last in, first out. That’s LIFO.</p>
        <Link className="button" href="/progress">
          See my progress
        </Link>
        <Link className="flow-next-lab" href="/learn/data-structures/queues">
          Try Queues next
        </Link>
      </div>
    );
  if (screen.kind === "question") {
    const index = screen.question!;
    const q = index === 0 ? challenge : quizzes[index - 1];
    return (
      <div className="flow-single-question">
        <div className="flow-question-buddy">
          <Pip mood={cp.correct[index] ? "cheer" : "curious"} />
          <span className="eyebrow">
            {index === 0 ? "Your challenge" : `Quiz · question ${index} of 6`}
          </span>
        </div>
        <h1 id="flow-title" tabIndex={-1}>
          {index === 0 ? "You call the next move." : "What’s clicking?"}
        </h1>
        <Question
          question={q}
          mastered={cp.correct[index]}
          onCorrect={() => onCorrect(index)}
        />
      </div>
    );
  }
  const title =
    screen.kind === "predict"
      ? mission.title
      : screen.kind === "operate"
        ? "Try it on the tube."
        : "Here’s the discovery.";
  function operate(action: Parameters<typeof missionReducer>[1]) {
    const next = missionReducer(state, action);
    setState(next);
    setFeedback(
      next.done
        ? "Mission step complete. Continue to see why it worked."
        : next.message,
    );
    if (next.done) onReady();
  }
  return (
    <div className="flow-experiment">
      <div className="flow-experiment-copy">
        <span className="eyebrow">
          {mission.chapter} ·{" "}
          {screen.kind === "predict"
            ? "Predict"
            : screen.kind === "operate"
              ? "Experiment"
              : "Discover"}
        </span>
        <h1 id="flow-title" tabIndex={-1}>
          {title}
        </h1>
        {screen.kind === "predict" ? (
          <>
            <p>
              {
                [
                  "A Map is packed. Pip needs a Torch on top.",
                  "Rope sits above Torch. Predict what comes out first.",
                  "The tube is full. Pip found a Beacon. How can you make room?",
                ][stage]
              }
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (choice === null) return;
                setPredicted(true);
                onReady();
              }}
            >
              <fieldset disabled={predicted}>
                <legend>{mission.prompt}</legend>
                {mission.options.map((option, i) => (
                  <label className="flow-choice" key={option}>
                    <input
                      type="radio"
                      name="prediction"
                      checked={choice === i}
                      onChange={() => setChoice(i)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </fieldset>
              {!predicted ? (
                <button
                  className="flow-check"
                  type="submit"
                  disabled={choice === null}
                >
                  Make my prediction
                </button>
              ) : (
                <p className="flow-feedback" role="status">
                  Prediction made. Let’s test it on the next screen.
                </p>
              )}
            </form>
          </>
        ) : screen.kind === "operate" ? (
          <>
            <p>
              <strong>Your mission:</strong> {mission.goal}.
            </p>
            <div className="flow-operation-buttons">
              {stage === 0 ? (
                <button
                  disabled={state.done}
                  type="button"
                  onClick={() =>
                    operate({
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
                    disabled={state.removed || state.done}
                    onClick={() =>
                      operate({ type: "operate", action: { type: "pop" } })
                    }
                  >
                    Pop top item
                  </button>
                  <button
                    type="button"
                    disabled={state.done}
                    onClick={() =>
                      operate({ type: "operate", action: { type: "peek" } })
                    }
                  >
                    Peek at top
                  </button>
                  {stage === 2 && (
                    <button
                      type="button"
                      disabled={state.done}
                      onClick={() =>
                        operate({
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
            <p className="flow-operation-feedback" role="status">
              {feedback ||
                (state.done
                  ? "You completed this experiment. Continue or go Back to review."
                  : "Choose an action and watch the inventory change.")}
            </p>
            <div className="flow-mini-pip">
              <Pip mood={state.done ? "cheer" : state.reaction} />
            </div>
          </>
        ) : (
          <>
            <p className="flow-discovery">{mission.discovery}</p>
            <div className="flow-rule">
              <strong>
                {stage === 0
                  ? "Push = add on top"
                  : stage === 1
                    ? "Pop removes. Peek reads."
                    : "Full means stop."}
              </strong>
              <span>
                {stage === 0
                  ? "The last item in is the first available to come out."
                  : stage === 1
                    ? "Peek does not change the size."
                    : "Pop makes room; a rejected Push changes nothing."}
              </span>
            </div>
            <div className="flow-mini-pip">
              <Pip mood="cheer" />
            </div>
          </>
        )}
      </div>
      <Inventory
        compact={screen.kind === "predict"}
        state={screen.kind === "predict" ? startMission(stage) : state}
      />
    </div>
  );
}
export function StackSession({
  quizzes,
  notes,
  sandbox,
}: {
  quizzes: readonly QuizQuestion[];
  notes: ReactNode;
  sandbox: ReactNode;
}) {
  const { data, status, store } = useProgress();
  const cp = data.lessons[SLUG]?.checkpoint ?? freshCheckpoint();
  const [mode, setMode] = useState<"lesson" | "notes" | "sandbox">("lesson");
  const [restart, setRestart] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const previous = useRef(`${cp.step}:${mode}`);
  const question = flowScreen(cp.step).question;
  const canContinue =
    cp.step < cp.unlocked ||
    ["intro", "discover"].includes(flowScreen(cp.step).kind) ||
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
    if (index === 0)
      store.result(SLUG, "stack-prediction", {
        best: 1,
        total: 1,
        complete: true,
      });
    else {
      const score = next.correct.slice(1).filter(Boolean).length;
      store.result(SLUG, "quiz", {
        best: score,
        total: 6,
        complete: score === 6,
      });
    }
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
          <strong>Stacks · The Signal Run</strong>
          <span>
            {mode === "lesson"
              ? `Step ${cp.step + 1} of ${STACK_FLOW_LAST + 1}`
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
        aria-valuemax={STACK_FLOW_LAST}
        aria-valuenow={cp.unlocked}
      >
        <span style={{ width: `${(cp.unlocked / STACK_FLOW_LAST) * 100}%` }} />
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
            <Screen
              cp={cp}
              quizzes={quizzes}
              onReady={() =>
                store.checkpoint(SLUG, {
                  ...cp,
                  unlocked: Math.max(
                    cp.unlocked,
                    Math.min(STACK_FLOW_LAST, cp.step + 1),
                  ),
                })
              }
              onCorrect={correct}
            />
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
                store.checkpoint(SLUG, freshCheckpoint());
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
            {cp.step < STACK_FLOW_LAST && (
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
