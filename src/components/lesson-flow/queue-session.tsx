"use client";
import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import type { QuizQuestion } from "@/types/lesson";
import {
  ActionReaction,
  BoardReaction,
  type Reaction,
} from "./action-reaction";
import { LessonSession } from "./lesson-session";
import { FlowQuestion } from "./flow-question";
import { Pip } from "@/components/adventures/pip";
import {
  createAdventure,
  type Frame,
  type Chapter,
} from "@/lib/adventures/missions";
import { queueChallenges } from "@/lib/algorithms/queue-challenges";
import { flowScreen, type FlowCheckpoint } from "@/lib/lesson-flow/checkpoint";
import { useLayoutMotion } from "@/hooks/use-layout-motion";
function DispatchBoard({ frame }: { frame: Frame }) {
  const motion = useLayoutMotion<HTMLDivElement>(
    frame.tokens.map((t) => `${t.id}:${t.caption}`).join("|"),
  );
  return (
    <div className="flow-dispatch">
      <span className="eyebrow">Dispatch slots · FIFO</span>
      <div className="flow-dispatch-stats">
        {frame.stats.slice(0, 2).map((stat) => (
          <span key={stat}>{stat}</span>
        ))}
      </div>
      <div
        ref={motion}
        className="flow-dispatch-slots"
        role="list"
        aria-label="Physical queue slots"
      >
        {frame.tokens.map((t) => (
          <div
            key={t.id}
            data-motion-id={t.id}
            role="listitem"
            className={`dispatch-slot ${t.state === "active" ? "dispatch-active" : ""}`}
          >
            <strong>{t.label}</strong>
            <small>{t.caption}</small>
          </div>
        ))}
      </div>
      <p>Head serves next. Tail marks the next insertion slot.</p>
    </div>
  );
}
function Operation({
  chapter,
  cleared,
  onReady,
}: {
  chapter: Chapter;
  cleared: boolean;
  onReady: () => void;
}) {
  const [index, setIndex] = useState(cleared ? chapter.frames.length - 1 : 0);
  const [message, setMessage] = useState("");
  const [turn, setTurn] = useState(0);
  const [reaction, setReaction] = useState<Reaction>("idle");
  const done = index === chapter.frames.length - 1;
  const actions = [
    ...new Set([
      ...chapter.frames.slice(1).map((f) => f.action),
      "Peek at front",
      "Dispatch front parcel",
    ]),
  ];
  function act(action: string) {
    if (done) return;
    setTurn((v) => v + 1);
    const next = chapter.frames[index + 1];
    if (action !== next.action) {
      setReaction("retry");
      setMessage(`That is not the next mission step. ${chapter.hint}`);
      return;
    }
    setReaction(
      index + 1 === chapter.frames.length - 1 ? "complete" : "success",
    );
    setIndex(index + 1);
    setMessage(next.message);
    if (index + 1 === chapter.frames.length - 1) onReady();
  }
  return (
    <div className="flow-experiment">
      <div className="flow-experiment-copy">
        <span className="eyebrow">Cloud Courier · experiment</span>
        <h1 id="flow-title" tabIndex={-1}>
          Run the dispatch desk.
        </h1>
        <p>{chapter.intro}</p>
        <div className="flow-operation-buttons">
          {actions.map((action) => (
            <button
              disabled={done}
              type="button"
              key={action}
              onClick={() => act(action)}
            >
              {action}
            </button>
          ))}
        </div>
        <ActionReaction reaction={reaction} turn={turn}>
          {message ||
            (done
              ? "Experiment complete. Continue to discover the rule."
              : "Choose the next operation in this mission.")}
        </ActionReaction>
        <p className="flow-small">
          {done
            ? "Ready to continue."
            : `Next mission step: ${chapter.frames[index + 1].action}`}
        </p>
      </div>
      <BoardReaction reaction={reaction} turn={turn}>
        <DispatchBoard frame={chapter.frames[index]} />
      </BoardReaction>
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
  const adventure = useMemo(() => createAdventure("queue"), []);
  const screen = flowScreen(cp.step, "queue-flow-v1");
  const chapter = adventure.chapters[screen.stage ?? 0];
  const [choice, setChoice] = useState<number | null>(null);
  const [predicted, setPredicted] = useState(cp.step < cp.unlocked);
  if (screen.kind === "intro")
    return (
      <div className="flow-welcome">
        <Pip />
        <span className="eyebrow">Cloud Courier · Queues</span>
        <h1 id="flow-title" tabIndex={-1}>
          First to arrive.
          <br />
          First to fly.
        </h1>
        <p>
          Help Pip run a floating delivery desk. Add parcels at the back and
          serve them from the front.
        </p>
        <div className="flow-intro-chips">
          <span>3 experiments</span>
          <span>2 challenges</span>
          <span>6 quick questions</span>
        </div>
        <p className="flow-small">
          One activity at a time. Your place saves on this browser.
        </p>
      </div>
    );
  if (screen.kind === "results")
    return (
      <div className="flow-welcome flow-results">
        <Pip mood="cheer" />
        <span className="eyebrow">Deliveries complete</span>
        <h1 id="flow-title" tabIndex={-1}>
          You’ve got queues.
        </h1>
        <p>
          You dispatched the oldest parcel, enqueued new arrivals, and tested
          Peek and underflow.
        </p>
        <div className="flow-result-score">
          <strong>{cp.correct.filter(Boolean).length}/8</strong>
          <span>questions understood · unlimited retries</span>
        </div>
        <p>First in, first out. That’s FIFO.</p>
        <Link className="button" href="/progress">
          See my progress
        </Link>
        <Link
          className="flow-next-lab"
          href="/learn/data-structures/circular-queues"
        >
          Try Circular Queues next
        </Link>
      </div>
    );
  if (screen.kind === "question") {
    const index = screen.question!;
    const q = index < 2 ? queueChallenges(false)[index] : quizzes[index - 2];
    return (
      <div className="flow-single-question">
        <div className="flow-question-buddy">
          <Pip mood={cp.correct[index] ? "cheer" : "curious"} />
          <span className="eyebrow">
            {index < 2
              ? `Challenge ${index + 1} of 2`
              : `Quiz · question ${index - 1} of 6`}
          </span>
        </div>
        <h1 id="flow-title" tabIndex={-1}>
          {index < 2 ? "Who gets served next?" : "What’s clicking?"}
        </h1>
        <FlowQuestion
          question={q}
          mastered={cp.correct[index]}
          onCorrect={() => onCorrect(index)}
        />
      </div>
    );
  }
  if (screen.kind === "operate")
    return (
      <Operation
        chapter={chapter}
        cleared={cp.step < cp.unlocked}
        onReady={onReady}
      />
    );
  return (
    <div className="flow-experiment">
      <div className="flow-experiment-copy">
        <span className="eyebrow">
          Cloud Courier · {screen.kind === "predict" ? "Predict" : "Discover"}
        </span>
        <h1 id="flow-title" tabIndex={-1}>
          {screen.kind === "predict" ? chapter.title : "Here’s the discovery."}
        </h1>
        {screen.kind === "predict" ? (
          <>
            <p>{chapter.intro}</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (choice === null) return;
                setPredicted(true);
                onReady();
              }}
            >
              <fieldset disabled={predicted}>
                <legend>{chapter.prompt}</legend>
                {chapter.options.map((option, i) => (
                  <label className="flow-choice" key={option}>
                    <input
                      type="radio"
                      name="queue-prediction"
                      checked={choice === i}
                      onChange={() => setChoice(i)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </fieldset>
              {predicted ? (
                <p className="flow-feedback" role="status">
                  Prediction made. Let’s test the FIFO rule.
                </p>
              ) : (
                <button
                  className="flow-check"
                  disabled={choice === null}
                  type="submit"
                >
                  Make my prediction
                </button>
              )}
            </form>
          </>
        ) : (
          <>
            <p className="flow-discovery">{chapter.discovery}</p>
            <div className="flow-rule">
              <strong>
                {
                  [
                    "Dequeue serves the front",
                    "Enqueue joins the back",
                    "Peek reads. Dequeue removes.",
                  ][screen.stage ?? 0]
                }
              </strong>
              <span>FIFO preserves arrival order.</span>
            </div>
            <div className="flow-mini-pip">
              <Pip mood="cheer" />
            </div>
          </>
        )}
      </div>
      <DispatchBoard
        frame={
          screen.kind === "predict" ? chapter.frames[0] : chapter.frames.at(-1)!
        }
      />
    </div>
  );
}
export function QueueSession({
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
      slug="data-structures/queues"
      title="Queues · Cloud Courier"
      checkpointKind="queue-flow-v1"
      challengeId="queue-rescue"
      challengeCount={2}
      quizCount={6}
      notes={notes}
      sandbox={sandbox}
      render={(props) => <Screen {...props} quizzes={quizzes} />}
    />
  );
}
