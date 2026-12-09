import { adventureMeta } from "@/content/adventure-meta";
import { LessonAdventure } from "@/components/adventures/lesson-adventure";
import type { AdventureKind } from "@/lib/adventures/missions";
import { StackAdventure } from "@/components/adventures/stack-adventure";
import { Pip } from "@/components/adventures/pip";
import {
  ActivityScope,
  LessonVisit,
} from "@/components/progress/progress-provider";
import {
  LinearSearchVisualizer,
  HashTableVisualizer,
} from "@/components/visualizers/linear-hash-visualizer";
import {
  ScanDetective,
  CollisionLab,
} from "@/components/games/linear-hash-challenges";
import { LinearHashAnalysis } from "./linear-hash-analysis";
import {
  BinarySearchVisualizer,
  MergeSortVisualizer,
} from "@/components/visualizers/search-merge-visualizer";
import {
  SearchTreasureHunt,
  MergeBuilder,
} from "@/components/games/search-merge-challenges";
import { SearchMergeAnalysis } from "./search-merge-analysis";
import {
  QueueVisualizer,
  CircularQueueVisualizer,
} from "@/components/visualizers/queue-visualizer";
import {
  QueueRescue,
  CircularQueueChallenge,
} from "@/components/games/queue-rescue";
import { QueueAnalysis } from "./queue-analysis";
import { StackVisualizer } from "@/components/visualizers/stack-visualizer";
import { StackPrediction } from "@/components/games/stack-prediction";
import { StackAnalysis } from "./stack-analysis";
import Link from "next/link";
import type { LessonDefinition } from "@/types/lesson";
import { InsertionSortVisualizer } from "@/components/visualizers/insertion-sort-visualizer";
import { SortingDetective } from "@/components/games/sorting-detective";
import { InsertionSortAnalysis } from "./insertion-sort-analysis";
import { LessonQuiz } from "./lesson-quiz";
// Explicit trusted component registries. Lesson text cannot execute source code.
const visualizers = {
  "insertion-sort": InsertionSortVisualizer,
  stack: StackVisualizer,
  queue: QueueVisualizer,
  "circular-queue": CircularQueueVisualizer,
  "binary-search": BinarySearchVisualizer,
  "merge-sort": MergeSortVisualizer,
  "linear-search": LinearSearchVisualizer,
  "hash-table": HashTableVisualizer,
};
const analyses = {
  "insertion-sort": InsertionSortAnalysis,
  stack: StackAnalysis,
  queue: QueueAnalysis,
  "circular-queue": QueueAnalysis,
  "binary-search": SearchMergeAnalysis,
  "merge-sort": SearchMergeAnalysis,
  "linear-search": LinearHashAnalysis,
  "hash-table": LinearHashAnalysis,
};
const games = {
  "sorting-detective": SortingDetective,
  "stack-prediction": StackPrediction,
  "queue-rescue": QueueRescue,
  "circular-queue-challenge": CircularQueueChallenge,
  "search-treasure-hunt": SearchTreasureHunt,
  "merge-builder": MergeBuilder,
  "scan-detective": ScanDetective,
  "collision-lab": CollisionLab,
};
export function LessonTemplate({ lesson }: { lesson: LessonDefinition }) {
  const Visualizer =
    lesson.visualizer && lesson.visualizer in visualizers
      ? visualizers[lesson.visualizer as keyof typeof visualizers]
      : null;
  const Analysis =
    lesson.visualizer && lesson.visualizer in analyses
      ? analyses[lesson.visualizer as keyof typeof analyses]
      : null;
  return (
    <main id="main" className={`lesson-page topic-${lesson.visualizer}`}>
      <LessonVisit slug={lesson.slug} />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/learn">Learning path</Link>
        <span aria-hidden="true">/</span>
        <span>{lesson.title}</span>
      </nav>
      <header className="lesson-hero">
        <div className="lesson-mascot" aria-hidden="true">
          <Pip />
        </div>
        <div className="eyebrow">
          {lesson.tags[0]} · {lesson.estimatedMinutes} min · Beginner-friendly
        </div>
        <h1>
          {lesson.title}.<br />
          <span>
            {lesson.visualizer
              ? adventureMeta[lesson.visualizer].tagline
              : "One step at a time."}
          </span>
        </h1>
        <p className="page-intro">
          {lesson.title}: {lesson.summary}
        </p>
        <nav className="lesson-jumps" aria-label="On this page">
          <a href="#mission">Start the adventure</a>
          <a href="#understand">Field notes</a>
          <a href="#experiment">Try it</a>
          <a href="#challenge">Challenge</a>
          <a href="#quiz">Quiz</a>
          <a href="#analysis">Go deeper</a>
        </nav>
      </header>
      {lesson.visualizer && (
        <section id="mission" aria-label={`${lesson.title} guided adventure`}>
          {lesson.visualizer === "stack" ? (
            <StackAdventure />
          ) : (
            <LessonAdventure
              key={lesson.slug}
              kind={lesson.visualizer as AdventureKind}
            />
          )}
        </section>
      )}
      <div className="learning-goals">
        <div>
          <div className="eyebrow">By the end, you can…</div>
          <ul>
            {lesson.learningObjectives.map((objective) => (
              <li key={objective}>{objective}</li>
            ))}
          </ul>
        </div>
        <div>
          <div className="eyebrow">Before you start</div>
          <p>{lesson.prerequisites.join(". ")}.</p>
          <p>New words? The examples below explain each one.</p>
        </div>
      </div>
      <section id="understand" className="lesson-section">
        <div className="eyebrow">01 / Learn the idea</div>
        {lesson.sections.map((section) => (
          <div className="explanation-block" key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.explanation}</p>
            {section.example && (
              <div className="worked-example">
                <span className="eyebrow">Work through it</span>
                <p>{section.example}</p>
              </div>
            )}
            <ul className="terminology">
              {section.terminology.map((term) => (
                <li key={term}>{term}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <section id="experiment" className="lesson-section">
        <div className="eyebrow">02 / Watch, then try</div>
        <h2>Make the next step make sense.</h2>
        <p className="lesson-intro">
          {lesson.visualizer === "stack"
            ? "Push a few labelled cards, then try Peek and Pop. Watch which card stays on top."
            : lesson.visualizer === "queue" ||
                lesson.visualizer === "circular-queue"
              ? "Enqueue a few labelled jobs, then Peek and Dequeue. Use the state history to revisit each action."
              : "Start with Next to inspect one action at a time. Try a new input and watch the same rules work on different values."}
        </p>
        {Visualizer && lesson.algorithm && (
          <Visualizer pseudocode={lesson.algorithm.pseudocode} />
        )}
      </section>
      <section id="challenge" className="lesson-section">
        <div className="eyebrow">03 / Try a challenge</div>
        <h2>You call the next move.</h2>
        <p className="lesson-intro">
          Use the ideas you’ve learned to predict what happens next.
        </p>
        {lesson.challenges.map((challenge) => {
          const Game =
            challenge.component in games
              ? games[challenge.component as keyof typeof games]
              : null;
          return Game ? (
            <ActivityScope
              slug={lesson.slug}
              id={challenge.id}
              key={challenge.id}
            >
              <Game />
            </ActivityScope>
          ) : null;
        })}
      </section>
      <section id="quiz" className="lesson-section">
        <div className="eyebrow">04 / Check your understanding</div>
        <h2>What’s clicking?</h2>
        <p className="lesson-intro">
          {lesson.quizzes.length} questions. Clear explanations. As many tries
          as you need.
        </p>
        <ActivityScope slug={lesson.slug} id="quiz">
          <LessonQuiz questions={lesson.quizzes} />
        </ActivityScope>
      </section>
      {Analysis && <Analysis lesson={lesson} />}
      <section className="lesson-wrap">
        <span aria-hidden="true">✳</span>
        <div>
          <h2>One idea, understood.</h2>
          <p>
            You’ve explored {lesson.title.toLowerCase()}. Revisit the examples,
            experiment with a new input, or return to the learning path.
          </p>
        </div>
        <Link href="/learn">Back to the path</Link>
      </section>
    </main>
  );
}
