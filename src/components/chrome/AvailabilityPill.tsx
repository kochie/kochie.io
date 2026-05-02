type Props = { slotsOpen: number; quarter: string };

export function AvailabilityPill({ slotsOpen, quarter }: Props) {
  return (
    <span className="inline-flex items-baseline gap-3 text-xs text-(--color-text-mute) mb-6 px-3 py-1.5 border border-(--color-rule-strong) rounded-full bg-(--color-bg-soft)">
      <span
        className="w-2 h-2 rounded-full bg-(--color-patina)"
        style={{ boxShadow: "0 0 8px color-mix(in oklab, var(--color-patina) 40%, transparent)" }}
        aria-hidden="true"
      />
      <strong className="text-(--color-text) font-semibold">Available</strong>
      <span aria-hidden="true">·</span>
      <span>{slotsOpen} engagement {slotsOpen === 1 ? "slot" : "slots"} open · {quarter}</span>
    </span>
  );
}
