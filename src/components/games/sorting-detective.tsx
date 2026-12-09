"use client";
import { useActivity } from "@/components/progress/progress-provider";
import { Celebration } from "@/components/playground/topic-glyph";
import { useState } from "react";
import {
  detectivePoints,
  detectiveRound,
  detectiveInputs,
} from "@/lib/algorithms/sorting-detective";
import { ArraySnapshot } from "@/components/visualizers/insertion-sort-visualizer";
export function SortingDetective() {
  const { record, saved, status } = useActivity();
  const [round, setRound] = useState(0),
    [choice, setChoice] = useState<number | null>(null),
    [attempts, setAttempts] = useState(0),
    [hint, setHint] = useState(false),
    [feedback, setFeedback] = useState<null | boolean>(null),
    [score, setScore] = useState(0),
    [finished, setFinished] = useState(false);
  const puzzle = detectiveRound(round);
  function resetRound() {
    setChoice(null);
    setAttempts(0);
    setHint(false);
    setFeedback(null);
  }
  if (finished)
    return (
      <div className="detective-complete">
        <Celebration />
        <span className="eyebrow">Case closed</span>
        <h3>You followed the evidence.</h3>
        <p>
          {score} of 6 points across three traces. Each correct prediction shows
          how comparing the key tells us what happens next.
        </p>
        <button
          type="button"
          onClick={() => {
            setRound(0);
            setScore(0);
            setFinished(false);
            resetRound();
          }}
        >
          Play again
        </button>
      </div>
    );
  return (
    <div className="detective-game">
      <div className="trace-topline">
        <span className="eyebrow">
          Case {round + 1} of {detectiveInputs.length}
        </span>
        <span>{score} / 6 points</span>
      </div>
      <p className="helper-text">
        2 points on your first correct try without a hint; 1 after a hint or
        retry. Take your time.{" "}
        {status === "memory"
          ? "Saving is unavailable for this browser."
          : "Your best finished score saves on this browser."}{" "}
        {saved ? `Best: ${saved.best}/6.` : ""}
      </p>
      <ArraySnapshot step={puzzle.before} />
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (choice === null || feedback === true) return;
          const correct = choice === puzzle.correctIndex;
          setAttempts((value) => value + 1);
          setFeedback(correct);
          if (correct)
            setScore(
              (value) => value + detectivePoints(true, hint, attempts + 1),
            );
        }}
      >
        <fieldset>
          <legend>{puzzle.question}</legend>
          {puzzle.options.map((option, index) => (
            <label className="quiz-option" key={option}>
              <input
                type="radio"
                name="detective"
                value={index}
                checked={choice === index}
                disabled={feedback === true}
                onChange={() => {
                  setChoice(index);
                  setFeedback(null);
                }}
              />
              <span>{option}</span>
            </label>
          ))}
        </fieldset>
        <div className="challenge-actions">
          <button type="submit" disabled={choice === null || feedback === true}>
            Check prediction
          </button>
          <button
            type="button"
            onClick={() => setHint(true)}
            disabled={hint || feedback === true}
          >
            Show a hint
          </button>
        </div>
      </form>
      {hint && <p className="hint-box">Hint: {puzzle.hint}</p>}
      {feedback !== null && (
        <div
          role="status"
          className={`answer-feedback ${feedback ? "answer-correct" : "answer-retry"}`}
        >
          <strong>
            {feedback ? "✓ Mystery solved." : "Try another prediction."}
          </strong>
          <p>
            {feedback
              ? puzzle.explanation
              : "Look at the comparison again. Is the value in the prefix larger than the held key?"}
          </p>
        </div>
      )}
      {feedback === true && (
        <>
          <p className="helper-text">The next engine snapshot:</p>
          <ArraySnapshot step={puzzle.next} />
          <button
            type="button"
            onClick={() => {
              if (round === detectiveInputs.length - 1) {
                setFinished(true);
                record({ best: score, total: 6, complete: true });
              } else {
                setRound((value) => value + 1);
                resetRound();
              }
            }}
          >
            {round === detectiveInputs.length - 1
              ? "Finish challenge"
              : "Next case"}
          </button>
        </>
      )}
    </div>
  );
}
