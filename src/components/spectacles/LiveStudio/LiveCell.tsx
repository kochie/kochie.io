type Props = { label: string; value: string; meta?: string };

export function LiveCell({ label, value, meta }: Props) {
  return (
    <div className="p-4 border-r border-[--color-rule] last:border-r-0">
      <div className="text-[11px] text-[--color-patina] font-bold tracking-wider uppercase mb-2">{label}</div>
      <div className="text-[17px] text-[--color-text] font-semibold leading-snug">{value}</div>
      {meta && <div className="text-[11px] text-[--color-text-soft] mt-1 font-mono">{meta}</div>}
    </div>
  );
}
