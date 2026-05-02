import { HowCard } from "@/components/cards/HowCard";
import { SectionHead } from "@/components/chrome/SectionHead";

export function HowIWorkGrid() {
  return (
    <section
      className="px-4 md:px-8 py-20"
      style={{ background: "linear-gradient(180deg, var(--color-patina-soft) 0%, var(--color-bg-deep) 100%)" }}
    >
      <div className="max-w-(--container-ui) mx-auto">
        <SectionHead title="How I work" kicker="// 04 · ENGAGEMENT" />
        <p className="max-w-[60ch] text-(--color-text-mute) text-base mb-7">
          Small scope. Fast feedback. Real numbers. Three engagement shapes — pick whichever fits.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <HowCard shape={1} label="SHAPE 01 · SPRINT" title="Six-week sprint" body="Scope a problem. Ship a thing. Land with a written postmortem and what to do next." />
          <HowCard shape={2} label="SHAPE 02 · AUDIT" title="Audit + roadmap" body="Two weeks deep. A written report, real numbers, and a path forward you can hand to your team." />
          <HowCard shape={3} label="SHAPE 03 · EMBEDDED" title="Embedded fractional" body="Two days a week for a quarter. I work as part of your team — design docs, code reviews, the lot." />
        </div>
      </div>
    </section>
  );
}
