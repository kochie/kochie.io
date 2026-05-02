export function TagPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[11px] px-2 py-0.5 rounded-sm border border-[--color-rule] text-[--color-text-mute] bg-[--color-bg]">
      {children}
    </span>
  );
}
