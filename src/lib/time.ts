export const MELBOURNE_LAT = -37.8136;
export const MELBOURNE_LON = 144.9631;

function gmstHours(d: Date): number {
  const JD = d.getTime() / 86400000 + 2440587.5;
  const T = (JD - 2451545.0) / 36525;
  let gmst =
    280.46061837 +
    360.98564736629 * (JD - 2451545.0) +
    0.000387933 * T * T -
    (T * T * T) / 38710000;
  gmst = ((gmst % 360) + 360) % 360;
  return gmst / 15;
}

export function localSiderealTime(d: Date, lonDeg: number): number {
  const lst = gmstHours(d) + lonDeg / 15;
  return ((lst % 24) + 24) % 24;
}

export function melbourneNow(): Date {
  return new Date();
}
