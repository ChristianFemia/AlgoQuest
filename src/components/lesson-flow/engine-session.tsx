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
import { AdventureBoard } from "@/components/adventures/lesson-adventure";
import {
  createAdventure,
  type Adventure,
  type Chapter,
  type Frame,
} from "@/lib/adventures/missions";
import {
  engineChallenges,
  operationChoices,
  nextLessons,
  type EngineKind,
} from "@/lib/lesson-flow/engine-lessons";
import { flowScreen, type FlowCheckpoint } from "@/lib/lesson-flow/checkpoint";
import { flowKinds } from "@/content/flow-meta";
import { detectiveRound } from "@/lib/algorithms/sorting-detective";
import { insertionView } from "@/lib/algorithms/insertion-view";
type ScreenProps = {
  cp: FlowCheckpoint;
  onReady: () => void;
  onCorrect: (index: number) => void;
  onAssisted: (index: number) => void;
};
function MissionBoard({
  adventure,
  frame,
}: {
  adventure: Adventure;
  frame: Frame;
}) {
  return (
    <div className={`flow-engine-board engine-board-${adventure.kind}`}>
      <span className="eyebrow">{adventure.board}</span>
      <div className="flow-engine-stats">
        {frame.stats.map((stat) => (
          <span key={stat}>{stat}</span>
        ))}
      </div>
      <AdventureBoard frame={frame} kind={adventure.kind} />
    </div>
  );
}
function Experiment({
  adventure,
  chapter,
  cleared,
  onReady,
}: {
  adventure: Adventure;
  chapter: Chapter;
  cleared: boolean;
  onReady: () => void;
}) {
  const [index, setIndex] = useState(cleared ? chapter.frames.length - 1 : 0);
  const [retry, setRetry] = useState(false);
  const [turn, setTurn] = useState(0);
  const [reaction, setReaction] = useState<Reaction>("idle");
  const [hint, setHint] = useState(false);
  const done = index === chapter.frames.length - 1;
  const frame = chapter.frames[index];
  function act(action: string) {
    if (done) return;
    setTurn((v) => v + 1);
    if (action !== chapter.frames[index + 1].action) {
      setRetry(true);
      setReaction("retry");
      return;
    }
    setReaction(
      index + 1 === chapter.frames.length - 1 ? "complete" : "success",
    );
    setIndex(index + 1);
    setRetry(false);
    if (index + 1 === chapter.frames.length - 1) onReady();
  }
  return (
    <div className="flow-experiment flow-engine-experiment">
      <div className="flow-experiment-copy">
        <span className="eyebrow">{adventure.name} · Experiment</span>
        <h1 id="flow-title" tabIndex={-1}>
          {chapter.title}
        </h1>
        <p className="flow-small">
          Engine step {index + 1} of {chapter.frames.length}
        </p>
        <ActionReaction reaction={reaction} turn={turn}>
          {retry
            ? `That does not match the next step. ${chapter.hint} The data has not changed.`
            : frame.message}
        </ActionReaction>
        <div className="flow-operation-buttons">
          {operationChoices(adventure, chapter, index).map((action) => (
            <button key={action} type="button" onClick={() => act(action)}>
              {action}
            </button>
          ))}
        </div>
        {done ? (
          <p className="flow-feedback">
            Experiment complete. Continue to see the discovery.
          </p>
        ) : (
          <div className="flow-engine-tools">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => {
                setIndex(index - 1);
                setRetry(false);
                setReaction("idle");
                setTurn((v) => v + 1);
              }}
            >
              Rewind one step
            </button>
            <button
              type="button"
              aria-expanded={hint}
              onClick={() => setHint((v) => !v)}
            >
              {hint ? "Hide hint" : "Need a hint?"}
            </button>
          </div>
        )}
        {hint && !done && (
          <p className="flow-hint">
            {chapter.hint}
            <br />
            <strong>Next action:</strong> {chapter.frames[index + 1].action}
          </p>
        )}
      </div>
      <BoardReaction reaction={reaction} turn={turn}>
        <MissionBoard adventure={adventure} frame={frame} />
      </BoardReaction>
    </div>
  );
}
function DetectiveQuestion({
  question,
  index,
  cp,
  onCorrect,
  onAssisted,
}: {
  question: QuizQuestion;
  index: number;
  cp: FlowCheckpoint;
  onCorrect: () => void;
  onAssisted: () => void;
}) {
  const [hint, setHint] = useState(false);
  const puzzle = detectiveRound(index);
  const view = insertionView(puzzle.before);
  return (
    <div className="flow-detective">
      <div className="flow-case-data" aria-label="Case array with held key">
        <div>
          {puzzle.before.values.map((value, i) => (
            <span key={i}>
              <strong>{i === view.gap ? "—" : value}</strong>
              <small>
                index {i}
                {i === view.gap ? " · gap" : ""}
              </small>
            </span>
          ))}
        </div>
        <p>
          Held key: <strong>{view.key}</strong>
        </p>
      </div>
      <p className="flow-small">
        2 points on a first correct try; 1 after a hint or retry.{" "}
        {cp.correct[index]
          ? `Saved case: ${cp.challengePoints![index]}/2.`
          : cp.assisted![index]
            ? "This case is worth 1 point."
            : "This case is worth 2 points."}
      </p>
      <FlowQuestion
        question={question}
        mastered={cp.correct[index]}
        onCorrect={onCorrect}
        onAttempt={(correct) => {
          if (!correct) onAssisted();
        }}
      />
      <button
        className="flow-hint-button"
        type="button"
        aria-expanded={hint}
        onClick={() => {
          setHint((v) => !v);
          if (!hint) onAssisted();
        }}
      >
        {" "}
        {hint ? "Hide hint" : "Show a hint"}
      </button>
      {hint && <p className="flow-hint">{puzzle.hint}</p>}
    </div>
  );
}
function Screen({
  kind,
  title,
  quizzes,
  cp,
  onReady,
  onCorrect,
  onAssisted,
}: ScreenProps & {
  kind: EngineKind;
  title: string;
  quizzes: readonly QuizQuestion[];
}) {
  const adventure = useMemo(() => createAdventure(kind), [kind]);
  const challenges = useMemo(() => engineChallenges(kind), [kind]);
  const screen = flowScreen(cp.step, flowKinds[kind]);
  const chapter = adventure.chapters[screen.stage ?? 0];
  const [choice, setChoice] = useState<number | null>(null);
  const [predicted, setPredicted] = useState(cp.step < cp.unlocked);
  if (screen.kind === "intro")
    return (
      <div className="flow-welcome">
        <Pip />
        <span className="eyebrow">
          {adventure.name} · {title}
        </span>
        <h1 id="flow-title" tabIndex={-1}>
          {adventure.tagline}
        </h1>
        <p>
          Join Pip for three short missions. Predict what will happen, choose
          algorithm actions, and discover why they work.
        </p>
        <div className="flow-intro-chips">
          <span>3 experiments</span>
          <span>{challenges.length} challenges</span>
          <span>{quizzes.length} quick questions</span>
        </div>
        <p className="flow-small">
          One activity at a time. Your place saves on this browser.
        </p>
      </div>
    );
  if (screen.kind === "results") {
    const next = nextLessons[kind];
    return (
      <div className="flow-welcome flow-results">
        <Pip mood="cheer" />
        <span className="eyebrow">Mission complete</span>
        <h1 id="flow-title" tabIndex={-1}>
          You’ve got {title.toLowerCase()}.
        </h1>
        <p>{adventure.ending}</p>
        <div className="flow-result-score">
          <strong>
            {cp.correct.filter(Boolean).length}/{cp.correct.length}
          </strong>
          <span>questions understood · unlimited retries</span>
        </div>
        {kind === "insertion-sort" && (
          <p>
            Sorting Detective: {cp.challengePoints!.reduce((a, b) => a + b, 0)}
            /6 points.
          </p>
        )}
        <Link className="button" href="/progress">
          See my progress
        </Link>
        <Link className="flow-next-lab" href={next.href}>
          {next.label}
        </Link>
      </div>
    );
  }
  if (screen.kind === "question") {
    const index = screen.question!;
    const challenge = index < challenges.length;
    const question = challenge
      ? challenges[index]
      : quizzes[index - challenges.length];
    return (
      <div className="flow-single-question">
        <div className="flow-question-buddy">
          <Pip mood={cp.correct[index] ? "cheer" : "curious"} />
          <span className="eyebrow">
            {challenge
              ? `Challenge ${index + 1} of ${challenges.length}`
              : `Quiz · question ${index - challenges.length + 1} of ${quizzes.length}`}
          </span>
        </div>
        <h1 id="flow-title" tabIndex={-1}>
          {kind === "insertion-sort" && challenge
            ? `Sorting Detective · case ${index + 1}`
            : challenge
              ? "You call the next move."
              : "What’s clicking?"}
        </h1>
        {kind === "insertion-sort" && challenge ? (
          <DetectiveQuestion
            question={question}
            index={index}
            cp={cp}
            onCorrect={() => onCorrect(index)}
            onAssisted={() => onAssisted(index)}
          />
        ) : (
          <FlowQuestion
            question={question}
            mastered={cp.correct[index]}
            onCorrect={() => onCorrect(index)}
          />
        )}
      </div>
    );
  }
  if (screen.kind === "operate")
    return (
      <Experiment
        adventure={adventure}
        chapter={chapter}
        cleared={cp.step < cp.unlocked}
        onReady={onReady}
      />
    );
  return (
    <div className="flow-experiment flow-engine-experiment">
      <div className="flow-experiment-copy">
        <span className="eyebrow">
          {adventure.name} ·{" "}
          {screen.kind === "predict" ? "Predict" : "Discover"}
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
                  <label key={option} className="flow-choice">
                    <input
                      type="radio"
                      name="mission-prediction"
                      checked={choice === i}
                      onChange={() => setChoice(i)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </fieldset>
              {predicted ? (
                <p className="flow-feedback" role="status">
                  Prediction made. Let’s test it on the next screen.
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
            <div className="flow-mini-pip">
              <Pip mood="cheer" />
            </div>
          </>
        )}
      </div>
      <MissionBoard
        adventure={adventure}
        frame={
          screen.kind === "predict" ? chapter.frames[0] : chapter.frames.at(-1)!
        }
      />
    </div>
  );
}
export function EngineSession({
  kind,
  title,
  slug,
  challengeId,
  quizzes,
  notes,
  sandbox,
}: {
  kind: EngineKind;
  title: string;
  slug: string;
  challengeId: string;
  quizzes: readonly QuizQuestion[];
  notes: ReactNode;
  sandbox: ReactNode;
}) {
  const count = engineChallenges(kind).length;
  return (
    <LessonSession
      key={slug}
      slug={slug}
      title={`${title} · ${createAdventure(kind).name}`}
      checkpointKind={flowKinds[kind]}
      challengeId={challengeId}
      challengeCount={count}
      quizCount={quizzes.length}
      notes={notes}
      sandbox={sandbox}
      render={(props) => (
        <Screen {...props} kind={kind} title={title} quizzes={quizzes} />
      )}
    />
  );
}
