import type { LessonDefinition } from "../types/lesson";
export function validateLessons(registry: readonly LessonDefinition[]): void {
  const slugs = new Set<string>();
  for (const lesson of registry) {
    if (!/^[a-z-]+(?:\/[a-z-]+)+$/.test(lesson.slug) || slugs.has(lesson.slug))
      throw new Error("Lesson slugs must be safe and unique.");
    slugs.add(lesson.slug);
    if (
      !lesson.title.trim() ||
      !lesson.summary.trim() ||
      !lesson.learningObjectives.length ||
      lesson.estimatedMinutes <= 0
    )
      throw new Error(`Missing lesson metadata: ${lesson.slug}`);
    if (lesson.reviewStatus !== "published") continue;
    if (
      !lesson.sections.length ||
      !lesson.sections.some((section) => section.example) ||
      !lesson.visualizer ||
      !lesson.challenges.length ||
      lesson.quizzes.length < 5 ||
      lesson.quizzes.length > 8
    )
      throw new Error(`Incomplete published lesson: ${lesson.slug}`);
    if (
      ![
        "insertion-sort",
        "stack",
        "queue",
        "circular-queue",
        "binary-search",
        "merge-sort",
        "linear-search",
        "hash-table",
      ].includes(lesson.visualizer) ||
      lesson.challenges.some(
        (challenge) =>
          ![
            "sorting-detective",
            "stack-prediction",
            "queue-rescue",
            "circular-queue-challenge",
            "search-treasure-hunt",
            "merge-builder",
            "scan-detective",
            "collision-lab",
          ].includes(challenge.component),
      )
    )
      throw new Error(`Unimplemented interactive component: ${lesson.slug}`);
    const ids = new Set<string>();
    for (const question of lesson.quizzes) {
      if (
        !question.id ||
        ids.has(question.id) ||
        !question.prompt.trim() ||
        !question.explanation.trim() ||
        question.options.length < 2 ||
        question.options.some((option) => !option.trim()) ||
        new Set(question.options).size !== question.options.length ||
        !Number.isInteger(question.correctIndex) ||
        question.correctIndex < 0 ||
        question.correctIndex >= question.options.length
      )
        throw new Error(`Invalid quiz: ${lesson.slug}`);
      ids.add(question.id);
    }
  }
}
export function findPublishedLesson(
  registry: readonly LessonDefinition[],
  slug: string,
) {
  return registry.find(
    (lesson) => lesson.slug === slug && lesson.reviewStatus === "published",
  );
}
