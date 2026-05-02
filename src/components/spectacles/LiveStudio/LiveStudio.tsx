"use client";

import { useLiveStudio, type LiveStudioData } from "./useLiveStudio";
import { LiveBar } from "./LiveBar";
import { LiveCell } from "./LiveCell";
import { LiveStrip } from "./LiveStrip";

function relativeTime(d: Date): string {
  const diffSec = Math.floor((Date.now() - d.getTime()) / 1000);
  if (diffSec < 60) return "just now";
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  if (diffSec < 86400 * 7) return `${Math.floor(diffSec / 86400)}d ago`;
  return d.toLocaleDateString("en-AU", { day: "numeric", month: "short" });
}

export function LiveStudio({ initial }: { initial: LiveStudioData }) {
  const data = useLiveStudio(initial);
  const tempCell = data.weather.tempC == null
    ? "—"
    : `${Math.round(data.weather.tempC)}°C${data.weather.rh ? ` · ${Math.round(data.weather.rh)}% rh` : ""}${data.weather.stale ? " ~" : ""}`;
  return (
    <div className="border border-(--color-rule-strong) rounded-sm bg-(--color-bg-soft) overflow-hidden">
      <LiveBar melbourne={data.melbourne} />
      <div className="grid grid-cols-2 md:grid-cols-4 border-t border-(--color-rule)">
        <LiveCell label="Local time" value={data.melbourne} meta="gmt+11" />
        <LiveCell label="Weather" value={tempCell} meta={data.weather.conditions} />
        <LiveCell
          label="Studio status"
          value={data.availability.status === "available" ? "Available" : data.availability.status}
          meta={`${data.availability.slotsOpen} ${data.availability.slotsOpen === 1 ? "slot" : "slots"} open · ${data.availability.quarter}`}
        />
        {data.latestDispatch && (
          <LiveCell
            label="Latest dispatch"
            value={data.latestDispatch.title}
            meta={`blog · ${new Date(data.latestDispatch.publishedAt).toLocaleDateString("en-AU")}`}
          />
        )}
      </div>
      {/* Operational trust row — what the studio is actually doing. */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-t border-(--color-rule)">
        <LiveCell label="Currently" value={data.now.currently} meta="hand-edited" />
        <LiveCell
          label="Last commit"
          value={data.latestCommit ? `${data.latestCommit.message}` : "—"}
          meta={data.latestCommit ? `${data.latestCommit.repo} · ${relativeTime(new Date(data.latestCommit.authoredAt))}` : ""}
        />
        <LiveCell
          label="Last ship"
          value={data.now.recentShip.what}
          meta={new Date(data.now.recentShip.whenISO).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" })}
        />
      </div>
      <LiveStrip fixture={data.fixture} />
    </div>
  );
}
