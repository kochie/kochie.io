export type Weather = {
  tempC: number | null;
  rh: number | null;
  conditions: string;
  nextRain: string | null;
  stale: boolean;
};

let cache: { weather: Weather; expires: number } | null = null;

export async function getWeather(): Promise<Weather> {
  if (cache && cache.expires > Date.now()) return cache.weather;
  try {
    const httpsUrl = process.env.BOM_PROXY_URL ?? "https://bom-proxy.kochie.io/melbourne.xml";
    const res = await fetch(httpsUrl, { next: { revalidate: 1800 } });
    if (!res.ok) throw new Error(`BOM HTTP ${res.status}`);
    const xml = await res.text();
    const weather = parseBomXml(xml);
    cache = { weather, expires: Date.now() + 30 * 60 * 1000 };
    return weather;
  } catch {
    return cache?.weather
      ? { ...cache.weather, stale: true }
      : { tempC: null, rh: null, conditions: "—", nextRain: null, stale: true };
  }
}

export function parseBomXml(xml: string): Weather {
  const tempMatch = xml.match(/<element type="air_temperature">([^<]+)<\/element>/);
  const rhMatch = xml.match(/<element type="rel-humidity">([^<]+)<\/element>/);
  const wxMatch = xml.match(/<text type="precis">([^<]+)<\/text>/);
  return {
    tempC: tempMatch ? parseFloat(tempMatch[1]) : null,
    rh: rhMatch ? parseFloat(rhMatch[1]) : null,
    conditions: wxMatch ? wxMatch[1].trim() : "—",
    nextRain: null,
    stale: false,
  };
}
