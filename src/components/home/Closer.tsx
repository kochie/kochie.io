import { Filigree } from "@/components/chrome/Filigree";
import { NOW } from "@/lib/now";

export function Closer() {
  return (
    <section className="max-w-(--container-ui) mx-auto px-4 md:px-8 py-20 border-t border-(--color-rule)">
      <div className="font-mono text-[11px] uppercase tracking-widest text-(--color-text-soft) mb-4">
        // COLOPHON
      </div>
      <div className="max-w-[58ch]">
        <p className="text-[1.25rem] leading-[1.55] text-(--color-text)">
          Built and maintained by Rob in Melbourne. {NOW.reading && (<>Currently reading {NOW.reading}.</>)} The site itself is a Next.js 16 app on Vercel — Geist Sans, Tailwind v4, MDX content, the Sky Chart is hand-drawn SVG with real Hipparcos catalog data, the Live Studio dashboard pulls from Open-Meteo, Squiggle, and the GitHub commits API. Source on GitHub.
        </p>
      </div>
      <div className="mt-7 text-(--color-signal) opacity-70">
        <Filigree width={180} />
      </div>
    </section>
  );
}
