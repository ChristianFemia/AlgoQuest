"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
function subscribe(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
function systemPreference() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
export function MotionToggle() {
  const reduced = useSyncExternalStore(
    subscribe,
    systemPreference,
    () => false,
  );
  const [paused, setPaused] = useState(false);
  const off = reduced || paused;
  useEffect(() => {
    document.documentElement.dataset.motion = off ? "off" : "on";
    window.dispatchEvent(new Event("algoquest:motion-change"));
  }, [off]);
  return (
    <button
      className="motion-toggle"
      type="button"
      aria-pressed={!off}
      disabled={reduced}
      title={
        reduced
          ? "Animations are reduced by your device preference"
          : "Turn decorative and movement animations on or off for this visit"
      }
      onClick={() => setPaused((value) => !value)}
    >
      <span className="motion-icon" aria-hidden="true">
        {off ? "Ⅱ" : "✦"}
      </span>
      {reduced ? "Motion reduced" : off ? "Motion off" : "Motion on"}
    </button>
  );
}
