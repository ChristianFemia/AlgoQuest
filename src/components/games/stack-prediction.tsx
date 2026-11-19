import { LessonQuiz } from "@/components/lessons/lesson-quiz";
import { stackStep } from "@/lib/algorithms/stack";

const cards = ["Map", "Key", "Torch"];
const afterPop = stackStep(cards, { type: "pop" });
const afterPush = stackStep(afterPop.items, { type: "push", value: "Coin" });
const answer = stackStep(afterPush.items, { type: "peek" }).value;
const options = ["Map", "Torch", "Coin"];

export function StackPrediction() {
  return (
    <>
      <details className="worked-example">
        <summary>Need a hint?</summary>
        <p>
          Keep track of the top card after each action. Peek only reads the top.
        </p>
      </details>
      <LessonQuiz
        questions={[
          {
            id: "stack-prediction",
            prompt:
              "From bottom to top, your stack holds Map, Key, Torch. Pop once, then push Coin. What does Peek return?",
            options,
            correctIndex: options.findIndex((option) => option === answer),
            explanation:
              "Pop removes Torch, then Push puts Coin above Key. Peek reads Coin without removing it.",
          },
        ]}
      />
    </>
  );
}
