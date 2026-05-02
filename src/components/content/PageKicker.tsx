export function PageKicker({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-xs uppercase tracking-widest text-(--color-text-soft) mb-3">
      {children}
    </div>
  );
}
