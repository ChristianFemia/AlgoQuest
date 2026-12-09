import type { LessonDefinition } from "@/types/lesson";
import { StackSession } from "./stack-session";
import { StackVisualizer } from "@/components/visualizers/stack-visualizer";
import { StackAnalysis } from "@/components/lessons/stack-analysis";
export function StackFlow({ lesson }: { lesson: LessonDefinition }) {
  return (
    <StackSession
      quizzes={lesson.quizzes}
      notes={
        <>
          <h1 id="flow-title" tabIndex={-1}>
            Stack field notes
          </h1>
          <p>Come back to these whenever you need the full explanation.</p>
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
          <StackAnalysis lesson={lesson} />
        </>
      }
      sandbox={
        <>
          <h1 id="flow-title" tabIndex={-1}>
            Try your own stack
          </h1>
          <p>
            Push a label, then try Pop and Peek. Your guided lesson stays at its
            saved checkpoint.
          </p>
          <StackVisualizer />
        </>
      }
    />
  );
}
