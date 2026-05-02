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

export const BACKGROUND_STARS: CatalogStar[] = [
  { name: "Achernar",  bayer: "α", ra:  1.6286, dec: -57.2367, magnitude: 0.46 },
  { name: "Canopus",   bayer: "α", ra:  6.3992, dec: -52.6957, magnitude: -0.74 },
  { name: "Miaplacidus", bayer: "β", ra: 9.2200, dec: -69.7172, magnitude: 1.69 },
  { name: "Avior",     bayer: "ε", ra:  8.3753, dec: -59.5097, magnitude: 1.86 },
  { name: "Atria",     bayer: "α", ra: 16.8112, dec: -69.0277, magnitude: 1.91 },
  { name: "Sargas",    bayer: "θ", ra: 17.6217, dec: -42.9978, magnitude: 1.86 },
];
