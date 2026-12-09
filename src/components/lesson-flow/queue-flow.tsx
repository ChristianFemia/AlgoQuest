import type { LessonDefinition } from "@/types/lesson";
import { QueueSession } from "./queue-session";
import { QueueVisualizer } from "@/components/visualizers/queue-visualizer";
import { QueueAnalysis } from "@/components/lessons/queue-analysis";
export function QueueFlow({ lesson }: { lesson: LessonDefinition }) {
  return (
    <QueueSession
      quizzes={lesson.quizzes}
      notes={
        <>
          <h1 id="flow-title" tabIndex={-1}>
            Queue field notes
          </h1>
          {lesson.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.explanation}</p>
              <div className="worked-example">{section.example}</div>
              <ul>
                {section.terminology.map((term) => (
                  <li key={term}>{term}</li>
                ))}
              </ul>
            </section>
          ))}
          <QueueAnalysis lesson={lesson} />
        </>
      }
      sandbox={
        <>
          <h1 id="flow-title" tabIndex={-1}>
            Try your own queue
          </h1>
          <p>
            Enqueue a parcel, then try Peek and Dequeue. Your guided lesson
            keeps its checkpoint.
          </p>
          <QueueVisualizer />
        </>
      }
    />
  );
}
