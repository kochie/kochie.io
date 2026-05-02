const D2R = Math.PI / 180;

export function equatorialToHorizontal(
  raHours: number,
  decDeg: number,
  lstHours: number,
  latDeg: number
): { altitude: number; azimuth: number } {
  const haDeg = (lstHours - raHours) * 15;
  const ha = haDeg * D2R;
  const dec = decDeg * D2R;
  const lat = latDeg * D2R;

  const sinAlt =
    Math.sin(dec) * Math.sin(lat) +
    Math.cos(dec) * Math.cos(lat) * Math.cos(ha);
  const altitude = Math.asin(sinAlt);
  const cosAz =
    (Math.sin(dec) - Math.sin(altitude) * Math.sin(lat)) /
    (Math.cos(altitude) * Math.cos(lat));
  let azimuth = Math.acos(Math.min(1, Math.max(-1, cosAz)));
  if (Math.sin(ha) > 0) azimuth = 2 * Math.PI - azimuth;
  return { altitude: altitude / D2R, azimuth: azimuth / D2R };
}

export function stereographicProject(
  altitudeDeg: number,
  azimuthDeg: number
): { x: number; y: number } {
  const r = Math.tan(((90 - altitudeDeg) * D2R) / 2);
  const az = azimuthDeg * D2R;
  return { x: r * Math.sin(az), y: -r * Math.cos(az) };
}
