import type { Product } from "@/lib/content/types";
import { PageKicker } from "./PageKicker";

export function ProductLayout({ product, children }: { product: Product; children: React.ReactNode }) {
  return (
    <article className="max-w-(--container-prose) mx-auto px-4 md:px-8 py-20">
      <PageKicker>PRODUCT · {product.year}</PageKicker>
      <h1 className="text-[2rem] font-semibold tracking-tight leading-tight">{product.title}</h1>
      <p className="text-[1.25rem] text-(--color-patina) mt-2 mb-1">{product.tagline}</p>
      <p className="text-[1.1875rem] italic text-(--color-text-mute) mb-5">{product.deck}</p>
      <div className="font-mono text-xs uppercase tracking-wider text-(--color-text-soft) mb-10 pb-5 border-b border-(--color-rule)">
        {product.platforms.join(" · ")}{product.oss && " · open source"}
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        {children}
      </div>
      <section className="mt-12 pt-8 border-t border-(--color-rule) flex gap-3 flex-wrap">
        <a href={product.siteUrl} className="text-sm font-semibold px-5 py-3 rounded-sm bg-(--color-signal) text-(--color-bg-deep)">
          Visit {product.title} ↗
        </a>
        {product.repoUrl && (
          <a href={product.repoUrl} className="text-sm font-semibold px-5 py-3 rounded-sm border border-(--color-text) text-(--color-text)">
            View source ↗
          </a>
        )}
      </section>
    </article>
  );
}
