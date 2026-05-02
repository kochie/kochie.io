import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type Loaded<T> = T & { slug: string; body: string };

export function loadMDX<T extends Record<string, unknown>>(dir: string): Loaded<T>[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => path.join(dir, f));

  return entries.map((file) => {
    const raw = fs.readFileSync(file, "utf-8");
    const parsed = matter(raw);
    const slug = (parsed.data.slug as string | undefined) ?? path.basename(file, ".mdx");
    return {
      ...(parsed.data as T),
      slug,
      body: parsed.content,
    };
  });
}
