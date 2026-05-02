import Link from "next/link";
import { getAllWork } from "@/lib/content/work";
import { WorkCard } from "@/components/cards/WorkCard";
import { SectionHead } from "@/components/chrome/SectionHead";
import { BookCallButton } from "@/components/booking/BookCallButton";

export function SelectedWorkRow() {
  const items = getAllWork().slice(0, 3);
  return (
    <section id="work" className="bg-(--color-bg-deep)">
      <div className="max-w-(--container-ui) mx-auto px-4 md:px-8 py-20">
        <SectionHead title="Selected work" kicker="// 02 · WORK" more={{ href: "/work", label: "All work →" }} />
        {items.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-6 items-stretch">
            {/* Available-for-engagements panel — carries weight while case studies are empty */}
            <div className="bg-(--color-bg-soft) border border-(--color-rule) border-l-[3px] border-l-(--color-patina) rounded-sm p-9 flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-(--color-patina) font-bold mb-3">
                  STATUS · OPEN
                </div>
                <h3 className="text-[1.625rem] font-semibold tracking-tight text-(--color-text) mb-3">
                  Available for engagements.
                </h3>
                <p className="text-[15px] leading-relaxed text-(--color-text-mute) max-w-[52ch]">
                  Case studies land here as engagements complete. Two slots open this quarter — AI security, AWS internals, and systems work. The studio takes a small number of engagements per year so each one ships with real numbers and a written postmortem.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-7">
                <BookCallButton className="text-sm font-semibold px-5 py-3 rounded-sm bg-(--color-signal) text-(--color-bg-deep) border border-(--color-signal) hover:bg-(--color-patina) hover:border-(--color-patina) hover:text-(--color-text) transition-colors">
                  Book a call →
                </BookCallButton>
                <Link href="/work" className="text-sm font-semibold px-5 py-3 rounded-sm border border-(--color-text) text-(--color-text) hover:bg-(--color-text) hover:text-(--color-bg-deep) transition-colors">
                  How I work
                </Link>
              </div>
            </div>
            {/* Quiet placeholder slot — signals "this is where case studies land" */}
            <div className="border border-dashed border-(--color-rule-strong) rounded-sm p-9 bg-(--color-bg-deep) flex flex-col justify-center text-(--color-text-soft)">
              <div className="font-mono text-[11px] uppercase tracking-widest mb-3">
                Reserved · case study slot
              </div>
              <p className="text-[14px] italic leading-relaxed">
                The first named engagement of the studio. Coming soon.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => <WorkCard key={item.slug} item={item} />)}
          </div>
        )}
      </div>
    </section>
  );
}
