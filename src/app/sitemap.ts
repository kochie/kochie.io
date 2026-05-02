import type { MetadataRoute } from "next";
import { getAllWork } from "@/lib/content/work";
import { getAllProducts } from "@/lib/content/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://kochie.io";
  const fixed = ["", "/work", "/products", "/about"].map((p) => ({ url: `${base}${p}`, lastModified: new Date() }));
  const work = getAllWork().map((w) => ({ url: `${base}/work/${w.slug}`, lastModified: new Date(w.publishedDate) }));
  const products = getAllProducts().map((p) => ({ url: `${base}/products/${p.slug}` }));
  return [...fixed, ...work, ...products];
}
