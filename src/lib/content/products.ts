import path from "node:path";
import { loadMDX } from "./load";
import type { Product } from "./types";

const PRODUCTS_DIR = path.join(process.cwd(), "content/products");

const STATUS_RANK: Record<Product["status"], number> = { active: 0, maintenance: 1, archived: 2 };

export function getAllProducts(): Product[] {
  return loadMDX<Omit<Product, "slug" | "body">>(PRODUCTS_DIR)
    .sort((a, b) => STATUS_RANK[a.status] - STATUS_RANK[b.status] || a.title.localeCompare(b.title));
}

export function getProductBySlug(slug: string): Product | undefined {
  return getAllProducts().find((p) => p.slug === slug);
}
