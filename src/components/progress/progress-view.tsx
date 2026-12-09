"use client";
import Link from "next/link";
import { useState } from "react";
import { useProgress } from "./progress-provider";
import { lessonCompletion, type ProgressSpec } from "@/lib/progress/model";
type Summary = ProgressSpec & { title: string };
export function ProgressBadge({ spec }: { spec: ProgressSpec }) {
  const { data, status } = useProgress();
  const state = lessonCompletion(data, spec);
  return (
    <span className={`saved-badge ${state.complete ? "is-complete" : ""}`}>
      {status === "loading"
        ? "Checking progress…"
        : state.complete
          ? "✓ Completed"
          : state.started
            ? `${state.done}/${state.total} activities complete`
            : "Ready when you are"}
    </span>
  );
}
export function ProgressOverview({
  lessons,
  compact = false,
}: {
  lessons: readonly Summary[];
  compact?: boolean;
}) {
  const { data, status, store } = useProgress();
  const [confirm, setConfirm] = useState(false);
  const [reset, setReset] = useState(false);
  const states = lessons.map((spec) => ({
    ...spec,
    ...lessonCompletion(data, spec),
  }));
  const done = states.filter((s) => s.complete).length;
  const next =
    states.find((s) => s.started && !s.complete) ??
    states.find((s) => !s.complete);
  return (
    <section
      className={`progress-overview ${compact ? "progress-compact" : ""}`}
      aria-label="Saved learning progress"
    >
      <div className="progress-hero">
        <div
          className="progress-ring"
          style={
            {
              "--progress": `${(done / lessons.length) * 100}%`,
            } as React.CSSProperties
          }
        >
          <strong>
            {status === "loading" ? "—" : done}
            <small>of {lessons.length} labs</small>
          </strong>
        </div>
        <div>
          <span className="eyebrow">Your curiosity adds up</span>
          <h2>
            {done === lessons.length
              ? "Every lab. Look at you."
              : done
                ? "Keep your momentum."
                : "Your next discovery is waiting."}
          </h2>
          <p>
            {status === "loading"
              ? "Checking this browser’s progress…"
              : status === "memory"
                ? "Saving is unavailable in this browser. You can keep learning, but this visit’s progress may be lost when you leave."
                : "Progress is saved on this browser only. No account or personal information needed."}
          </p>
          {next && (
            <Link className="button" href={`/learn/${next.slug}`}>
              {next.started ? "Continue" : "Try"} {next.title}
            </Link>
          )}
          {compact && (
            <Link className="progress-more" href="/progress">
              View all progress
            </Link>
          )}
        </div>
      </div>
      {!compact && (
        <>
          <p className="helper-text">
            A lab is complete when its quiz and all challenges are complete.
            Quizzes and prediction challenges require every answer correct in
            one practice session. Sorting Detective completes after all three
            cases. Best scores stay saved; individual selections do not. Stacks
            and Queues also remember their lesson checkpoints and correctly
            answered questions. No streaks or timers.
          </p>
          <div className="progress-list">
            {states.map((spec) => (
              <article
                className={`progress-row ${spec.complete ? "is-complete" : ""}`}
                key={spec.slug}
              >
                <div>
                  <h3>
                    <Link href={`/learn/${spec.slug}`}>{spec.title}</Link>
                  </h3>
                  <p>
                    {status === "loading"
                      ? "Loading…"
                      : spec.complete
                        ? "✓ Lab complete"
                        : spec.started
                          ? "In progress"
                          : "Ready to explore"}
                  </p>
                  <ul>
                    {spec.activities.map((a) => {
                      const result = data.lessons[spec.slug]?.activities[a.id];
                      return (
                        <li key={a.id}>
                          {a.id === "quiz" ? "Quiz" : "Challenge"}:{" "}
                          {result
                            ? `${result.best}/${result.total}${result.complete ? " · complete" : " best"}`
                            : "Not completed yet"}
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <div
                  className="activity-meter"
                  role="progressbar"
                  aria-label={`${spec.title} activities completed`}
                  aria-valuemin={0}
                  aria-valuemax={spec.total}
                  aria-valuenow={spec.done}
                >
                  <span
                    style={{ width: `${(spec.done / spec.total) * 100}%` }}
                  />
                </div>
              </article>
            ))}
          </div>
          <div className="progress-reset">
            <h3>A fresh start?</h3>
            <p>
              Reset removes AlgoQuest progress from this browser. It leaves your
              device’s other data alone.
            </p>
            {confirm ? (
              <div
                className="reset-confirm"
                role="group"
                aria-label="Confirm progress reset"
              >
                <p>Clear all saved scores and completion records?</p>
                <button
                  type="button"
                  onClick={() => {
                    store.reset();
                    setConfirm(false);
                    setReset(true);
                  }}
                >
                  Clear my progress
                </button>
                <button type="button" onClick={() => setConfirm(false)}>
                  Keep my progress
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setConfirm(true);
                  setReset(false);
                }}
              >
                Reset progress
              </button>
            )}
            <p role="status">
              {reset
                ? status === "memory"
                  ? "Progress cleared for this visit. Browser storage could not be cleared; previously stored progress may return after reload."
                  : "Progress cleared. Ready for a fresh start."
                : ""}
            </p>
          </div>
        </>
      )}
    </section>
  );
}
