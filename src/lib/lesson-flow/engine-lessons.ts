import type { QuizQuestion } from "../../types/lesson";
import type { AdventureKind, Adventure, Chapter } from "../adventures/missions";
import { queueChallenges } from "../algorithms/queue-challenges";
import {
  searchChallenges,
  mergeChallenges,
} from "../algorithms/search-merge-challenges";
import {
  scanChallenges,
  collisionChallenges,
} from "../algorithms/linear-hash-challenges";
import {
  detectiveInputs,
  detectiveRound,
} from "../algorithms/sorting-detective";
export type EngineKind = Exclude<AdventureKind, "queue">;
export function engineChallenges(kind: EngineKind): readonly QuizQuestion[] {
  switch (kind) {
    case "insertion-sort":
      return detectiveInputs.map((_, i) => {
        const p = detectiveRound(i);
        return {
          id: `detective-${i}`,
          prompt: p.question,
          options: p.options,
          correctIndex: p.correctIndex,
          explanation: p.explanation,
        };
      });
    case "circular-queue":
      return queueChallenges(true);
    case "binary-search":
      return searchChallenges();
    case "merge-sort":
      return mergeChallenges();
    case "linear-search":
      return scanChallenges();
    case "hash-table":
      return collisionChallenges();
  }
}
export function operationChoices(
  adventure: Adventure,
  chapter: Chapter,
  index: number,
): readonly string[] {
  const next = chapter.frames[index + 1];
  if (!next) return [];
  const others = adventure.actions.filter((a) => a !== next.action);
  const choices = [
    next.action,
    ...others
      .slice(index % Math.max(1, others.length))
      .concat(others)
      .filter((a, i, list) => list.indexOf(a) === i)
      .slice(0, 2),
  ];
  const rotate = index % choices.length;
  return [...choices.slice(rotate), ...choices.slice(0, rotate)];
}
export const nextLessons: Record<EngineKind, { href: string; label: string }> =
  {
    "insertion-sort": {
      href: "/learn/data-structures/stacks",
      label: "Try Stacks next",
    },
    "circular-queue": {
      href: "/learn/searching/binary-search",
      label: "Try Binary Search next",
    },
    "binary-search": {
      href: "/learn/sorting/merge-sort",
      label: "Try Merge Sort next",
    },
    "merge-sort": {
      href: "/learn/searching/linear-search",
      label: "Try Linear Search next",
    },
    "linear-search": {
      href: "/learn/data-structures/hash-tables",
      label: "Try Hash Tables next",
    },
    "hash-table": { href: "/learn", label: "Explore another lesson" },
  };
