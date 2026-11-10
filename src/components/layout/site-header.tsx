import Link from "next/link";
export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="AlgoQuest home">
        <span className="brand-mark" aria-hidden="true">
          a<span>q</span>
        </span>
        algoquest<span className="brand-dot">.</span>
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/learn">Explore lessons</Link>
        <Link href="/about">
          About the project <span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </header>
  );
}
