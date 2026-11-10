import type { QuizQuestion } from "../types/lesson";
export function gradeAnswer(
  question: QuizQuestion,
  selected: number,
): { correct: boolean; explanation: string } {
  if (
    !Number.isInteger(selected) ||
    selected < 0 ||
    selected >= question.options.length
  )
    throw new RangeError("Select an available answer.");
  return {
    correct: selected === question.correctIndex,
    explanation: question.explanation,
  };
}
