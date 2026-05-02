type Props = { melbourne: string };

export function LiveBar({ melbourne }: Props) {
  return (
    <div className="bg-(--color-bg-deep) text-(--color-text) px-4 py-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-xs">
      <span className="inline-flex items-center gap-1.5 text-(--color-signal) font-bold whitespace-nowrap">
        <span className="w-2 h-2 rounded-full bg-(--color-signal)" style={{ boxShadow: "0 0 6px var(--color-signal)" }} />
        LIVE · STUDIO STATUS
      </span>
      <span className="text-sm tracking-wider whitespace-nowrap">{melbourne} AEST · MELBOURNE</span>
      <span className="text-(--color-text-soft) text-[11px] whitespace-nowrap">data: Open-Meteo · Squiggle · RSS</span>
    </div>
  );
}
