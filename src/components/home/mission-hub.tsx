"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { ReactNode } from "react";
import { useProgress } from "@/components/progress/progress-provider";
import { hubProgress } from "@/lib/progress/mission-hub";
import type { ProgressSpec } from "@/lib/progress/model";
import { Pip } from "@/components/adventures/pip";
import { TopicGlyph } from "@/components/playground/topic-glyph";
import type { LessonDefinition } from "@/types/lesson";
const HeroLab = dynamic(() =>
  import("@/components/playground/hero-lab").then((m) => m.HeroLab),
);
export type HubMission = ProgressSpec & {
  title: string;
  name: string;
  tagline: string;
  minutes: number;
  kind: NonNullable<LessonDefinition["visualizer"]>;
  scene: ReactNode;
};
export function MissionHub({ missions }: { missions: readonly HubMission[] }) {
  const { data, status } = useProgress();
  const { states, next, completed } = hubProgress(data, missions);
  const loading = status === "loading",
    current = next >= 0 ? missions[next] : undefined;
  const [demoOpen, setDemoOpen] = useState(false);
  const href = current ? `/learn/${current.slug}` : "/boss";
  return (
    <main id="main" className="mission-hub">
      <div className="hub-heading">
        <div>
          <span className="eyebrow">PIP’S MISSION HUB</span>
          <h1>Your next adventure.</h1>
        </div>
        <Link className="hub-progress-link" href="/progress">
          My progress <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <section className="hub-launch" aria-labelledby="hub-mission-title">
        <div className="hub-mission-copy">
          <span className="hub-status">
            {loading
              ? "Finding your place…"
              : current
                ? `MISSION ${String(next + 1).padStart(2, "0")} · ${states[next].started ? "READY TO CONTINUE" : "READY TO EXPLORE"}`
                : "FINAL BOSS · BRING IT ALL TOGETHER"}
          </span>
          <h2 id="hub-mission-title">
            {loading
              ? "A new discovery is waiting."
              : (current?.name ?? "Launch Control")}
          </h2>
          <p className="hub-topic">
            {loading
              ? "One move at a time."
              : current
                ? `${current.title} · ${current.minutes} min`
                : "The Glitch needs your best ideas."}
          </p>
          <p>
            {loading
              ? "Checking this browser’s saved progress."
              : (current?.tagline ??
                "Sort the cargo, find the power supply, and keep the launch queue fair.")}
          </p>
          {loading ? (
            <span className="button hub-loading" aria-disabled="true">
              Loading your mission…
            </span>
          ) : (
            <Link className="button hub-primary" href={href}>
              {current
                ? states[next].started
                  ? "Continue your mission"
                  : "Start your mission"
                : "Enter the final boss"}
              <span aria-hidden="true">→</span>
            </Link>
          )}
          <p className="hub-reassurance">
            No timer. Unlimited retries. Pip’s got your back.
          </p>
          <a className="hub-path-link" href="#mission-path">
            Choose a different mission ↓
          </a>
        </div>
        <div className="hub-scene">
          <div className="hub-scene-label">
            <span>✦ PIP’S READY</span>
            <span>MISSION PREVIEW</span>
          </div>
          <div className="hub-partner">
            <Pip mood={completed === missions.length ? "cheer" : "curious"} />
            <blockquote>
              {current
                ? "“Let’s figure it out together.”"
                : "“Time to put it all together.”"}
            </blockquote>
          </div>
          <div className="hub-scene-board">
            {loading ? (
              <p>Preparing the mission board…</p>
            ) : current ? (
              current.scene
            ) : (
              <>
                <span className="eyebrow">LAUNCH CONTROL · THREE SYSTEMS</span>
                <div className="hub-boss-systems">
                  <span>
                    01<strong>Sort</strong>
                  </span>
                  <span>
                    02<strong>Search</strong>
                  </span>
                  <span>
                    03<strong>Launch</strong>
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
      <div className="hub-saved">
        <div>
          <strong>
            {loading ? "—" : completed} / {missions.length}
          </strong>
          <span>missions complete</span>
        </div>
        <div
          className="hub-track"
          role="progressbar"
          aria-label="Lessons completed"
          aria-valuemin={0}
          aria-valuemax={missions.length}
          aria-valuenow={loading ? 0 : completed}
        >
          <span style={{ width: `${(completed / missions.length) * 100}%` }} />
        </div>
        <p>
          {loading
            ? "Checking saved progress…"
            : status === "memory"
              ? "Saving unavailable · this visit only"
              : "Your place saves on this browser."}
        </p>
      </div>
      <section
        id="mission-path"
        className="hub-path"
        aria-labelledby="hub-path-title"
      >
        <div className="hub-path-heading">
          <div>
            <span className="eyebrow">
              FOLLOW THE PATH. OR FOLLOW YOUR CURIOSITY.
            </span>
            <h2 id="hub-path-title">Your mission path.</h2>
          </div>
          <p>Every mission is open. Jump in anywhere.</p>
        </div>
        <ol className="hub-route">
          {missions.map((mission, i) => {
            const complete = !loading && states[i].complete,
              active = !loading && i === next;
            return (
              <li
                key={mission.slug}
                className={`hub-stop ${complete ? "hub-stop-complete" : ""} ${active ? "hub-stop-current" : ""}`}
              >
                <Link
                  href={`/learn/${mission.slug}`}
                  aria-current={active ? "step" : undefined}
                >
                  <span className="hub-stop-number" aria-hidden="true">
                    {complete ? "✓" : String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={`hub-stop-icon topic-${mission.kind}`}>
                    <TopicGlyph kind={mission.kind} />
                  </span>
                  <div>
                    <span className="hub-stop-status">
                      {loading
                        ? "Checking…"
                        : complete
                          ? "Completed · replay anytime"
                          : active
                            ? states[i].started
                              ? "Continue here"
                              : "Up next"
                            : states[i].started
                              ? "In progress"
                              : "Ready to explore"}
                    </span>
                    <h3>{mission.name}</h3>
                    <p>
                      {mission.title} <span>· {mission.minutes} min</span>
                    </p>
                  </div>
                  <span className="hub-stop-arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
        <Link
          href="/boss"
          className={`hub-boss ${completed === missions.length ? "hub-boss-ready" : ""}`}
        >
          <span className="hub-boss-icon" aria-hidden="true">
            ⌁
          </span>
          <div>
            <span className="eyebrow">FINAL DESTINATION · PLAY ANYTIME</span>
            <h3>The Glitch at Launch Control.</h3>
            <p>Three connected challenges. One Glitch Breaker badge.</p>
          </div>
          <span className="hub-boss-cta">
            Take on the boss <span aria-hidden="true">→</span>
          </span>
        </Link>
      </section>
      <details
        className="hub-try"
        onToggle={(e) => setDemoOpen(e.currentTarget.open)}
      >
        <summary>
          <span aria-hidden="true">✦</span>
          <div>
            <strong>Just looking around? Try it out.</strong>
            <span>A tiny sorting demo and a quick guide.</span>
          </div>
          <span className="hub-try-plus" aria-hidden="true">
            +
          </span>
        </summary>
        {demoOpen && (
          <div className="hub-try-content">
            <div>
              <h2>Predict. Try. Discover.</h2>
              <p>
                Make a prediction, choose an action, then see why it worked.
                Each lesson gives you one activity at a time, with hints when
                you want them.
              </p>
              <p>
                Try the demo here, or start Cargo Shuffle for the full
                adventure.
              </p>
              <Link
                href="/learn/sorting/insertion-sort"
                className="hub-path-link"
              >
                Play Cargo Shuffle →
              </Link>
            </div>
            <HeroLab />
          </div>
        )}
      </details>
    </main>
  );
}
