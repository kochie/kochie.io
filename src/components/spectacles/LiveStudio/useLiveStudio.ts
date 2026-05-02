"use client";
import useSWR from "swr";
import type { BlogItem } from "@/lib/blog-feed";
import type { Weather } from "@/lib/weather";
import type { Availability } from "@/lib/availability";
import type { Fixture } from "@/lib/squiggle";

export type LiveStudioData = {
  timestamp: string;
  melbourne: string;
  weather: Weather;
  availability: Availability;
  latestDispatch: BlogItem | null;
  fixture: Fixture | null;
};

const fetcher = (url: string) => fetch(url).then((r) => r.json() as Promise<LiveStudioData>);

export function useLiveStudio(initial: LiveStudioData) {
  const { data } = useSWR("/api/live-studio", fetcher, {
    refreshInterval: 60_000,
    fallbackData: initial,
  });
  return data ?? initial;
}
