import { ProgressProvider } from "@/components/progress/progress-provider";
import { progressLessons } from "@/content/progress-specs";
import { PlaygroundMotion } from "@/components/playground/playground-motion";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import "./globals.css";
import "./playground.css";
import "./hub.css";
import "./polish.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://algoquest.christianfemia.com"),
  applicationName: "AlgoQuest",
  openGraph: {
    type: "website",
    siteName: "AlgoQuest",
    title: "AlgoQuest — Your next algorithm adventure",
    description:
      "Join Pip for eight hands-on algorithm missions. Predict, experiment, and take on the final boss. No timers. Unlimited retries.",
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: "AlgoQuest — Your next algorithm adventure",
    description:
      "Eight hands-on missions, one curious robot, and a final boss. Learn algorithms one move at a time.",
  },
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
