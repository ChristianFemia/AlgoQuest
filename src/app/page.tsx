import { MissionHub, type HubMission } from "@/components/home/mission-hub";
import { progressLessons } from "@/content/progress-specs";
import { lessons } from "@/content/lessons";
import { adventureMeta } from "@/content/adventure-meta";
import { createAdventure } from "@/lib/adventures/missions";
import { AdventureBoard } from "@/components/adventures/lesson-adventure";
import { GearIcon } from "@/components/adventures/stack-adventure";
export default function Home() {
  const missions: HubMission[] = lessons
    .filter((l) => l.reviewStatus === "published" && l.visualizer)
    .map((lesson) => {
      const kind = lesson.visualizer!;
      const spec = progressLessons.find((s) => s.slug === lesson.slug)!;
      const adventure = kind === "stack" ? undefined : createAdventure(kind);
      return {
        ...spec,
        title: lesson.title,
        ...adventureMeta[kind],
        minutes: lesson.estimatedMinutes,
        kind,
        scene: adventure ? (
          <>
            <span className="eyebrow">{adventure.board}</span>
            <AdventureBoard
              kind={adventure.kind}
              frame={adventure.chapters[0].frames[0]}
            />
          </>
        ) : (
          <>
            <span className="eyebrow">GEAR TUBE · TOP FIRST</span>
            <div className="hub-gear">
              <GearIcon item="Map" />
              <strong>Map</strong>
              <span>top</span>
            </div>
          </>
        ),
      };
    });
  return <MissionHub missions={missions} />;
}
