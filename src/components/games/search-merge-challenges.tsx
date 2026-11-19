import { LessonQuiz } from "@/components/lessons/lesson-quiz";
import {
  searchChallenges,
  mergeChallenges,
} from "@/lib/algorithms/search-merge-challenges";
export function SearchTreasureHunt() {
  return (
    <>
      <details className="worked-example">
        <summary>Need a hint?</summary>
        <p>
          Compare the target with the midpoint value. Sorted order tells you
          which half cannot contain the target.
        </p>
      </details>
      <LessonQuiz questions={searchChallenges()} />
    </>
  );
}
export function MergeBuilder() {
  return (
    <>
      <details className="worked-example">
        <summary>Need a hint?</summary>
        <p>
          Inspect only the first remaining value from each sorted run. Take the
          smaller; on equality take the left occurrence.
        </p>
      </details>
      <LessonQuiz questions={mergeChallenges()} />
    </>
  );
}
