import type { Metadata } from "next";
export const metadata: Metadata = { title: "About" };
export default function About() {
  return (
    <main id="main" className="inner-page prose">
      <div className="eyebrow">The idea behind AlgoQuest</div>
      <h1>
        Less abstract.
        <br />
        More “aha!”
      </h1>
      <p className="page-intro">
        AlgoQuest is a 4DS3 Data Structures and Algorithms portfolio project,
        designed for beginners, especially students ages 13–17.
      </p>
      <h2>The learning problem</h2>
      <p>
        Static diagrams can make algorithms feel mysterious. AlgoQuest aims to
        connect plain-language explanations with real algorithm execution, so
        learners can change an input and understand each resulting step.
      </p>
      <h2>Built around the computer science</h2>
      <p>
        Algorithm engines are separate from the interface. The same tested steps
        power the insertion-sort visualizer and challenge. Complexity
        explanations will make assumptions explicit and distinguish educational
        operation counts from wall-clock performance.
      </p>
      <h2>Where we are now</h2>
      <p>
        The insertion-sort lesson is ready, with step-by-step playback, custom
        inputs, Sorting Detective, and a quiz. The stacks lesson adds a
        card-stack simulator and prediction exercise. Queues and circular queues
        add FIFO simulations, wraparound, and prediction challenges. Binary
        Search and Merge Sort include step-by-step traces and quizzes. Saved
        progress is upcoming.
      </p>
      <h2>Privacy and access</h2>
      <p>
        The initial site has no accounts, analytics, or personal-data
        collection. Future progress will be stored in your own browser and may
        be cleared with browser data.
      </p>
      <h2>The portfolio</h2>
      <p>
        The final course submission is a separate PDF explaining the problem,
        design decisions, complexity, testing, and limitations. A public
        repository and live demo will support it; links will be added once
        approved and available.
      </p>
    </main>
  );
}
