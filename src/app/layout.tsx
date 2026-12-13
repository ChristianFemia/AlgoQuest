import { ProgressProvider } from "@/components/progress/progress-provider";
import { progressLessons } from "@/content/progress-specs";
import { PlaygroundMotion } from "@/components/playground/playground-motion";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import "./globals.css";
import "./playground.css";
import "./hub.css";
export const metadata: Metadata = {
  title: {
    default: "AlgoQuest — Make sense of algorithms",
    template: "%s | AlgoQuest",
  },
  description:
    "A playful learning space for data structures and algorithms. Built for curious beginners.",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <ProgressProvider specs={progressLessons}>
          <PlaygroundMotion />
          <div className="site-shell">
            <SiteHeader />
            {children}
            <SiteFooter />
          </div>
        </ProgressProvider>
      </body>
    </html>
  );
}
