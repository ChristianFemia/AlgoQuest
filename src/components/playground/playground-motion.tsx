"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
/** Progressive enhancement: all content stays visible without JS or IntersectionObserver. */
export function PlaygroundMotion() {
  const path = usePathname();
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const off = () =>
      media.matches || document.documentElement.dataset.motion === "off";
    if (off() || !("IntersectionObserver" in window)) return;
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".module-card, .lesson-section, .progress-row, .progress-hero, .principles > div",
      ),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.reveal = "visible";
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.08 },
    );
    nodes.forEach((node, i) => {
      node.dataset.reveal = "waiting";
      node.style.setProperty("--reveal-delay", `${(i % 3) * 70}ms`);
      observer.observe(node);
    });
    const revealAll = () => {
      if (off()) {
        nodes.forEach((n) => {
          n.dataset.reveal = "visible";
        });
        observer.disconnect();
      }
    };
    media.addEventListener("change", revealAll);
    window.addEventListener("algoquest:motion-change", revealAll);
    return () => {
      observer.disconnect();
      nodes.forEach((n) => {
        delete n.dataset.reveal;
        n.style.removeProperty("--reveal-delay");
      });
      media.removeEventListener("change", revealAll);
      window.removeEventListener("algoquest:motion-change", revealAll);
    };
  }, [path]);
  return null;
}
