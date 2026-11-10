"use client";
import { useState } from "react";
import type { QuizQuestion } from "@/types/lesson";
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
                  <label className="quiz-option" key={option}>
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
                    <span>{option}</span>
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
                    <strong>
                      {result.correct
                        ? "✓ That’s right."
                        : "Let’s work through it."}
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
    </div>
  );
}
