"use client";
import { useEffect, useState } from "react";
import { AvailabilityPill } from "@/components/chrome/AvailabilityPill";
import { Ridgeline } from "@/components/chrome/Ridgeline";
import { BookCallButton } from "@/components/booking/BookCallButton";
import { TrustLine } from "@/components/home/TrustLine";
import type { ReactNode } from "react";
import type { LatestCommit } from "@/lib/github";
import type { NowState } from "@/lib/now";

function useScrollY(maxY = 600) {
  const [y, setY] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setY(Math.min(window.scrollY, maxY)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); };
  }, [maxY]);
  return y;
}

type Props = {
  slotsOpen: number;
  quarter: string;
  /** Right column slot — Sky Chart goes here once Phase 4 lands. */
  aside?: ReactNode;
  latestCommit?: LatestCommit | null;
  now?: NowState;
};

export function Hero({ slotsOpen, quarter, aside, latestCommit, now }: Props) {
  const y = useScrollY(600);
  const textTranslate = `translate3d(0, ${(-12 * y / 600).toFixed(2)}px, 0)`;
  const chartKinetic = `translate3d(0, ${(-8 * y / 600).toFixed(2)}px, 0)`;

  return (
    <section className="relative pb-16">
      <div className="max-w-(--container-ui) mx-auto px-4 md:px-8 pt-20 pb-12 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center relative z-10">
        <div className="lg:z-10" style={{ transform: textTranslate }}>
          <AvailabilityPill slotsOpen={slotsOpen} quarter={quarter} />
          <h1 className="hero-h1 text-[3rem] sm:text-[3.75rem] lg:text-[5.25rem] leading-[0.95] font-semibold max-w-[12ch]">
            A studio of one.
            <span className="block text-[1.75rem] sm:text-[2.1875rem] lg:text-[3.0625rem] leading-[1] font-normal italic text-(--color-patina) mt-2">
              Melbourne.
            </span>
          </h1>
          <p className="text-[1.1875rem] leading-relaxed text-(--color-text-mute) max-w-[50ch] mt-7 mb-8">
            Rob Koch builds small, sharp software and writes about how it gets made. Available for a small number of engineering engagements per year — AI security, AWS internals, and systems work.
          </p>
          <div className="flex gap-3">
            <a href="#work" className="text-sm font-semibold px-5 py-3 rounded-sm bg-(--color-signal) text-(--color-bg-deep) border border-(--color-signal) hover:bg-(--color-patina) hover:border-(--color-patina) hover:text-(--color-text) transition-colors">
              See selected work →
            </a>
            <BookCallButton className="text-sm font-semibold px-5 py-3 rounded-sm border border-(--color-text) text-(--color-text) hover:bg-(--color-text) hover:text-(--color-bg-deep) transition-colors">
              Book a call
            </BookCallButton>
          </div>
          <TrustLine
            currently={now?.currently}
            latestCommit={latestCommit}
            recentShip={now?.recentShip}
          />
        </div>
        {/* Outer div handles the lg x-shift; inner handles the y kinetic (separate
            elements so Tailwind class and inline style don't fight for `transform`). */}
        <div className="relative lg:-translate-x-8 lg:z-0">
          <div style={{ transform: chartKinetic }}>
            {aside}
          </div>
        </div>
      </div>
      {/* Distant Melbourne ridgeline — subtle silhouette, fades from transparent so the
          hero ground reads as the dominant surface and the skyline as a horizon, not a wall. */}
      <div
        className="absolute inset-x-0 bottom-0 h-[68px] pointer-events-none text-(--color-patina)"
        style={{
          maskImage: "linear-gradient(to top, black 60%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to top, black 60%, transparent 100%)",
        }}
      >
        <Ridgeline className="absolute bottom-0 w-full h-full opacity-55" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-(--color-bg-deep)" />
    </section>
  );
}
