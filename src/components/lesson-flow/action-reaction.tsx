import type { ReactNode } from "react";
import { Pip } from "@/components/adventures/pip";
export type Reaction = "idle" | "success" | "retry" | "complete";
/** One-shot feedback, driven by user actions rather than timers or saved progress. */
export function ActionReaction({
  reaction,
  turn,
  children,
}: {
  reaction: Reaction;
  turn: number;
  children: ReactNode;
}) {
  return (
    <div
      className={`action-reaction reaction-${reaction}`}
      key={turn}
      role="status"
    >
      <div className="reaction-partner">
        <Pip
          mood={
            reaction === "retry"
              ? "encourage"
              : reaction === "idle"
                ? "curious"
                : "cheer"
          }
        />
      </div>
      <div>
        <strong>
          {reaction === "complete"
            ? "Experiment complete!"
            : reaction === "success"
              ? "Nice move!"
              : reaction === "retry"
                ? "Let’s try another move."
                : "Pip’s here to help."}
        </strong>
        <p>{children}</p>
      </div>
      {reaction === "complete" && (
        <span className="reaction-sparks" aria-hidden="true">
          ✦ ✧ ✦
        </span>
      )}
    </div>
  );
}
export function BoardReaction({
  reaction,
  turn,
  children,
}: {
  reaction: Reaction;
  turn: number;
  children: ReactNode;
}) {
  return (
    <div className="reaction-board">
      <div
        key={turn}
        className={`board-impact impact-${reaction}`}
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
