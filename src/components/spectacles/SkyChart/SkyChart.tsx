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

// Cycle every 2.8s through the non-studio nodes; one slot owns the flicker at a time.
const STUDIO_FLICKER_MS = 2800;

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

        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-3 top-9 bottom-20" style={{ overflow: "visible" }}>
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
              {/* Flicker keyframes — one cycle = one slot of the spotlight loop.
                  Multi-step opacity bumps in the first 15% give the entrance
                  its "twinkling on" character; long hold; smooth fade out. */}
              <style>{`
                @keyframes sky-studio-flicker {
                  0%   { opacity: 0; }
                  3%   { opacity: 0.7; }
                  6%   { opacity: 0.1; }
                  9%   { opacity: 0.85; }
                  12%  { opacity: 0.4; }
                  15%  { opacity: 1; }
                  85%  { opacity: 1; }
                  100% { opacity: 0; }
                }
                .sky-studio-spot { opacity: 0; }
                .sky-studio-spot--active {
                  animation: sky-studio-flicker ${STUDIO_FLICKER_MS}ms ease-out 1 forwards;
                }
                .sky-studio-spot--static { opacity: 1; }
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
              {/* Cycling halo — only the spotlight glow lives in the SVG so it
                  pulses at the star's actual position. The label text sits in
                  the HTML strip below the chart so it can never overflow the
                  chart frame. */}
              {nonStudio.map((n, i) => {
                const cx = CENTER + n.x * RADIUS;
                const cy = CENTER + n.y * RADIUS;
                const haloFill = n.kind === "product" ? "var(--color-patina)" : "var(--color-signal)";
                const haloR = n.kind === "product" ? 9 : 7;
                const cls = reducedMotion
                  ? "sky-studio-spot sky-studio-spot--static"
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
                    {n.kind === "studio" && (
                      <g fontSize="7" fontFamily="Geist Mono, ui-monospace, monospace">
                        <line x1={CENTER + n.x * RADIUS} y1={CENTER + n.y * RADIUS} x2={CENTER + n.x * RADIUS - 52} y2={CENTER + n.y * RADIUS} stroke="var(--color-rule-strong)" strokeWidth="0.4" />
                        <text x={CENTER + n.x * RADIUS - 54} y={CENTER + n.y * RADIUS - 2} textAnchor="end" fill="var(--color-text)" fontWeight="700">{n.label}</text>
                        <text x={CENTER + n.x * RADIUS - 54} y={CENTER + n.y * RADIUS + 6} textAnchor="end" fill="var(--color-text-soft)" fontSize="6">{n.sublabel}</text>
                      </g>
                    )}
                  </g>
                </Link>
              ))}
            </g>
          )}
        </svg>

        {/* Studio-layer label strip — fixed-position HTML so labels can never
            overflow the chart frame regardless of length. Each non-studio
            node has a slot stacked at the same coordinates; the cycling
            flicker class controls which is visible at any given moment. */}
        {(layer === "both" || layer === "studio") && nonStudio.length > 0 && (
          <div className="absolute bottom-12 left-4 right-4 h-8 pointer-events-none">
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
                <div
                  key={`label-${n.letter}-${n.kind}`}
                  className={`${cls} absolute inset-0 flex flex-col items-center justify-center text-center font-mono`}
                >
                  <div className="text-[10px] font-bold tracking-wider text-(--color-text) truncate max-w-full px-2">
                    <span style={{ color: accent }}>●</span> {n.label}
                  </div>
                  {n.sublabel && (
                    <div className="text-[9px] text-(--color-text-soft) mt-0.5 truncate max-w-full px-2">
                      {n.sublabel}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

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
