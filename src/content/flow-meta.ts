import type { LessonDefinition } from "../types/lesson";
import type { FlowKind } from "../lib/lesson-flow/checkpoint";
export const flowKinds: Record<
  NonNullable<LessonDefinition["visualizer"]>,
  FlowKind
> = {
  stack: "stack-flow-v1",
  queue: "queue-flow-v1",
  "insertion-sort": "insertion-flow-v1",
  "circular-queue": "circular-queue-flow-v1",
  "binary-search": "binary-search-flow-v1",
  "merge-sort": "merge-sort-flow-v1",
  "linear-search": "linear-search-flow-v1",
  "hash-table": "hash-table-flow-v1",
};
