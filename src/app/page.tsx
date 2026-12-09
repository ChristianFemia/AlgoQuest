import Link from "next/link";
import { ModuleCatalogue } from "@/components/lessons/module-catalogue";
import { HeroLab } from "@/components/playground/hero-lab";
import { Spark } from "@/components/playground/topic-glyph";
export default function Home() {
  return (
    <main id="main">
      <section className="hero playground-hero">
        <div className="hero-copy">
          <div className="hero-badge">
            <span aria-hidden="true">✦</span> THE ALGORITHM PLAYGROUND
          </div>
          <h1>
            Sort the chaos.
            <br />
            <span>Find your flow.</span>
          </h1>
          <p>
            Algorithms make a lot more sense when you can mess with them. Try a
            real step, make a prediction, and see what happens.
          </p>
          <div className="hero-buttons">
            <Link className="button" href="/learn">
              Find your first lab
            </Link>
            <a className="hero-secondary" href="#how-it-works">
              How it works
            </a>
          </div>
          <div className="hero-note">
            <span>8 hands-on labs</span>
            <span>No account. No pressure.</span>
          </div>
          <div className="hero-doodle" aria-hidden="true">
            <Spark />
            <span>Curiosity looks good on you.</span>
          </div>
        </div>
        <HeroLab />
      </section>
      <section
        id="how-it-works"
        className="principles"
        aria-label="How you will learn"
      >
        <div>
          <span aria-hidden="true">◎</span>
          <strong>See the idea.</strong>
          <p>Make the abstract stuff click.</p>
        </div>
        <div>
          <span aria-hidden="true">⌘</span>
          <strong>Get your hands on it.</strong>
          <p>Change the input. Follow the logic.</p>
        </div>
        <div>
          <span aria-hidden="true">✦</span>
          <strong>Test your instincts.</strong>
          <p>Predict a move. Learn from the result.</p>
        </div>
      </section>
      <section className="catalogue-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">YOUR NEXT “AHA!” IS IN HERE</div>
            <h2>
              Pick a lab.
              <br />
              <span>Make something click.</span>
            </h2>
          </div>
          <p className="catalogue-note">
            Eight adventures to train your intuition.
            <br />
            Go in order, or follow your curiosity.
          </p>
        </div>
        <ModuleCatalogue />
      </section>
      <section className="callout">
        <Spark />
        <div>
          <h2>Mistakes are part of the experiment.</h2>
          <p>
            No timers. No lost lives. Just one more chance to figure it out.
          </p>
        </div>
        <Link href="/learn" className="button">
          Let’s try something
        </Link>
      </section>
    </main>
  );
}
