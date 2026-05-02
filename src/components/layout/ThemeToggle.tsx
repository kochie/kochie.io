"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";
  const next = isDark ? "light" : "dark";
  const label = mounted ? (isDark ? "DARK" : "LIGHT") : "···";

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      className="font-mono text-xs uppercase tracking-wider px-2 py-0.5 border border-(--color-rule) rounded-full inline-flex items-center gap-1.5 text-(--color-text-soft) hover:text-(--color-text)"
      aria-label={`Switch to ${next} mode`}
    >
      <span
        className="w-2 h-2 rounded-full bg-(--color-signal)"
        style={{ boxShadow: "0 0 6px var(--color-signal)" }}
        aria-hidden="true"
      />
      {label}
    </button>
  );
}
