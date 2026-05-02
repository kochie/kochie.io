"use client";

import { useLiveStudio, type LiveStudioData } from "./useLiveStudio";
import { LiveBar } from "./LiveBar";
import { LiveCell } from "./LiveCell";
import { LiveStrip } from "./LiveStrip";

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
        <LiveCell label="Weather (BOM)" value={tempCell} meta={data.weather.conditions} />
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
      <LiveStrip fixture={data.fixture} />
    </div>
  );
}
