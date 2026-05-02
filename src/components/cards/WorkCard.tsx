import Link from "next/link";
import type { WorkItem } from "@/lib/content/types";
import { TagPill } from "./TagPill";

export function WorkCard({ item }: { item: WorkItem }) {
  const isUpcoming = item.status === "reserved";
  return (
    <Link
      href={`/work/${item.slug}`}
      className={`block bg-[--color-bg-soft] border border-[--color-rule] rounded-sm overflow-hidden border-t-[3px] border-t-[--color-signal] transition-transform hover:-translate-y-0.5 hover:border-[--color-text] hover:border-t-[--color-patina] ${isUpcoming ? "border-t-[--color-rule-strong]" : ""}`}
    >
      <div className="h-[168px] border-b border-[--color-rule] flex items-center justify-center text-[--color-text-soft] text-[11px] tracking-widest"
           style={{
             backgroundImage: "radial-gradient(circle at 50% 65%, color-mix(in oklab, var(--color-signal) 18%, transparent) 0%, transparent 70%), linear-gradient(135deg, var(--color-bg-deep) 0%, var(--color-bg) 100%)"
           }}>
        FIG. {item.constellation.toUpperCase()}
      </div>
      <div className={`p-5 pt-4 ${isUpcoming ? "opacity-60" : ""}`}>
        <div className="text-xs text-[--color-text-soft] tracking-wider mb-2 font-medium">
          <span className="text-[--color-text] font-semibold">{item.year}</span> · {item.duration} · {item.scope[0]}
        </div>
        <h3 className="text-lg font-semibold text-[--color-text] mb-2">{item.title}</h3>
        <p className={`text-sm text-[--color-text-mute] leading-snug mb-3.5 ${isUpcoming ? "italic" : ""}`}>{item.deck}</p>
        <div className="flex flex-wrap gap-1.5">
          {item.scope.map((s) => <TagPill key={s}>{s}</TagPill>)}
        </div>
      </div>
    </Link>
  );
}
