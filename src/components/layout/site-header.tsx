import Link from "next/link";
import { MotionToggle } from "@/components/playground/motion-toggle";
export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="AlgoQuest home">
        <span className="brand-mark" aria-hidden="true">
          a<span>q</span>
        </span>
        algoquest<span className="brand-dot">.</span>
      </Link>
      <div className="header-actions">
        <nav aria-label="Main navigation">
          <Link href="/learn">Explore the labs</Link>
          <Link href="/progress">My progress</Link>
          <Link href="/about">About</Link>
        </nav>
        <MotionToggle />
      </div>
    </header>
  );
}
