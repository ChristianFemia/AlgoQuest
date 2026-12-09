import type { LessonDefinition } from "@/types/lesson";
export function TopicGlyph({
  kind,
}: {
  kind?: LessonDefinition["visualizer"];
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {kind === "hash-table" ? (
        <>
          <rect x="5" y="7" width="14" height="34" rx="4" />
          <path d="M5 18h14M5 29h14M19 12h14M19 24h22M19 36h14" />
          <circle cx="37" cy="12" r="3" />
          <circle cx="37" cy="36" r="3" />
        </>
      ) : kind === "linear-search" ? (
        <>
          <path d="M7 12h8M7 24h8M7 36h8M22 12h9M22 24h9" />
          <circle cx="33" cy="34" r="7" />
          <path d="m38 39 6 6" />
        </>
      ) : kind === "stack" ? (
        <>
          <path d="m8 16 16-8 16 8-16 8-16-8Z" />
          <path d="m8 24 16 8 16-8M8 32l16 8 16-8" />
        </>
      ) : kind === "queue" ? (
        <>
          <rect x="5" y="17" width="10" height="14" rx="3" />
          <rect x="19" y="17" width="10" height="14" rx="3" />
          <rect x="33" y="17" width="10" height="14" rx="3" />
          <path d="M7 39h34" />
        </>
      ) : kind === "circular-queue" ? (
        <>
          <circle cx="24" cy="24" r="15" strokeDasharray="5 7" />
          <rect x="18" y="3" width="12" height="12" rx="3" />
          <rect x="18" y="33" width="12" height="12" rx="3" />
          <path d="M21 24h6" />
        </>
      ) : kind === "binary-search" ? (
        <>
          <circle cx="21" cy="20" r="12" />
          <path d="m30 30 11 11M16 20h10M21 15v10" />
        </>
      ) : kind === "merge-sort" ? (
        <>
          <path d="M11 8v10c0 8 13 5 13 14v8M37 8v10c0 8-13 5-13 14" />
          <circle cx="11" cy="8" r="3" fill="currentColor" />
          <circle cx="37" cy="8" r="3" fill="currentColor" />
        </>
      ) : (
        <>
          <path d="M9 37V25M24 37V17M39 37V7" />
          <circle cx="9" cy="22" r="3" fill="currentColor" />
          <circle cx="24" cy="14" r="3" fill="currentColor" />
          <circle cx="39" cy="4" r="3" fill="currentColor" />
        </>
      )}
    </svg>
  );
}
export function Spark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="m24 0 5.7 17.1L48 24l-18.3 6.9L24 48l-5.7-17.1L0 24l18.3-6.9Z" />
    </svg>
  );
}
export function Celebration() {
  return (
    <span className="celebration" aria-hidden="true">
      <Spark />
      <Spark />
      <Spark />
    </span>
  );
}
