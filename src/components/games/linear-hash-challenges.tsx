import { LessonQuiz } from "@/components/lessons/lesson-quiz";
import {
  scanChallenges,
  collisionChallenges,
} from "@/lib/algorithms/linear-hash-challenges";
export function ScanDetective() {
  return (
    <>
      <details className="worked-example">
        <summary>Need a hint?</summary>
        <p>
          Start at index zero. Count each value comparison, including the first
          match. Stop there.
        </p>
      </details>
      <LessonQuiz questions={scanChallenges()} />
    </>
  );
}
export function CollisionLab() {
  return (
    <>
      <details className="worked-example">
        <summary>Need a hint?</summary>
        <p>
          Find the remainder first. Probing moves to the next bucket and wraps;
          chaining stays in the home bucket.
        </p>
      </details>
      <LessonQuiz questions={collisionChallenges()} />
    </>
  );
}
