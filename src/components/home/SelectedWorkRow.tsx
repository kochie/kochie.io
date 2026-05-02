import Link from "next/link";
import { getAllWork } from "@/lib/content/work";
import { WorkCard } from "@/components/cards/WorkCard";
import { SectionHead } from "@/components/chrome/SectionHead";

export function SelectedWorkRow() {
  const items = getAllWork().slice(0, 3);
  return (
    <section id="work" className="max-w-[--container-ui] mx-auto px-8 py-20 bg-[--color-bg-deep]">
      <SectionHead title="Selected work" more={{ href: "/work", label: "All work →" }} />
      {items.length === 0 ? (
        <div className="border border-[--color-rule] rounded-sm p-9 bg-[--color-bg-soft] text-[--color-text-mute] max-w-[60ch]">
          <p className="text-base leading-relaxed">
            <strong className="text-[--color-text] font-semibold">Available for engagements.</strong>{" "}
            Case studies appear here as engagements complete. In the meantime, see <Link href="/work" className="underline decoration-[--color-patina] underline-offset-2 hover:text-[--color-patina]">how I work</Link> or <a href="https://cal.com/kochie" className="underline decoration-[--color-patina] underline-offset-2 hover:text-[--color-patina]">book a call</a>.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item) => <WorkCard key={item.slug} item={item} />)}
        </div>
      )}
    </section>
  );
}
