import type { WorkItem } from "@/lib/content/types";
import { PageKicker } from "./PageKicker";

export function WorkLayout({ item, children }: { item: WorkItem; children: React.ReactNode }) {
  return (
    <article className="max-w-(--container-prose) mx-auto px-4 md:px-8 py-20">
      <PageKicker>WORK · {item.year} · {item.duration}</PageKicker>
      <h1 className="text-[2rem] font-semibold tracking-tight leading-tight">{item.title}</h1>
      <p className="text-[1.1875rem] italic text-(--color-text-mute) mt-3 mb-5">{item.deck}</p>
      <div className="font-mono text-xs uppercase tracking-wider text-(--color-text-soft) mb-10 pb-5 border-b border-(--color-rule)">
        {item.client && <>{item.client} · </>}{item.role} · {item.scope.join(" · ")}
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        {children}
      </div>
      {item.outcomes.length > 0 && (
        <section className="mt-12 pt-8 border-t border-(--color-rule)">
          <h2 className="text-base font-semibold uppercase tracking-wider text-(--color-patina) mb-3">Outcomes</h2>
          <ul className="list-disc pl-6 text-(--color-text-mute) space-y-1.5">
            {item.outcomes.map((o) => <li key={o}>{o}</li>)}
          </ul>
        </section>
      )}
    </article>
  );
}
