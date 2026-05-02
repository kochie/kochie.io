import type { Fixture } from "@/lib/squiggle";

type Props = { fixture: Fixture | null };

export function LiveStrip({ fixture }: Props) {
  if (!fixture) return null;
  const date = new Date(fixture.date);
  const day = date.toLocaleString("en-AU", { weekday: "short" });
  const time = date.toLocaleString("en-AU", { hour: "2-digit", minute: "2-digit", hour12: false });
  return (
    <div className="bg-[--color-bg] border-t border-[--color-rule] px-4 py-3 flex gap-7 font-mono text-[13px] text-[--color-text-mute] overflow-hidden">
      <span className="inline-flex items-center gap-2 whitespace-nowrap">
        <strong className="text-[--color-text] font-semibold">AFL</strong>
        <span aria-hidden>·</span>
        {fixture.home} vs {fixture.away}
        <span aria-hidden>·</span>
        {day} {time} {fixture.venue}
        <span className="text-[--color-patina] font-bold">· R{fixture.round}</span>
      </span>
    </div>
  );
}
