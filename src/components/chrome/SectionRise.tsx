"use client";
import { useEffect, useRef, type ReactNode } from "react";

/** Wraps a section so it fades + rises 12px on first entry into the viewport.
 *  Native CSS scroll-driven animations handle this in Chromium 115+ and
 *  Safari TP automatically; this component layers an IntersectionObserver
 *  fallback for Firefox + older Safari. The animation is identical either
 *  way; the fallback just toggles a class to start it. */
export function SectionRise({ children, className = "", as: As = "section" }: {
  children: ReactNode;
  className?: string;
  as?: "section" | "div";
}) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (CSS.supports?.("animation-timeline: view()")) return; // native handles it
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { el.classList.add("section-rise--in"); io.unobserve(el); }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <As ref={ref as never} className={`section-rise ${className}`}>{children}</As>;
}
