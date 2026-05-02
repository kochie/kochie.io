import { AvailabilityPill } from "@/components/chrome/AvailabilityPill";
import { Ridgeline } from "@/components/chrome/Ridgeline";
import { BookCallButton } from "@/components/booking/BookCallButton";
import type { ReactNode } from "react";

type Props = {
  slotsOpen: number;
  quarter: string;
  /** Right column slot — Sky Chart goes here once Phase 4 lands. */
  aside?: ReactNode;
};

export function Hero({ slotsOpen, quarter, aside }: Props) {
  return (
    <section className="relative pb-16">
      <div className="max-w-(--container-ui) mx-auto px-4 md:px-8 pt-20 pb-12 grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 items-center relative z-10">
        <div>
          <AvailabilityPill slotsOpen={slotsOpen} quarter={quarter} />
          <h1 className="text-[4.5rem] leading-[0.95] font-semibold -tracking-[0.025em] max-w-[12ch]">
            A studio of one.
            <span className="block text-[2.625rem] leading-[1] font-normal italic text-(--color-patina) mt-2">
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
        </div>
        <div>{aside}</div>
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
