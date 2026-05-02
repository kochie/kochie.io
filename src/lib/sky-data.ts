export type CatalogStar = {
  name: string;
  bayer: string;
  ra: number;
  dec: number;
  magnitude: number;
  color?: string;
};

export const SOUTHERN_CROSS: CatalogStar[] = [
  { name: "Acrux",  bayer: "α", ra: 12.4433, dec: -63.0991, magnitude: 0.77 },
  { name: "Mimosa", bayer: "β", ra: 12.7953, dec: -59.6886, magnitude: 1.25 },
  { name: "Gacrux", bayer: "γ", ra: 12.5194, dec: -57.1133, magnitude: 1.59, color: "#9B5535" },
  { name: "Imai",   bayer: "δ", ra: 12.2522, dec: -58.7489, magnitude: 2.79 },
  { name: "Ginan",  bayer: "ε", ra: 12.3561, dec: -60.4011, magnitude: 3.59 },
];

export const POINTERS: CatalogStar[] = [
  { name: "Rigil Kent", bayer: "α", ra: 14.6601, dec: -60.8354, magnitude: 0.01 },
  { name: "Hadar",      bayer: "β", ra: 14.0637, dec: -60.3729, magnitude: 0.61 },
];

/** Bright + medium stars across the southern hemisphere sky, curated for
 *  visual depth. Real Hipparcos catalog values (J2000). Red giants and
 *  super-giants get a warm hex override; everything else takes the chart's
 *  text colour at runtime. Magnitudes drive node radius — see SkyChart's
 *  magnitudeRadius. */
export const BACKGROUND_STARS: CatalogStar[] = [
  // brightest first — these anchor the field even when most have set
  { name: "Sirius",      bayer: "α", ra:  6.7525, dec: -16.7161, magnitude: -1.46 },
  { name: "Canopus",     bayer: "α", ra:  6.3992, dec: -52.6957, magnitude: -0.74 },
  { name: "Arcturus",    bayer: "α", ra: 14.2611, dec:  19.1825, magnitude: -0.05, color: "#D49B6F" }, // K-class warm
  { name: "Vega",        bayer: "α", ra: 18.6157, dec:  38.7837, magnitude:  0.03 },
  { name: "Rigel",       bayer: "β", ra:  5.2422, dec:  -8.2017, magnitude:  0.13 },
  { name: "Procyon",     bayer: "α", ra:  7.6553, dec:   5.2250, magnitude:  0.34 },
  { name: "Achernar",    bayer: "α", ra:  1.6286, dec: -57.2367, magnitude:  0.46 },
  { name: "Betelgeuse",  bayer: "α", ra:  5.9195, dec:   7.4071, magnitude:  0.50, color: "#A8553B" }, // M red supergiant
  { name: "Altair",      bayer: "α", ra: 19.8463, dec:   8.8683, magnitude:  0.77 },
  { name: "Aldebaran",   bayer: "α", ra:  4.5987, dec:  16.5093, magnitude:  0.85, color: "#C28452" }, // K orange giant
  { name: "Antares",     bayer: "α", ra: 16.4901, dec: -26.4320, magnitude:  1.06, color: "#A8553B" }, // M red supergiant
  { name: "Spica",       bayer: "α", ra: 13.4199, dec: -11.1614, magnitude:  0.97 },
  { name: "Pollux",      bayer: "β", ra:  7.7553, dec:  28.0262, magnitude:  1.14, color: "#C28452" },
  { name: "Fomalhaut",   bayer: "α", ra: 22.9608, dec: -29.6224, magnitude:  1.17 },
  { name: "Regulus",     bayer: "α", ra: 10.1395, dec:  11.9672, magnitude:  1.36 },
  { name: "Adhara",      bayer: "ε", ra:  6.9770, dec: -28.9722, magnitude:  1.50 },
  { name: "Shaula",      bayer: "λ", ra: 17.5601, dec: -37.1038, magnitude:  1.62 },
  { name: "Bellatrix",   bayer: "γ", ra:  5.4188, dec:   6.3496, magnitude:  1.64 },
  { name: "Alnilam",     bayer: "ε", ra:  5.6035, dec:  -1.2019, magnitude:  1.69 },
  { name: "Miaplacidus", bayer: "β", ra:  9.2200, dec: -69.7172, magnitude:  1.69 },
  { name: "Alnitak",     bayer: "ζ", ra:  5.6793, dec:  -1.9425, magnitude:  1.74 },
  { name: "Wezen",       bayer: "δ", ra:  7.1399, dec: -26.3932, magnitude:  1.83 },
  { name: "Avior",       bayer: "ε", ra:  8.3753, dec: -59.5097, magnitude:  1.86 },
  { name: "Sargas",      bayer: "θ", ra: 17.6217, dec: -42.9978, magnitude:  1.86 },
  { name: "Atria",       bayer: "α", ra: 16.8112, dec: -69.0277, magnitude:  1.91 },
  { name: "Peacock",     bayer: "α", ra: 20.4275, dec: -56.7350, magnitude:  1.94 },
  { name: "Mirzam",      bayer: "β", ra:  6.3783, dec: -17.9559, magnitude:  1.98 },
  { name: "Alphard",     bayer: "α", ra:  9.4597, dec:  -8.6586, magnitude:  1.99 },
  { name: "Diphda",      bayer: "β", ra:  0.7264, dec: -17.9866, magnitude:  2.04 },
  { name: "Saiph",       bayer: "κ", ra:  5.7959, dec:  -9.6696, magnitude:  2.06 },
  { name: "Aspidiske",   bayer: "ι", ra:  9.2849, dec: -59.2754, magnitude:  2.21 },
  { name: "Naos",        bayer: "ζ", ra:  8.0596, dec: -39.9988, magnitude:  2.21 },
  { name: "Suhail",      bayer: "λ", ra:  9.1330, dec: -43.4326, magnitude:  2.21 },
  { name: "Ankaa",       bayer: "α", ra:  0.4380, dec: -42.3061, magnitude:  2.39 },
  { name: "Markeb",      bayer: "κ", ra:  9.3681, dec: -55.0107, magnitude:  2.50 },
  { name: "Phact",       bayer: "α", ra:  5.6604, dec: -34.0741, magnitude:  2.65 },
  { name: "Tureis",      bayer: "ρ", ra:  8.1257, dec: -24.3041, magnitude:  2.81 },
  { name: "Acamar",      bayer: "θ", ra:  2.9712, dec: -40.3047, magnitude:  2.88 },
  { name: "Sadalmelik",  bayer: "α", ra: 22.0964, dec:  -0.3198, magnitude:  2.95 },
];
