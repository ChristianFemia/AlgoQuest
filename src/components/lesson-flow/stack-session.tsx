"use client";
import {
  ActionReaction,
  BoardReaction,
  type Reaction,
} from "./action-reaction";
import { FlowQuestion } from "./flow-question";
import { LessonSession } from "./lesson-session";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import type { QuizQuestion } from "@/types/lesson";
import { Pip } from "@/components/adventures/pip";
import { GearIcon } from "@/components/adventures/stack-adventure";
import {
  stackMissions,
  startMission,
  missionReducer,
  type MissionState,
} from "@/lib/algorithms/stack-mission";
import { flowScreen, type FlowCheckpoint } from "@/lib/lesson-flow/checkpoint";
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
  const [turn, setTurn] = useState(0);
  const [reaction, setReaction] = useState<Reaction>("idle");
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
        <FlowQuestion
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
    setTurn((v) => v + 1);
    setReaction(
      next.done
        ? "complete"
        : next.last?.status === "success"
          ? "success"
          : "retry",
    );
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
            <ActionReaction reaction={reaction} turn={turn}>
              {feedback ||
                (state.done
                  ? "You completed this experiment. Continue or go Back to review."
                  : "Choose an action and watch the inventory change.")}
            </ActionReaction>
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
      <BoardReaction reaction={reaction} turn={turn}>
        <Inventory
          compact={screen.kind === "predict"}
          state={screen.kind === "predict" ? startMission(stage) : state}
        />
      </BoardReaction>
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
  return (
    <LessonSession
      slug={SLUG}
      title="Stacks · The Signal Run"
      checkpointKind="stack-flow-v1"
      challengeId="stack-prediction"
      challengeCount={1}
      quizCount={6}
      notes={notes}
      sandbox={sandbox}
      render={(props) => <Screen {...props} quizzes={quizzes} />}
    />
  );
}
