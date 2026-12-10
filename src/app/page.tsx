import { BossTeaser } from "@/components/boss/boss-teaser";
import Link from "next/link";
import { ModuleCatalogue } from "@/components/lessons/module-catalogue";
import { HeroLab } from "@/components/playground/hero-lab";
import { Pip } from "@/components/adventures/pip";
import { ProgressOverview } from "@/components/progress/progress-view";
import { progressLessons } from "@/content/progress-specs";
export default function Home() {
  return (
    <main id="main" className="quest-home">
      <section className="quest-launch" aria-labelledby="launch-title">
        <div className="quest-launch-copy">
          <span className="hero-badge">
            <span aria-hidden="true">✦</span> WELCOME TO MISSION CONTROL
          </span>
          <h1 id="launch-title">
            Small moves.
            <br />
            <span>Big discoveries.</span>
          </h1>
          <p>
            Join Pip for a little algorithm adventure. Move the cargo, crack the
            pattern, and see your ideas come to life. One challenge at a time.
          </p>
          <div className="hero-buttons">
            <Link className="button" href="/learn">
              Choose your mission <span aria-hidden="true">↗</span>
            </Link>
            <a className="hero-secondary" href="#try-a-move">
              Try a move first
            </a>
          </div>
          <div className="hero-note">
            <span>8 playable lessons</span>
            <span>No timers. Unlimited retries.</span>
          </div>
        </div>
        <div className="quest-launch-scene">
          <div className="launch-scene-top">
            <span>
              <i /> PIP IS READY
            </span>
            <span>MISSION 01 / 08</span>
          </div>
          <div className="launch-orbit" aria-hidden="true">
            <span>✦</span>
            <span>✧</span>
            <span>✦</span>
          </div>
          <div className="launch-pip">
            <Pip mood="cheer" />
          </div>
          <div className="launch-cargo" aria-hidden="true">
            <span>4</span>
            <span>2</span>
            <span>3</span>
            <span>→</span>
            <span>?</span>
          </div>
          <div className="launch-brief">
            <span className="eyebrow">
              YOUR FIRST ADVENTURE · CARGO SHUFFLE
            </span>
            <h2>
              A little chaos.
              <br />A clever next move.
            </h2>
            <p>Help Pip put the launch dock in order.</p>
            <Link href="/learn/sorting/insertion-sort">
              Enter the sorting mission <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
      <div className="quest-home-progress">
        <ProgressOverview compact lessons={progressLessons} />
      </div>
      <section className="quest-loop" aria-label="How a mission works">
        <div>
          <span>01</span>
          <strong>Make a prediction.</strong>
          <p>Follow your hunch. You don’t have to know yet.</p>
        </div>
        <div>
          <span>02</span>
          <strong>Make your move.</strong>
          <p>Push, sort, search. Watch what changes.</p>
        </div>
        <div>
          <span>03</span>
          <strong>Make it click.</strong>
          <p>Discover the rule. Take it to the next challenge.</p>
        </div>
      </section>
      <section
        id="try-a-move"
        className="quest-demo home-band home-workshop"
        aria-labelledby="demo-title"
      >
        <div>
          <span className="eyebrow">A TINY TASTE OF THE ADVENTURE</span>
          <h2 id="demo-title">
            Go on.
            <br />
            <span>Move something.</span>
          </h2>
          <p>
            This is a real sorting algorithm. Step through it, follow the held
            number, and watch the order emerge.
          </p>
          <Link className="hero-secondary" href="/learn/sorting/insertion-sort">
            Play the full mission <span aria-hidden="true">→</span>
          </Link>
        </div>
        <HeroLab />
      </section>
      <section className="catalogue-section home-band home-catalogue">
        <div className="section-heading">
          <div>
            <div className="eyebrow">PICK YOUR NEXT DISCOVERY</div>
            <h2>
              Eight missions.
              <br />
              <span>Your kind of adventure.</span>
            </h2>
          </div>
          <p className="catalogue-note">
            A cargo dock. A signal hunt. A collision workshop.
            <br />
            Same curious brain. New ways to use it.
          </p>
        </div>
        <ModuleCatalogue />
      </section>
      <div className="home-band home-finale">
        <BossTeaser />
        <section className="quest-signoff">
          <Pip mood="encourage" />
          <div>
            <h2>Wrong turns welcome.</h2>
            <p>No lost lives. No rush. Every retry is another clue.</p>
          </div>
          <Link href="/learn" className="button">
            Let’s figure it out
          </Link>
        </section>
      </div>
    </main>
  );
}
