import { BossTeaser } from "@/components/boss/boss-teaser";
import { ProgressOverview } from "@/components/progress/progress-view";
import { progressLessons } from "@/content/progress-specs";
import type { Metadata } from "next";
import { ModuleCatalogue } from "@/components/lessons/module-catalogue";
export const metadata: Metadata = { title: "Learning path" };
export default function Learn() {
  return (
    <main id="main" className="inner-page">
      <div className="eyebrow">Start with curiosity</div>
      <h1>Your learning path.</h1>
      <p className="page-intro">
        Build your intuition for sorting, data structures, and searching. Each
        mission combines explanations, interactive experiments, challenges, and
        a quiz.
      </p>
      <div className="notice">
        <strong>Eight missions. One final boss.</strong>
        <p>
          Follow the lessons in order or choose a topic. Your place and best
          scores save on this browser; every mission stays open.
        </p>
      </div>
      <ProgressOverview compact lessons={progressLessons} />
      <ModuleCatalogue headingLevel={2} />
      <BossTeaser />
      <section className="next-step">
        <h2>New to algorithms?</h2>
        <p>
          An algorithm is a precise sequence of steps for solving a problem. A
          data structure organizes information so those steps can work
          efficiently. We’ll explore both, one example at a time.
        </p>
      </section>
    </main>
  );
}
