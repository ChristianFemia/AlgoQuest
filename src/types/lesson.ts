export type ReviewStatus = "draft" | "reviewed" | "published";
export type QuizQuestion = {
  id: string;
  prompt: string;
  options: readonly string[];
  correctIndex: number;
  explanation: string;
};
export type LessonDefinition = {
  slug: string;
  title: string;
  summary: string;
  audience: string;
  prerequisites: readonly string[];
  estimatedMinutes: number;
  tags: readonly string[];
  learningObjectives: readonly string[];
  reviewStatus: ReviewStatus;
  visualizer?:
    | "insertion-sort"
    | "stack"
    | "queue"
    | "circular-queue"
    | "binary-search"
    | "merge-sort"
    | "linear-search"
    | "hash-table";
  sections: readonly {
    heading: string;
    explanation: string;
    example?: string;
    terminology: readonly string[];
  }[];
  quizzes: readonly QuizQuestion[];
  challenges: readonly {
    id: string;
    component:
      | "sorting-detective"
      | "stack-prediction"
      | "queue-rescue"
      | "circular-queue-challenge"
      | "search-treasure-hunt"
      | "merge-builder"
      | "scan-detective"
      | "collision-lab";
    hints: readonly string[];
    successCondition: string;
    scoring: string;
  }[];
  algorithm?: {
    dataStructure: string;
    pseudocode: readonly string[];
    time: { best?: string; average?: string; worst: string };
    space: string;
    assumptions: readonly string[];
    tradeOffs: readonly string[];
    edgeCases: readonly string[];
  };
  provenance: readonly {
    localFilename: string;
    references: readonly string[];
  }[];
};
