import { LessonQuiz } from "@/components/lessons/lesson-quiz";
import { queueChallenges } from "@/lib/algorithms/queue-challenges";
function Challenge({ circular }: { circular: boolean }) {
  return (
    <>
      <details className="worked-example">
        <summary>Need a hint?</summary>
        <p>
          {circular
            ? "Track Head, Tail (next insertion), and size separately. Equal indices alone do not tell you whether a queue is full."
            : "Serve the job that has waited longest. New jobs join at the back; Peek does not remove them."}
        </p>
      </details>
      <LessonQuiz questions={queueChallenges(circular)} />
    </>
  );
}
export function QueueRescue() {
  return <Challenge circular={false} />;
}
export function CircularQueueChallenge() {
  return <Challenge circular />;
}
