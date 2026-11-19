"use client";
import { useLayoutEffect, useRef } from "react";
/** Animate actual keyed layout changes; no changes to the underlying algorithm state. */
export function useLayoutMotion<T extends HTMLElement>(signature: string) {
  const root = useRef<T>(null);
  const previous = useRef(new Map<string, { x: number; y: number }>());
  useLayoutEffect(() => {
    const container = root.current;
    if (!container) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const disabled = () =>
      media.matches || document.documentElement.dataset.motion === "off";
    const animations: Animation[] = [];
    const bounds = container.getBoundingClientRect();
    const next = new Map<string, { x: number; y: number }>();
    container
      .querySelectorAll<HTMLElement>("[data-motion-id]")
      .forEach((node) => {
        const id = node.dataset.motionId!;
        const rect = node.getBoundingClientRect();
        const point = { x: rect.left - bounds.left, y: rect.top - bounds.top };
        next.set(id, point);
        if (disabled() || !node.animate) return;
        const old = previous.current.get(id);
        if (old) {
          const x = old.x - point.x,
            y = old.y - point.y;
          if (Math.abs(x) + Math.abs(y) > 1)
            animations.push(
              node.animate(
                [
                  { transform: `translate(${x}px, ${y}px)` },
                  { transform: "translate(0,0)" },
                ],
                { duration: 280, easing: "cubic-bezier(.2,.8,.2,1)" },
              ),
            );
        } else
          animations.push(
            node.animate(
              [
                { opacity: 0, transform: "translateY(-14px) scale(.94)" },
                { opacity: 1, transform: "translateY(0) scale(1)" },
              ],
              { duration: 280, easing: "cubic-bezier(.2,.8,.2,1)" },
            ),
          );
      });
    previous.current = next;
    const cancel = () => {
      if (disabled()) animations.forEach((animation) => animation.cancel());
    };
    media.addEventListener("change", cancel);
    window.addEventListener("algoquest:motion-change", cancel);
    return () => {
      animations.forEach((animation) => animation.cancel());
      media.removeEventListener("change", cancel);
      window.removeEventListener("algoquest:motion-change", cancel);
    };
  }, [signature]);
  return root;
}
