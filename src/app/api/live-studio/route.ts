import { NextResponse } from "next/server";
import { AVAILABILITY } from "@/lib/availability";
import { getWeather } from "@/lib/weather";
import { fetchBlogItems } from "@/lib/blog-feed";
import { getNextFixture } from "@/lib/squiggle";

export const runtime = "edge";
export const revalidate = 60;

export async function GET() {
  const [weather, blogItems, fixture] = await Promise.all([
    getWeather(),
    fetchBlogItems(1),
    getNextFixture(),
  ]);

  const body = {
    timestamp: new Date().toISOString(),
    melbourne: new Date().toLocaleString("en-AU", {
      timeZone: "Australia/Melbourne",
      hour: "2-digit", minute: "2-digit", hour12: false,
    }),
    weather,
    availability: AVAILABILITY,
    latestDispatch: blogItems[0] ?? null,
    fixture,
  };

  return NextResponse.json(body, {
    headers: { "cache-control": "public, s-maxage=60, stale-while-revalidate=300" },
  });
}
