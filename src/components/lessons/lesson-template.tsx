import { QueueFlow } from "@/components/lesson-flow/queue-flow";
import { StackFlow } from "@/components/lesson-flow/stack-flow";
import { EngineFlow } from "@/components/lesson-flow/engine-flow";
import type { LessonDefinition } from "@/types/lesson";
export function LessonTemplate({ lesson }: { lesson: LessonDefinition }) {
  if (lesson.visualizer === "stack")
    return <StackFlow key={lesson.slug} lesson={lesson} />;
  if (lesson.visualizer === "queue")
    return <QueueFlow key={lesson.slug} lesson={lesson} />;
  return <EngineFlow key={lesson.slug} lesson={lesson} />;
}
