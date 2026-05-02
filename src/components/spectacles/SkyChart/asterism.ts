import { getAllWork } from "@/lib/content/work";
import { getAllProducts } from "@/lib/content/products";
import type { Constellation } from "@/lib/content/types";

export type StudioNode = {
  letter: Constellation;
  kind: "studio" | "product" | "engagement";
  label: string;
  sublabel?: string;
  href: string;
  x: number;
  y: number;
};

const STUDIO_CENTER = { x: -0.55, y: 0 };

const POSITIONS: Record<Constellation, { x: number; y: number }> = {
  α: STUDIO_CENTER,
  β: { x: -0.70, y: -0.20 },
  γ: { x: -0.40, y: -0.20 },
  δ: { x: -0.65, y: 0.22 },
  ε: { x: -0.40, y: 0.22 },
  ζ: { x: -0.85, y: 0.04 },
  η: { x: -0.25, y: 0.04 },
  θ: { x: -0.55, y: 0.42 },
};

export function getStudioAsterism(): StudioNode[] {
  const nodes: StudioNode[] = [
    {
      letter: "α",
      kind: "studio",
      label: "α STUDIO",
      sublabel: "kochie engineering",
      href: "/about",
      x: POSITIONS.α.x,
      y: POSITIONS.α.y,
    },
  ];

  for (const product of getAllProducts()) {
    const pos = POSITIONS[product.constellation];
    if (!pos) continue;
    nodes.push({
      letter: product.constellation,
      kind: "product",
      label: `${product.constellation} ${product.title.toUpperCase()}`,
      sublabel: `${product.platforms.join(" · ")} · ${product.year}`,
      href: `/products/${product.slug}`,
      ...pos,
    });
  }

  for (const work of getAllWork()) {
    const pos = POSITIONS[work.constellation];
    if (!pos) continue;
    nodes.push({
      letter: work.constellation,
      kind: "engagement",
      label: `${work.constellation} ${work.client?.toUpperCase() ?? "ENG."} ${work.year}`,
      sublabel: `${work.duration} · ${work.scope[0] ?? ""}`,
      href: `/work/${work.slug}`,
      ...pos,
    });
  }
  return nodes;
}
