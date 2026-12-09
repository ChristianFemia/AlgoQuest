import { adventureMeta } from "@/content/adventure-meta";
import { ProgressBadge } from "@/components/progress/progress-view";
import { progressLessons } from "@/content/progress-specs";
import Link from "next/link";
import { lessons } from "@/content/lessons";
import { TopicGlyph } from "@/components/playground/topic-glyph";
export function ModuleCatalogue({
  headingLevel = 3,
}: {
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="module-grid">
      {lessons.map((lesson) => (
        <article
          className={`module-card topic-${lesson.visualizer}`}
          key={lesson.slug}
        >
          <div className="card-top">
            <span className="module-symbol">
              <TopicGlyph kind={lesson.visualizer} />
            </span>
            <span className="module-time">{lesson.estimatedMinutes} min</span>
          </div>
          <div className="eyebrow">{lesson.tags[0]}</div>
          <Heading>
            {lesson.reviewStatus === "published" ? (
              <Link className="lesson-card-link" href={`/learn/${lesson.slug}`}>
                {lesson.title}
              </Link>
            ) : (
              lesson.title
            )}
          </Heading>
          <p>{lesson.summary}</p>
          <div className="module-features">
            <span>Adventure</span>
            <span>Experiment</span>
            <span>Play</span>
          </div>
          {lesson.visualizer && (
            <p className="module-adventure">
              ✦ {adventureMeta[lesson.visualizer].name}
            </p>
          )}
          <div className="card-bottom">
            <span>
              {lesson.reviewStatus === "published" ? (
                <ProgressBadge
                  spec={progressLessons.find((s) => s.slug === lesson.slug)!}
                />
              ) : (
                "Coming soon"
              )}
            </span>
            <span className="module-cta">
              {lesson.reviewStatus === "published" ? "Jump in" : "Upcoming"}
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}
