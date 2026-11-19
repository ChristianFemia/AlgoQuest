import Link from "next/link";
import { ModuleCatalogue } from "@/components/lessons/module-catalogue";
export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="tiny-star" aria-hidden="true">
              ✳
            </span>{" "}
            A little curiosity goes a long way
          </div>
          <h1>
            Big ideas.
            <br />
            Small steps.
            <br />
            <span>Real understanding.</span>
          </h1>
          <p>
            Algorithms don’t have to feel like a puzzle with missing pieces. See
            how they work, try things out, and make the ideas your own.
          </p>
          <Link className="button" href="/learn">
            Explore the learning path <span aria-hidden="true">↗</span>
          </Link>
          <div className="hero-note">
            <span aria-hidden="true">✓</span> Beginner-friendly{" "}
            <span aria-hidden="true">·</span> No account needed
          </div>
        </div>
        <div
          className="hero-art"
          role="img"
          aria-label="Illustration of insertion sort: the numbers 2, 4, 7, 3, 9, with 3 selected as the next key to insert into the sorted prefix 2, 4, 7."
        >
          <div className="art-top">
            <span className="live-dot" /> INSIDE THE ALGORITHM{" "}
            <span>01 / 05</span>
          </div>
          <div className="art-heading">A place for every number.</div>
          <div className="array-stage">
            {[2, 4, 7, 3, 9].map((n, i) => (
              <div key={n} className={`array-item item-${i}`}>
                <span className="bar" style={{ height: `${45 + n * 12}px` }}>
                  {n}
                </span>
                <small>{i}</small>
              </div>
            ))}
          </div>
          <div className="sorted-label">← sorted prefix →</div>
          <div className="key-label">↑ next key</div>
          <div className="art-caption">
            <span className="code-tag">insertion_sort</span>
            <span>One step at a time.</span>
          </div>
          <div className="floating-note">
            <span aria-hidden="true">✦</span> Oh, now it clicks.
          </div>
        </div>
      </section>
      <section className="principles" aria-label="How you will learn">
        <div>
          <span>01</span>
          <strong>See the idea.</strong>
          <p>Clear explanations. Real examples.</p>
        </div>
        <div>
          <span>02</span>
          <strong>Try it yourself.</strong>
          <p>Change the input. Follow each step.</p>
        </div>
        <div>
          <span>03</span>
          <strong>Make it stick.</strong>
          <p>Play, predict, and test what you know.</p>
        </div>
      </section>
      <section className="catalogue-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Your next “aha!” starts here</div>
            <h2>Meet the building blocks.</h2>
          </div>
          <Link className="text-link" href="/learn">
            View learning path ↗
          </Link>
        </div>
        <p className="section-intro">
          Six learning modules. Plenty of room to experiment.
          <br />
          Start with insertion sort, then explore data structures, searching,
          and merge sort.
        </p>
        <ModuleCatalogue />
      </section>
      <section className="callout">
        <span aria-hidden="true">✳</span>
        <div>
          <h2>Understanding beats memorizing.</h2>
          <p>
            We’re building a space where you can ask “why?”, make mistakes, and
            try again.
          </p>
        </div>
        <Link href="/about" className="text-link">
          Meet the project ↗
        </Link>
      </section>
    </main>
  );
}
