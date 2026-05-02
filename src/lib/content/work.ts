import path from "node:path";
import { loadMDX } from "./load";
import type { WorkItem } from "./types";

const WORK_DIR = path.join(process.cwd(), "content/work");

export function getAllWork(): WorkItem[] {
  return loadMDX<Omit<WorkItem, "slug" | "body">>(WORK_DIR)
    .sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime();
    });
}

export function getWorkBySlug(slug: string): WorkItem | undefined {
  return getAllWork().find((w) => w.slug === slug);
}
