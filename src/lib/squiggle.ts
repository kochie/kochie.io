export type Fixture = {
  home: string;
  away: string;
  venue: string;
  date: string;
  round: number;
};

const SQUIGGLE_URL = "https://api.squiggle.com.au";

export function isAflSeason(d: Date = new Date()): boolean {
  const m = d.getMonth() + 1;
  return m >= 3 && m <= 10;
}

export async function getNextFixture(): Promise<Fixture | null> {
  if (!isAflSeason()) return null;
  try {
    const res = await fetch(`${SQUIGGLE_URL}/?q=games;year=${new Date().getFullYear()};complete=0`, {
      headers: { "User-Agent": "kochie.io/1.0 (rob@kochie.io)" },
      next: { revalidate: 1800 },
    });
    if (!res.ok) return null;
    const data: { games: Array<{ hteam: string; ateam: string; venue: string; date: string; round: number }> } = await res.json();
    const next = data.games?.[0];
    if (!next) return null;
    return {
      home: next.hteam,
      away: next.ateam,
      venue: next.venue,
      date: next.date,
      round: next.round,
    };
  } catch {
    return null;
  }
}
