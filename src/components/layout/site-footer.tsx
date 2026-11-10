import Link from "next/link";
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>Small steps. Big ideas.</p>
      <span>Made for curious minds · 4DS3 portfolio</span>
      <Link href="/about">Behind the project ↗</Link>
    </footer>
  );
}
