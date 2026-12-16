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
        AlgoQuest is a McMaster 4DS3 Data Structures and Algorithms portfolio
        project for beginners, especially students ages 13–17.
      </p>
      <h2>The learning problem</h2>
      <p>
        Static diagrams can make algorithms feel mysterious. AlgoQuest connects
        plain-language explanations with real algorithm execution, so learners
        can change an input and understand each resulting step.
      </p>
      <h2>Built around the computer science</h2>
      <p>
        Pure algorithm engines produce the immutable snapshots used by
        visualizers, challenges, and missions. The lessons explain their
        assumptions and distinguish the underlying algorithm’s running time from
        the cost of recording a teaching trace. Operation counts measure defined
        algorithm actions, rather than wall-clock performance.
      </p>
      <h2>Eight missions and a final boss</h2>
      <p>
        Explore insertion sort, stacks, queues, circular queues, binary search,
        merge sort, linear search, and hash tables. Each lesson has a guided
        adventure, separate Notes and Sandbox views, challenges, and a quiz.
        Launch Control combines sorting, searching, and FIFO dispatch in one
        final mission.
      </p>
      <h2>Privacy and saved progress</h2>
      <p>
        There are no accounts, analytics, or personal-data collection. Progress
        stays in this browser’s local storage and does not sync across devices
        or website addresses. If storage is blocked, learning still works for
        the current visit.
      </p>
      <p>
        My progress can reset lesson checkpoints and scores. The final boss
        saves separately; restarting it preserves the earned badge. Clear this
        site’s browser data to remove both lesson and boss records.
      </p>
      <h2>Credits and project links</h2>
      <p>
        Course materials informed the curriculum. The explanations, games, and
        Pip artwork are implemented for this project. Codex assisted
        development, testing, and documentation. Original lecture files are not
        distributed with the site.
      </p>
      <p>
        <a href="https://github.com/ChristianFemia/AlgoQuest">
          Source repository
        </a>{" "}
        · <a href="https://algoquest.christianfemia.com">Live demo</a>. The
        source repository is public.
      </p>
      <h2>The portfolio</h2>
      <p>
        The course submission is a separate PDF explaining the problem, design
        choices, complexity, testing, and limitations, with links to the working
        site and source code.
      </p>
    </main>
  );
}
