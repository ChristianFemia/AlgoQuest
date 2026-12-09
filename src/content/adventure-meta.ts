import type { LessonDefinition } from "../types/lesson";
export const adventureMeta: Record<
  NonNullable<LessonDefinition["visualizer"]>,
  { name: string; tagline: string }
> = {
  "insertion-sort": {
    name: "Cargo Shuffle",
    tagline: "Bring order to the launch dock.",
  },
  stack: { name: "The Signal Run", tagline: "Pack for the unexpected." },
  queue: { name: "Cloud Courier", tagline: "Keep the deliveries fair." },
  "circular-queue": {
    name: "Orbital Dock",
    tagline: "Make every docking slot count.",
  },
  "binary-search": {
    name: "Signal Splitter",
    tagline: "Find the frequency. Halve the hunt.",
  },
  "merge-sort": {
    name: "Archive Weavers",
    tagline: "Split the records. Rebuild the story.",
  },
  "linear-search": {
    name: "Crate Detective",
    tagline: "Find the beacon in the jumble.",
  },
  "hash-table": {
    name: "Collision Workshop",
    tagline: "Give every key a place to land.",
  },
};
