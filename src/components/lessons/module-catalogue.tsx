import { lessons } from "@/content/lessons";
const symbols = ["↗", "▤", "→", "↻", "⌕"];
export function ModuleCatalogue({
  headingLevel = 3,
}: {
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="module-grid">
      {lessons.map((lesson, index) => (
        <article className={`module-card tone-${index}`} key={lesson.slug}>
          <div className="card-top">
            <span className="module-symbol" aria-hidden="true">
              {symbols[index]}
            </span>
            <span className="status">Upcoming</span>
          </div>
          <div className="eyebrow">
            {lesson.tags[0]} · {lesson.estimatedMinutes} min
          </div>
          <Heading>{lesson.title}</Heading>
          <p>{lesson.summary}</p>
          <div className="card-bottom">
            <span>{String(index + 1).padStart(2, "0")} / Learning path</span>
            <span aria-hidden="true">↗</span>
          </div>
        </article>
      ))}
    </div>
  );
}
