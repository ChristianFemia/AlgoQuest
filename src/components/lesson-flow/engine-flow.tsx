import type { LessonDefinition } from "@/types/lesson";
import type { EngineKind } from "@/lib/lesson-flow/engine-lessons";
import { EngineSession } from "./engine-session";
import { InsertionSortVisualizer } from "@/components/visualizers/insertion-sort-visualizer";
import { CircularQueueVisualizer } from "@/components/visualizers/queue-visualizer";
import {
  BinarySearchVisualizer,
  MergeSortVisualizer,
} from "@/components/visualizers/search-merge-visualizer";
import {
  LinearSearchVisualizer,
  HashTableVisualizer,
} from "@/components/visualizers/linear-hash-visualizer";
import { InsertionSortAnalysis } from "@/components/lessons/insertion-sort-analysis";
import { QueueAnalysis } from "@/components/lessons/queue-analysis";
import { SearchMergeAnalysis } from "@/components/lessons/search-merge-analysis";
import { LinearHashAnalysis } from "@/components/lessons/linear-hash-analysis";
const visualizers = {
  "insertion-sort": InsertionSortVisualizer,
  "circular-queue": CircularQueueVisualizer,
  "binary-search": BinarySearchVisualizer,
  "merge-sort": MergeSortVisualizer,
  "linear-search": LinearSearchVisualizer,
  "hash-table": HashTableVisualizer,
};
const analyses = {
  "insertion-sort": InsertionSortAnalysis,
  "circular-queue": QueueAnalysis,
  "binary-search": SearchMergeAnalysis,
  "merge-sort": SearchMergeAnalysis,
  "linear-search": LinearHashAnalysis,
  "hash-table": LinearHashAnalysis,
};
export function EngineFlow({ lesson }: { lesson: LessonDefinition }) {
  const kind = lesson.visualizer as EngineKind;
  const Visualizer = visualizers[kind];
  const Analysis = analyses[kind];
  return (
    <EngineSession
      key={lesson.slug}
      kind={kind}
      title={lesson.title}
      slug={lesson.slug}
      challengeId={lesson.challenges[0].id}
      quizzes={lesson.quizzes}
      notes={
        <>
          <h1 id="flow-title" tabIndex={-1}>
            {lesson.title} field notes
          </h1>
          {lesson.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.explanation}</p>
              {section.example && (
                <div className="worked-example">{section.example}</div>
              )}
              <ul>
                {section.terminology.map((term) => (
                  <li key={term}>{term}</li>
                ))}
              </ul>
            </section>
          ))}
          <Analysis lesson={lesson} />
        </>
      }
      sandbox={
        <>
          <h1 id="flow-title" tabIndex={-1}>
            Try your own {lesson.title.toLowerCase()}
          </h1>
          <p>
            Experiment freely. Your guided lesson keeps its saved checkpoint.
          </p>
          <Visualizer pseudocode={lesson.algorithm!.pseudocode} />
        </>
      }
    />
  );
}
