import Link from "next/link";

type Props = {
  title: string;
  sub?: string;
  more?: { href: string; label: string; external?: boolean };
};

export function SectionHead({ title, sub, more }: Props) {
  return (
    <div className="flex items-baseline justify-between mb-7">
      <div className="flex items-baseline gap-4">
        <h2 className="text-[2rem] font-semibold tracking-tight leading-tight">{title}</h2>
        {sub && <span className="text-xs text-[--color-text-soft]">{sub}</span>}
      </div>
      {more && (
        more.external ? (
          <a href={more.href} className="text-sm text-[--color-text-mute] border-b border-current hover:text-[--color-patina]">
            {more.label}
          </a>
        ) : (
          <Link href={more.href} className="text-sm text-[--color-text-mute] border-b border-current hover:text-[--color-patina]">
            {more.label}
          </Link>
        )
      )}
    </div>
  );
}
