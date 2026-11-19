"use client";
import { useEffect, useReducer } from "react";
import { initialPlayer, playerReducer } from "@/lib/player";
export function useStepPlayer(
  count: number,
  initialDelay: 550 | 1100 | 2200 = 1100,
) {
  const [player, dispatch] = useReducer(playerReducer, count, (size) => ({
    ...initialPlayer(size),
    delay: initialDelay,
  }));
  useEffect(() => {
    if (!player.playing) return;
    const timer = window.setInterval(
      () => dispatch({ type: "tick" }),
      player.delay,
    );
    return () => window.clearInterval(timer);
  }, [player.playing, player.delay]);
  return { player, dispatch };
}
export function PlayerControls({
  player,
  dispatch,
}: ReturnType<typeof useStepPlayer>) {
  return (
    <div className="player-controls" aria-label="Playback controls">
      <div className="transport">
        <button
          type="button"
          onClick={() => dispatch({ type: "previous" })}
          disabled={player.index === 0}
        >
          Previous
        </button>
        <button
          type="button"
          className="primary-control"
          onClick={() => dispatch({ type: player.playing ? "pause" : "play" })}
        >
          {player.playing
            ? "Pause"
            : player.index === player.count - 1
              ? "Replay"
              : "Play"}
        </button>
        <button
          type="button"
          onClick={() => dispatch({ type: "next" })}
          disabled={player.index === player.count - 1}
        >
          Next
        </button>
        <button type="button" onClick={() => dispatch({ type: "reset" })}>
          Reset
        </button>
      </div>
      <label>
        Speed{" "}
        <select
          aria-label="Playback speed"
          value={player.delay}
          onChange={(event) =>
            dispatch({ type: "speed", delay: Number(event.target.value) })
          }
        >
          <option value={2200}>0.5×</option>
          <option value={1100}>1×</option>
          <option value={550}>2×</option>
        </select>
      </label>
    </div>
  );
}
