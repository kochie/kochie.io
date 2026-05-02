import Link from "next/link";
import type { Product } from "@/lib/content/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-[--color-bg-soft] border border-[--color-rule] border-t-[3px] border-t-[--color-patina] rounded-sm overflow-hidden transition-transform hover:-translate-y-0.5 hover:border-[--color-text]">
      <div className="h-[200px] border-b border-[--color-rule] flex items-center justify-center text-[--color-text-soft] text-[11px] tracking-widest"
           style={{ background: "linear-gradient(135deg, var(--color-bg-deep), var(--color-bg))" }}>
        SCREENSHOT · {product.title.toUpperCase()}
      </div>
      <div className="p-6">
        <h3 className="text-[1.375rem] font-semibold text-[--color-text] mb-1.5">{product.title}</h3>
        <div className="text-xs text-[--color-patina] font-semibold tracking-wider uppercase mb-3">
          {product.platforms.join(" · ")} · {product.year}
        </div>
        <p className="text-[15px] text-[--color-text-mute] leading-relaxed mb-3.5">{product.deck}</p>
        <div className="text-[13px] text-[--color-text] font-semibold flex gap-2 items-baseline">
          <Link href={`/products/${product.slug}`} className="hover:text-[--color-patina]">
            Studio POV <span className="text-[--color-patina]">→</span>
          </Link>
          <span aria-hidden="true">·</span>
          <a href={product.siteUrl} className="hover:text-[--color-patina]">
            Visit {product.title} ↗
          </a>
        </div>
      </div>
    </div>
  );
}
