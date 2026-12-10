import type { Metadata } from "next";
import SiteFrame from "@/components/layout/SiteFrame";
import ScrollLineSegment from "@/components/motion/ScrollLineSegment";

export const metadata: Metadata = {
  title: "Scroll line playground",
  robots: { index: false, follow: false },
};

const samples = [
  { title: "Paper section", theme: "paper" },
  { title: "Dark section", theme: "dark" },
  { title: "Maroon section", theme: "maroon-deep" },
  { title: "Light section", theme: "light" },
  { title: "Dark section", theme: "dark" },
];

export default function ScrollLinePlayground() {
  return (
    <SiteFrame>
      <main className="line-playground">
        <header className="line-playground-intro">
          <p className="eyebrow">Development playground · noindex</p>
          <h1 className="display-xl">Scroll line system</h1>
          <p>
            Scroll through the independently drawn section segments to check
            their alignment, progress, responsive position, and theme colors.
          </p>
        </header>
        {samples.map((sample, index) => (
          <section
            className="line-playground-panel"
            data-scrollline-section
            data-theme={sample.theme}
            key={`${index}-${sample.theme}`}
          >
            <ScrollLineSegment />
            <p className="eyebrow">
              Segment {String(index + 1).padStart(2, "0")}
            </p>
            <h2>{sample.title}</h2>
            <p>
              Each section owns a simple line segment. Its endpoints should
              meet the next section&apos;s segment without a visible break.
            </p>
          </section>
        ))}
      </main>
    </SiteFrame>
  );
}
