import { getAllWork } from "@/lib/content/work";
import { WorkCard } from "@/components/cards/WorkCard";
import { SectionHead } from "@/components/chrome/SectionHead";
import { HowIWorkGrid } from "@/components/home/HowIWorkGrid";
import { BookCallButton } from "@/components/booking/BookCallButton";

export const metadata = { title: "Work · Kochie Engineering / Studio" };

export default function WorkIndex() {
  const items = getAllWork();
  return (
    <main>
      <section className="max-w-(--container-ui) mx-auto px-4 md:px-8 py-20">
        <h1 className="text-[2rem] font-semibold tracking-tight">Available for engagements</h1>
        <p className="text-[1.1875rem] text-(--color-text-mute) max-w-[56ch] mt-4">
          A small number of engineering engagements per year — AI security, AWS internals, systems audits.
          Below is how I work; case studies appear as engagements complete.
        </p>
        <div className="mt-8">
          <BookCallButton className="text-sm font-semibold px-5 py-3 rounded-sm bg-(--color-signal) text-(--color-bg-deep) border border-(--color-signal)">
            Book a call →
          </BookCallButton>
        </div>
      </section>
      <HowIWorkGrid />
      <section className="max-w-(--container-ui) mx-auto px-4 md:px-8 py-20">
        <SectionHead title="Case studies" sub={items.length === 0 ? "first one ships soon" : undefined} />
        {items.length === 0 ? (
          <div className="border border-(--color-rule) rounded-sm p-8 bg-(--color-bg-soft) text-(--color-text-mute) max-w-[60ch] italic">
            No completed case studies yet. Check back, or reach out to discuss what&apos;s possible.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => <WorkCard key={item.slug} item={item} />)}
          </div>
        )}
      </section>
    </main>
  );
}
