// Server-side summary only: clients receive these small records, not lecture metadata.
import { lessons } from "./lessons";
import type { ProgressSpec } from "../lib/progress/model";
const challengeTotals: Record<string, number> = {
  "sorting-detective": 6,
  "stack-prediction": 1,
  "queue-rescue": 2,
  "circular-queue-challenge": 2,
  "search-treasure-hunt": 2,
  "merge-builder": 2,
  "scan-detective": 2,
  "collision-lab": 2,
};
export const progressLessons = lessons
  .filter((l) => l.reviewStatus === "published")
  .map((l) => ({
    slug: l.slug,
    title: l.title,
    checkpoint: l.visualizer === "stack" || l.visualizer === "queue",
    checkpointKind:
      l.visualizer === "queue"
        ? ("queue-flow-v1" as const)
        : ("stack-flow-v1" as const),
    activities: [
      { id: "quiz", total: l.quizzes.length },
      ...l.challenges.map((c) => ({
        id: c.id,
        total: challengeTotals[c.component],
        completionAtAnyScore: c.component === "sorting-detective",
      })),
    ],
  })) satisfies readonly ProgressSpec[];
