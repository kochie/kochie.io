type Props = { melbourne: string };

export function LiveBar({ melbourne }: Props) {
  return (
    <div className="bg-(--color-bg-deep) text-(--color-text) px-4 py-2.5 grid grid-cols-[1fr_auto_1fr] gap-4 items-center font-mono text-xs">
      <span className="inline-flex items-center gap-1.5 text-(--color-signal) font-bold">
        <span className="w-2 h-2 rounded-full bg-(--color-signal)" style={{ boxShadow: "0 0 6px var(--color-signal)" }} />
        LIVE · STUDIO STATUS
      </span>
      <span className="text-sm tracking-wider">{melbourne} AEST · MELBOURNE</span>
      <span className="text-(--color-text-soft) text-[11px] text-right">data: Open-Meteo · Squiggle · RSS</span>
    </div>
  );
}
