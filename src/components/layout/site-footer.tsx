import Link from "next/link";
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>Stay curious. Keep experimenting.</p>
      <span>AlgoQuest · A 4DS3 learning playground</span>
      <Link href="/about">Behind the project</Link>
    </footer>
  );
}
