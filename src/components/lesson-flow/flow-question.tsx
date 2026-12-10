"use client";
import { useState } from "react";
import type { QuizQuestion } from "@/types/lesson";
export function FlowQuestion({
  question,
  onCorrect,
  mastered,
  onAttempt,
}: {
  question: QuizQuestion;
  onCorrect: () => void;
  mastered: boolean;
  onAttempt?: (correct: boolean) => void;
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
          onAttempt?.(correct);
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
