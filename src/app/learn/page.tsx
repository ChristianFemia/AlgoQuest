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
        topic will bring together a lesson, an interactive experiment, a
        challenge, and a quiz.
      </p>
      <div className="notice">
        <strong>A work in progress, with a clear direction.</strong>
        <p>
          Insertion sort is ready: explore the lesson, try the visualizer, and
          test your understanding. The other modules and saved progress are
          still upcoming.
        </p>
      </div>
      <ModuleCatalogue headingLevel={2} />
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
