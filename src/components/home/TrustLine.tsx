"use client";
import type { LatestCommit } from "@/lib/github";
import type { NowState } from "@/lib/now";

type Props = {
  currently?: string;
  latestCommit?: LatestCommit | null;
  recentShip?: NowState["recentShip"];
};

function relativeTime(d: Date): string {
  const diffSec = Math.floor((Date.now() - d.getTime()) / 1000);
  if (diffSec < 60) return "just now";
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  if (diffSec < 86400 * 7) return `${Math.floor(diffSec / 86400)}d ago`;
  return d.toLocaleDateString("en-AU", { day: "numeric", month: "short" });
}

const Pipe = () => (
  <span className="mx-2 opacity-30 select-none" aria-hidden="true">|</span>
);

export function TrustLine({ currently, latestCommit, recentShip }: Props) {
  const segments: React.ReactNode[] = [];

  if (currently) {
    segments.push(
      <span key="currently" className="opacity-70">{currently}</span>
    );
  }

  if (latestCommit) {
    if (segments.length > 0) segments.push(<Pipe key="pipe1" />);
    segments.push(
      <span key="commit">
        <span className="opacity-50">commit</span>{" "}
        <a
          href={latestCommit.url}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-(--color-signal) transition-colors"
        >
          {latestCommit.sha}
        </a>
        {" "}
        <span className="opacity-70">{relativeTime(new Date(latestCommit.authoredAt))}</span>
      </span>
    );
  }

  if (recentShip) {
    if (segments.length > 0) segments.push(<Pipe key="pipe2" />);
    segments.push(
      <span key="ship" className="opacity-70">
        shipped {recentShip.what}
      </span>
    );
  }

  if (segments.length === 0) return null;

  return (
    <div className="font-mono text-[11px] text-(--color-text-soft) mt-5 flex items-center flex-wrap gap-y-1">
      {segments}
    </div>
  );
}
