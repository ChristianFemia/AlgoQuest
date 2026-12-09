import type { Metadata } from "next";
import { ProgressOverview } from "@/components/progress/progress-view";
import { progressLessons } from "@/content/progress-specs";
export const metadata: Metadata = { title: "Your progress" };
export default function ProgressPage() {
  return (
    <main id="main" className="inner-page">
      <span className="eyebrow">Small steps. Real progress.</span>
      <h1>Your learning journey.</h1>
      <p className="page-intro">
        A little practice becomes a lot of understanding. Pick up where you left
        off.
      </p>
      <ProgressOverview lessons={progressLessons} />
    </main>
  );
}
