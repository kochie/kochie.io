import Link from "next/link";

type Props = {
  title: string;
  sub?: string;
  kicker?: string;            // e.g. "// 02 · STUDIO STATUS"
  more?: { href: string; label: string; external?: boolean };
};

export function SectionHead({ title, sub, kicker, more }: Props) {
  return (
    <div className="mb-7">
      {kicker && (
        <div className="font-mono text-[11px] uppercase tracking-widest text-(--color-text-soft) mb-2">
          {kicker}
        </div>
      )}
      <div className="flex items-baseline justify-between">
        <div className="flex items-baseline gap-4">
          <h2 className="text-[2rem] font-semibold tracking-tight leading-tight">{title}</h2>
          {sub && <span className="text-xs text-(--color-text-soft)">{sub}</span>}
        </div>
        {more && (
          more.external ? (
            <a href={more.href} className="text-sm text-(--color-text-mute) border-b border-current hover:text-(--color-patina)">{more.label}</a>
          ) : (
            <Link href={more.href} className="text-sm text-(--color-text-mute) border-b border-current hover:text-(--color-patina)">{more.label}</Link>
          )
        )}
      </div>
    </div>
  );
}
