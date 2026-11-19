"use client";
import { useMemo, useState } from "react";
import { insertionSortSteps } from "@/lib/algorithms/insertion-sort";
import { insertionView } from "@/lib/algorithms/insertion-view";
import { useStepPlayer } from "@/components/visualizers/step-player";
import { Celebration, Spark } from "./topic-glyph";
const puzzles = [
  [5, 2, 4, 1, 3],
  [3, 5, 1, 4, 2],
  [4, 3, 2, 5, 1],
];
function Lab({
  puzzle,
  onShuffle,
}: {
  puzzle: readonly number[];
  onShuffle: () => void;
}) {
  const steps = useMemo(() => insertionSortSteps(puzzle), [puzzle]);
  const { player, dispatch } = useStepPlayer(steps.length, 550);
  const step = steps[player.index];
  const view = insertionView(step);
  const done = step.type === "complete";
  return (
    <div className={`hero-lab ${done ? "lab-solved" : ""}`}>
      <div className="lab-top">
        <span className="lab-label">
          <span aria-hidden="true">✦</span> THE SORTING LAB
        </span>
        <span>Try it right here</span>
      </div>
      <div className="lab-title">
        <h2>{done ? "Chaos, sorted." : "Give these numbers a plot twist."}</h2>
        {done && <Celebration />}
      </div>
      <p className="lab-subtitle">
        Real insertion sort. You control the next move.
      </p>
      <div className="lab-bars" aria-label="Insertion-sort array">
        {step.values.map((value, index) => {
          const gap = index === view.gap;
          const active = index === view.active;
          return (
            <div
              key={index}
              className={`lab-column ${gap ? "lab-gap" : ""} ${active ? "lab-active" : ""} ${index < step.sortedPrefix && !gap ? "lab-prefix" : ""}`}
            >
              <div
                className="lab-bar"
                style={{ height: gap ? 52 : 45 + value * 22 }}
              >
                <strong>{gap ? "·" : value}</strong>
              </div>
              <span>{gap ? "gap" : `[${index}]`}</span>
            </div>
          );
        })}
      </div>
      <div className="lab-key">
        <span>Held key</span>
        <strong>{view.gap !== null ? view.key : "—"}</strong>
        <span>
          {step.comparisons} comparisons · {step.shifts} shifts
        </span>
      </div>
      <div
        className="lab-progress"
        role="progressbar"
        aria-label="Sorting demo progress"
        aria-valuemin={0}
        aria-valuemax={steps.length - 1}
        aria-valuenow={player.index}
      >
        <span
          style={{ width: `${(player.index / (steps.length - 1)) * 100}%` }}
        />
      </div>
      <div className="lab-message" role="status" aria-live="polite">
        <span className="lab-step">
          {done ? "NICE WORK" : `STEP ${player.index + 1} / ${steps.length}`}
        </span>
        <p key={view.description}>{view.description}</p>
      </div>
      <div className="lab-controls">
        <button
          type="button"
          className="lab-play"
          onClick={() => dispatch({ type: player.playing ? "pause" : "play" })}
        >
          <span aria-hidden="true">{player.playing ? "Ⅱ" : "▶"}</span>
          {player.playing ? "Pause demo" : done ? "Replay demo" : "Play demo"}
        </button>
        <button
          type="button"
          disabled={done}
          onClick={() => dispatch({ type: "next" })}
        >
          Next step
        </button>
        <button type="button" className="lab-shuffle" onClick={onShuffle}>
          New puzzle
        </button>
      </div>
      <span className="lab-sticker">
        <Spark /> mess around.
        <br />
        figure it out.
      </span>
    </div>
  );
}
export function HeroLab() {
  const [puzzle, setPuzzle] = useState(0);
  return (
    <Lab
      key={puzzle}
      puzzle={puzzles[puzzle]}
      onShuffle={() => setPuzzle((value) => (value + 1) % puzzles.length)}
    />
  );
}
