"use client";
import { useState } from "react";
import type { QuizQuestion } from "@/types/lesson";
import { Celebration } from "@/components/playground/topic-glyph";
import { gradeAnswer } from "@/lib/quiz";
export function LessonQuiz({
  questions,
}: {
  questions: readonly QuizQuestion[];
}) {
  const [choices, setChoices] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<Record<string, number>>({});
  const answered = questions.filter(
    (question) => submitted[question.id] !== undefined,
  );
  const correct = answered.filter(
    (question) => gradeAnswer(question, submitted[question.id]).correct,
  ).length;
  return (
    <div className="lesson-quiz">
      <p className="quiz-summary" role="status">
        {answered.length} of {questions.length} checked · {correct} correct.
        Answers stay on this page only.
      </p>
      <div
        className="quiz-progress"
        role="progressbar"
        aria-label="Questions checked"
        aria-valuemin={0}
        aria-valuemax={questions.length}
        aria-valuenow={answered.length}
      >
        <span
          style={{ width: `${(answered.length / questions.length) * 100}%` }}
        />
      </div>
      <div className="question-grid">
        {questions.map((question, index) => {
          const selected = choices[question.id];
          const answer = submitted[question.id];
          const result =
            answer !== undefined ? gradeAnswer(question, answer) : null;
          return (
            <form
              key={question.id}
              className="quiz-card"
              onSubmit={(event) => {
                event.preventDefault();
                if (selected !== undefined)
                  setSubmitted((previous) => ({
                    ...previous,
                    [question.id]: selected,
                  }));
              }}
            >
              <fieldset>
                <legend>
                  <span className="eyebrow">Question {index + 1}</span>
                  {question.prompt}
                </legend>
                {question.options.map((option, optionIndex) => (
                  <label
                    className={`quiz-option ${result && optionIndex === question.correctIndex ? "option-correct" : ""} ${result && !result.correct && optionIndex === selected ? "option-selected-miss" : ""}`}
                    key={option}
                  >
                    <input
                      type="radio"
                      name={question.id}
                      value={optionIndex}
                      checked={selected === optionIndex}
                      disabled={!!result}
                      onChange={() =>
                        setChoices((previous) => ({
                          ...previous,
                          [question.id]: optionIndex,
                        }))
                      }
                    />
                    <span>
                      {option}
                      {result && optionIndex === question.correctIndex && (
                        <small className="option-note">Correct choice</small>
                      )}
                      {result &&
                        !result.correct &&
                        optionIndex === selected && (
                          <small className="option-note">Your pick</small>
                        )}
                    </span>
                  </label>
                ))}
              </fieldset>
              {!result ? (
                <button type="submit" disabled={selected === undefined}>
                  Check answer
                </button>
              ) : (
                <>
                  <div
                    role="status"
                    className={`answer-feedback ${result.correct ? "answer-correct" : "answer-retry"}`}
                  >
                    {result.correct && <Celebration />}
                    <strong>
                      {result.correct
                        ? "✓ You nailed it."
                        : "Not quite. Here’s why."}
                    </strong>
                    <p>
                      {!result.correct && (
                        <>
                          Correct answer:{" "}
                          {question.options[question.correctIndex]}.{" "}
                        </>
                      )}
                      {result.explanation}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted((previous) => {
                        const next = { ...previous };
                        delete next[question.id];
                        return next;
                      });
                      setChoices((previous) => {
                        const next = { ...previous };
                        delete next[question.id];
                        return next;
                      });
                    }}
                  >
                    Try this question again
                  </button>
                </>
              )}
            </form>
          );
        })}
      </div>
      {correct === questions.length && questions.length > 0 && (
        <div className="quiz-complete" role="status">
          <Celebration />
          <h3>
            {questions.length === 1
              ? "That’s the move."
              : "Look at that. It’s clicking."}
          </h3>
          <p>
            Every answer is correct. Try a different input in the lab, or take
            on another module.
          </p>
        </div>
      )}
    </div>
  );
}
