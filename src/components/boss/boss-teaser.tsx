import Link from "next/link";
export function BossTeaser() {
  return (
    <section className="boss-teaser" aria-labelledby="boss-teaser-title">
      <span className="boss-teaser-icon" aria-hidden="true">
        ⌁
      </span>
      <div>
        <span className="eyebrow">FINAL BOSS · THREE CONNECTED CHALLENGES</span>
        <h2 id="boss-teaser-title">The Glitch at Launch Control.</h2>
        <p>
          Sort the cargo. Find the power supply. Unjam the launch queue. Put
          your skills together in one mission.
        </p>
      </div>
      <Link className="button" href="/boss">
        Face The Glitch <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
