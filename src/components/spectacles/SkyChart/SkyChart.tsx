"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { SOUTHERN_CROSS, POINTERS, BACKGROUND_STARS, type CatalogStar } from "@/lib/sky-data";
import { localSiderealTime, MELBOURNE_LAT, MELBOURNE_LON } from "@/lib/time";
import { equatorialToHorizontal, stereographicProject } from "@/lib/astronomy";
import type { StudioNode } from "./asterism";

const SIZE = 360;
const CENTER = SIZE / 2;
const RADIUS = SIZE * 0.46;

type Layer = "both" | "studio" | "sky";

type Props = {
  asterism: StudioNode[];
  initialDate: string;
};

function magnitudeRadius(mag: number): number {
  if (mag < 1) return 2.4;
  if (mag < 1.5) return 2.0;
  if (mag < 2) return 1.6;
  if (mag < 2.5) return 1.3;
  if (mag < 3.5) return 0.9;
  return 0.6;
}

/** Round to 3 decimals to keep server and client SSR output bit-identical
 *  despite Math.sin/cos ULP-level differences between V8 platforms. */
const round3 = (n: number) => Math.round(n * 1000) / 1000;

function projectToChart(star: CatalogStar, lstHours: number) {
  const { altitude, azimuth } = equatorialToHorizontal(star.ra, star.dec, lstHours, MELBOURNE_LAT);
  if (altitude < -10) return null;
  const { x, y } = stereographicProject(altitude, azimuth);
  return { cx: round3(CENTER + x * RADIUS), cy: round3(CENTER + y * RADIUS) };
}

// Each cycling label is held for ~9s of stable visibility, with the line-draw
// and panel-fade entrance taking ~2s and the exit fade ~600ms. Total slot = 12s.
const STUDIO_FLICKER_MS = 12000;

// Label panel layout — both the always-on studio panel and the cycling
// product/engagement panel anchor on the right side, leaving the left half
// for the asterism cluster and its connecting lines. Coordinates are in
// viewBox units (0–360) so they're independent of rendered size.
const STUDIO_PANEL = { x: 208, y: 48, w: 142, h: 22 } as const;
const CYCLE_PANEL = { x: 208, y: 288, w: 142, h: 22 } as const;
// Maximum length (viewBox units) of each axial component of the 45° diagonal
// that bridges the vertical column to the horizontal track. Each leader caps
// its actual diag at 60% of the star→panel vertical distance, so stars close
// to the panel midline don't degenerate into a wrong-way vertical.
const MAX_DIAG = 50;

type Panel = { x: number; y: number; w: number; h: number };

/**
 * Callout label: elbow leader (diagonal then horizontal) from a star to a
 * fixed-position panel containing label + sublabel on a solid background.
 */
function ChartLabel({
  starX,
  starY,
  panel,
  label,
  sublabel,
  accent,
  className,
}: {
  starX: number;
  starY: number;
  panel: Panel;
  label: string;
  sublabel?: string;
  accent: string;
  className?: string;
}) {
  // Three-segment leader with two 45° bends instead of one 90° corner:
  //   1) vertical    — leaves the star at its own x, heading toward the panel
  //   2) 45° diagonal — bridges the vertical column to the horizontal track
  //   3) horizontal  — runs along the panel's midline into its left edge
  // Stays in the chart's perimeter band (left column + top/bottom strip), so
  // no leader crosses through the busy center where the sky rotates.
  const panelMidY = panel.y + panel.h / 2;
  const verticalDirection = panelMidY > starY ? 1 : -1;
  const diag = Math.min(MAX_DIAG, Math.abs(panelMidY - starY) * 0.6);
  const knee1 = { x: starX, y: panelMidY - verticalDirection * diag };
  const knee2 = { x: starX + diag, y: panelMidY };
  return (
    <g className={className} style={{ pointerEvents: "none" }}>
      <polyline
        className="sky-leader"
        points={`${starX},${starY} ${knee1.x},${knee1.y} ${knee2.x},${knee2.y} ${panel.x},${panelMidY}`}
        pathLength={100}
        fill="none"
        stroke="var(--color-rule-strong)"
        strokeWidth="0.5"
        strokeDasharray={100}
      />
      <g className="sky-panel">
        <rect
          x={panel.x}
          y={panel.y}
          width={panel.w}
          height={panel.h}
          rx="1.5"
          fill="var(--color-bg-deep)"
          stroke="var(--color-rule)"
          strokeWidth="0.5"
        />
        <circle cx={panel.x + 6} cy={panel.y + panel.h / 2} r="1.6" fill={accent} />
        <text
          x={panel.x + 11}
          y={panel.y + 9}
          fontSize="6.5"
          fontFamily="Geist Mono, ui-monospace, monospace"
          fontWeight="700"
          fill="var(--color-text)"
        >
          {label}
        </text>
        {sublabel && (
          <text
            x={panel.x + 11}
            y={panel.y + 17}
            fontSize="5.5"
            fontFamily="Geist Mono, ui-monospace, monospace"
            fill="var(--color-text-soft)"
          >
            {sublabel}
          </text>
        )}
      </g>
    </g>
  );
}

export function SkyChart({ asterism, initialDate }: Props) {
  const [now, setNow] = useState(() => new Date(initialDate));
  const [layer, setLayer] = useState<Layer>("both");
  const [scrubMinutes, setScrubMinutes] = useState(0);
  const dragRef = useRef<{ startX: number; startTheta: number } | null>(null);
  const isDraggingRef = useRef(false);
  const [theta, setTheta] = useState(0);
  const [activeStudioIdx, setActiveStudioIdx] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const nonStudio = useMemo(
    () => asterism.filter((n) => n.kind !== "studio"),
    [asterism],
  );

  // Detect prefers-reduced-motion once on mount; under reduced motion we
  // surface every label statically rather than cycling them.
  useEffect(() => {
    setReducedMotion(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
  }, []);

  // Advance the spotlight through the non-studio nodes. Animation duration on
  // each label matches this interval exactly so the fade-out lands as the next
  // node fades in.
  useEffect(() => {
    if (reducedMotion || nonStudio.length === 0) return;
    const id = setInterval(() => {
      setActiveStudioIdx((i) => (i + 1) % nonStudio.length);
    }, STUDIO_FLICKER_MS);
    return () => clearInterval(id);
  }, [reducedMotion, nonStudio.length]);

  // tick the clock every minute so the LST advances and projected positions update
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);

  // slow visual auto-rotation — ~0.5°/sec, full revolution every ~12 minutes.
  // Pauses while the user is dragging, and is disabled entirely under
  // prefers-reduced-motion (the chart settles at theta=0 + LST positions).
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let rafId = 0;
    let lastTime = performance.now();
    const tick = (t: number) => {
      const dt = t - lastTime;
      lastTime = t;
      if (!isDraggingRef.current) {
        // 0.5°/sec → dt(ms) * 0.0005°/ms
        setTheta((th) => th + dt * 0.0005);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const effectiveDate = useMemo(() => {
    const d = new Date(now);
    d.setMinutes(d.getMinutes() + scrubMinutes);
    return d;
  }, [now, scrubMinutes]);

  const lst = useMemo(
    () => localSiderealTime(effectiveDate, MELBOURNE_LON),
    [effectiveDate]
  );

  const onPointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    dragRef.current = { startX: e.clientX, startTheta: theta };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    setTheta(dragRef.current.startTheta + dx * 0.4);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    isDraggingRef.current = false;
    dragRef.current = null;
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
  };

  const studio = asterism.find((a) => a.kind === "studio");

  return (
    <div>
      <div className="flex justify-between items-center mb-3 font-mono text-[11px] text-(--color-text-soft) tracking-wider">
        <div className="inline-flex border border-(--color-rule-strong) rounded-sm overflow-hidden bg-(--color-bg-soft)">
          {(["both", "studio", "sky"] as const).map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setLayer(opt)}
              className={`px-3 py-1.5 capitalize ${layer === opt ? "bg-(--color-text) text-(--color-bg-deep)" : "text-(--color-text-mute)"}`}
            >
              {opt}
            </button>
          ))}
        </div>
        <span className="opacity-85">DRAG TO ROTATE</span>
      </div>

      {/* The plate forces its subtree into dark mode regardless of the page's
          theme — the chart always reads as a night-sky window. Inside this
          element, all --color-* tokens resolve to their dark-mode values
          (bg-deep = #1F2933, text = cream, patina = bright, etc.). */}
      <div
        data-theme="dark"
        className="relative bg-(--color-bg-deep) border border-(--color-rule-strong) rounded-sm cursor-grab"
        style={{ aspectRatio: "1 / 1.06" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        <div className="absolute inset-1 border border-(--color-rule) rounded-sm pointer-events-none" />
        <div className="absolute top-3 left-4 right-4 flex justify-between font-mono text-[10px] text-(--color-text) tracking-widest">
          <span><span className="text-(--color-patina) font-bold">PL. KE — 001</span> · SOUTHERN SKY · MELBOURNE</span>
          <span>{effectiveDate.toLocaleString("en-AU", { timeZone: "Australia/Melbourne", hour12: false })}</span>
        </div>

        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-3 top-9 bottom-14" style={{ overflow: "hidden" }}>
          {/* Chart frame and observer cardinal marks — observer-relative,
              never rotate. */}
          <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="none" stroke="var(--color-rule-strong)" strokeWidth="0.6" />
          <text x={CENTER} y="6" textAnchor="middle" fontSize="6.5" fill="var(--color-text-soft)">N</text>
          <text x={SIZE - 6} y={CENTER + 3} textAnchor="end" fontSize="6.5" fill="var(--color-text-soft)">E</text>
          <text x={CENTER} y={SIZE - 2} textAnchor="middle" fontSize="6.5" fill="var(--color-text-soft)">S</text>
          <text x="6" y={CENTER + 3} fontSize="6.5" fill="var(--color-text-soft)">W</text>

          {/* Real sky — celestial bodies rotate with the celestial sphere
              (LST advance + drag + auto-tick all feed into theta). */}
          {(layer === "both" || layer === "sky") && (
            <g transform={`rotate(${theta} ${CENTER} ${CENTER})`}>
              {BACKGROUND_STARS.concat(POINTERS).map((s) => {
                const p = projectToChart(s, lst);
                if (!p) return null;
                return <circle key={s.name} cx={p.cx} cy={p.cy} r={magnitudeRadius(s.magnitude) * 0.7} fill={s.color ?? "var(--color-text)"} opacity="0.7" />;
              })}
              {(() => {
                const acrux = projectToChart(SOUTHERN_CROSS[0], lst);
                const mimosa = projectToChart(SOUTHERN_CROSS[1], lst);
                const gacrux = projectToChart(SOUTHERN_CROSS[2], lst);
                const imai = projectToChart(SOUTHERN_CROSS[3], lst);
                if (!acrux || !mimosa || !gacrux || !imai) return null;
                return (
                  <g stroke="var(--color-text)" strokeWidth="0.5" strokeOpacity="0.55" strokeLinecap="round">
                    <line x1={gacrux.cx} y1={gacrux.cy} x2={acrux.cx} y2={acrux.cy} />
                    <line x1={imai.cx} y1={imai.cy} x2={mimosa.cx} y2={mimosa.cy} />
                  </g>
                );
              })()}
              {SOUTHERN_CROSS.map((s) => {
                const p = projectToChart(s, lst);
                if (!p) return null;
                return <circle key={s.name} cx={p.cx} cy={p.cy} r={magnitudeRadius(s.magnitude)} fill={s.color ?? "var(--color-text)"} />;
              })}
            </g>
          )}

          {/* Studio asterism — fixed to the chart, doesn't rotate. The studio
              is the observer; its constellation is painted on the plate, not
              the sphere. Labels stay upright. */}
          {(layer === "both" || layer === "studio") && studio && (
            <g>
              {/* Cycle keyframes — three coordinated tracks per slot:
                    1) sky-spot-show: parent fades in, holds, fades out
                    2) sky-leader-draw: line draws after parent visible (5–15%)
                    3) sky-panel-show: panel waits until line is fully drawn,
                       then fades in (15–20%) — so labels never appear without
                       a finished line connecting them to their star. */}
              <style>{`
                @keyframes sky-spot-show {
                  0%   { opacity: 0; }
                  5%   { opacity: 1; }
                  95%  { opacity: 1; }
                  100% { opacity: 0; }
                }
                @keyframes sky-leader-draw {
                  0%   { stroke-dashoffset: 100; }
                  5%   { stroke-dashoffset: 100; }
                  15%  { stroke-dashoffset: 0; }
                  100% { stroke-dashoffset: 0; }
                }
                @keyframes sky-panel-show {
                  0%, 15% { opacity: 0; }
                  20%     { opacity: 1; }
                  100%    { opacity: 1; }
                }
                .sky-studio-spot { opacity: 0; }
                .sky-studio-spot .sky-panel { opacity: 0; }
                .sky-studio-spot--active {
                  animation: sky-spot-show ${STUDIO_FLICKER_MS}ms ease-out 1 forwards;
                }
                .sky-studio-spot--active .sky-leader {
                  animation: sky-leader-draw ${STUDIO_FLICKER_MS}ms ease-out 1 forwards;
                }
                .sky-studio-spot--active .sky-panel {
                  animation: sky-panel-show ${STUDIO_FLICKER_MS}ms ease-out 1 forwards;
                }
                .sky-studio-spot--static { opacity: 1; }
                .sky-studio-spot--static .sky-panel { opacity: 1; }
              `}</style>
              {nonStudio.map((n) => (
                <line
                  key={`l-${n.letter}-${n.kind}`}
                  x1={CENTER + studio.x * RADIUS}
                  y1={CENTER + studio.y * RADIUS}
                  x2={CENTER + n.x * RADIUS}
                  y2={CENTER + n.y * RADIUS}
                  stroke="var(--color-patina)"
                  strokeWidth="0.5"
                  strokeDasharray="1.5 2"
                  opacity="0.6"
                />
              ))}
              {/* Cycling halo glows at each star — only the active one is
                  visible at a time, sharing its flicker timing with the
                  matching ChartLabel below. */}
              {nonStudio.map((n, i) => {
                const cx = CENTER + n.x * RADIUS;
                const cy = CENTER + n.y * RADIUS;
                const haloFill = n.kind === "product" ? "var(--color-patina)" : "var(--color-signal)";
                const haloR = n.kind === "product" ? 9 : 7;
                const cls = reducedMotion
                  ? i === 0
                    ? "sky-studio-spot sky-studio-spot--static"
                    : "sky-studio-spot"
                  : i === activeStudioIdx
                    ? "sky-studio-spot sky-studio-spot--active"
                    : "sky-studio-spot";
                return (
                  <circle
                    key={`halo-${n.letter}-${n.kind}`}
                    className={cls}
                    cx={cx}
                    cy={cy}
                    r={haloR}
                    fill={haloFill}
                    opacity="0.32"
                    style={{ pointerEvents: "none" }}
                  />
                );
              })}
              {asterism.map((n) => (
                <Link key={`${n.letter}-${n.kind}`} href={n.href}>
                  <g className="group cursor-pointer">
                    {n.kind === "studio" && (
                      <circle cx={CENTER + n.x * RADIUS} cy={CENTER + n.y * RADIUS} r="22" fill="var(--color-signal)" opacity="0.18" />
                    )}
                    {n.kind === "product" && (
                      <circle cx={CENTER + n.x * RADIUS} cy={CENTER + n.y * RADIUS} r="14" fill="var(--color-patina)" opacity="0.16" />
                    )}
                    <circle
                      cx={CENTER + n.x * RADIUS}
                      cy={CENTER + n.y * RADIUS}
                      r={n.kind === "studio" ? 5.2 : n.kind === "product" ? 3.4 : 2.4}
                      fill={n.kind === "studio" ? "var(--color-signal)" : n.kind === "product" ? "var(--color-patina)" : "var(--color-text)"}
                      stroke="var(--color-bg-deep)"
                      strokeWidth="0.9"
                    />
                  </g>
                </Link>
              ))}
              {/* Studio callout — always on, anchored top-right. */}
              <ChartLabel
                starX={CENTER + studio.x * RADIUS}
                starY={CENTER + studio.y * RADIUS}
                panel={STUDIO_PANEL}
                label={studio.label}
                sublabel={studio.sublabel}
                accent="var(--color-signal)"
              />
              {/* Cycling callouts — one slot at bottom-right. All non-studio
                  nodes render their callout stacked at the same coordinates;
                  the flicker class controls which is visible. */}
              {nonStudio.map((n, i) => {
                const cls = reducedMotion
                  ? i === 0
                    ? "sky-studio-spot sky-studio-spot--static"
                    : "sky-studio-spot"
                  : i === activeStudioIdx
                    ? "sky-studio-spot sky-studio-spot--active"
                    : "sky-studio-spot";
                const accent = n.kind === "product" ? "var(--color-patina)" : "var(--color-signal)";
                return (
                  <ChartLabel
                    key={`callout-${n.letter}-${n.kind}`}
                    className={cls}
                    starX={CENTER + n.x * RADIUS}
                    starY={CENTER + n.y * RADIUS}
                    panel={CYCLE_PANEL}
                    label={n.label}
                    sublabel={n.sublabel}
                    accent={accent}
                  />
                );
              })}
            </g>
          )}
        </svg>

        <div className="absolute bottom-7 left-4 right-4 pt-2 border-t border-(--color-rule) flex justify-between font-mono text-[9.5px] text-(--color-text-soft) tracking-widest">
          <span><span className="text-(--color-patina)">●</span> Live · rotates with local time</span>
          <span>Drawn by <strong className="text-(--color-text) font-semibold">R. Koch</strong> · Melbourne · J2026</span>
        </div>
      </div>

      <div className="mt-3.5 border border-(--color-rule) rounded-sm bg-(--color-bg-soft) px-3.5 py-2.5 grid grid-cols-[auto_1fr_auto] gap-3.5 items-center font-mono text-xs text-(--color-text-mute)">
        <span className="text-(--color-patina) font-bold tracking-wider">TIME</span>
        <input
          type="range"
          min={0}
          max={360}
          step={15}
          value={scrubMinutes}
          onChange={(e) => setScrubMinutes(parseInt(e.target.value))}
          className="w-full accent-(--color-signal)"
        />
        <span className="text-(--color-text) font-semibold whitespace-nowrap">
          {scrubMinutes === 0 ? "now" : `+${Math.round(scrubMinutes / 60)}h`}
        </span>
      </div>
    </div>
  );
}
