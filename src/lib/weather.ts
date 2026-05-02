/** Current Melbourne weather via Open-Meteo. Free, no API key, HTTPS-direct,
 *  sources BOM data for Australia. We were previously trying to proxy BOM's
 *  FTP feed; this is the same data without the infra. */

import { MELBOURNE_LAT, MELBOURNE_LON } from "@/lib/time";

export type Weather = {
  tempC: number | null;
  rh: number | null;
  conditions: string;
  nextRain: string | null;
  stale: boolean;
};

const URL = `https://api.open-meteo.com/v1/forecast?latitude=${MELBOURNE_LAT}&longitude=${MELBOURNE_LON}&current=temperature_2m,relative_humidity_2m,weather_code,is_day&timezone=Australia%2FMelbourne`;

type OpenMeteoResponse = {
  current?: {
    temperature_2m?: number;
    relative_humidity_2m?: number;
    weather_code?: number;
    is_day?: 0 | 1;
  };
};

/** WMO weather codes → short human descriptions.
 *  https://open-meteo.com/en/docs#weather_variables  */
function describeWmo(code: number, isDay: boolean): string {
  if (code === 0) return isDay ? "clear" : "clear night";
  if (code === 1) return isDay ? "mainly clear" : "mostly clear";
  if (code === 2) return "partly cloudy";
  if (code === 3) return "overcast";
  if (code === 45 || code === 48) return "fog";
  if (code >= 51 && code <= 57) return "drizzle";
  if (code >= 61 && code <= 67) return "rain";
  if (code >= 71 && code <= 77) return "snow";
  if (code >= 80 && code <= 82) return "showers";
  if (code === 85 || code === 86) return "snow showers";
  if (code >= 95 && code <= 99) return "thunderstorms";
  return "—";
}

let cache: { weather: Weather; expires: number } | null = null;

export async function getWeather(): Promise<Weather> {
  if (cache && cache.expires > Date.now()) return cache.weather;
  try {
    const res = await fetch(URL, { next: { revalidate: 1800 } });
    if (!res.ok) throw new Error(`open-meteo HTTP ${res.status}`);
    const data = (await res.json()) as OpenMeteoResponse;
    const cur = data.current;
    if (!cur || cur.temperature_2m == null) throw new Error("open-meteo: missing current");
    const weather: Weather = {
      tempC: cur.temperature_2m,
      rh: cur.relative_humidity_2m ?? null,
      conditions: describeWmo(cur.weather_code ?? -1, cur.is_day === 1),
      nextRain: null,
      stale: false,
    };
    cache = { weather, expires: Date.now() + 30 * 60 * 1000 };
    return weather;
  } catch {
    return cache?.weather
      ? { ...cache.weather, stale: true }
      : { tempC: null, rh: null, conditions: "—", nextRain: null, stale: true };
  }
}
