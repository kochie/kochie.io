import { describe, it, expect } from "@jest/globals";
import { loadMDX } from "../load";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fixtureDir = path.resolve(__dirname, "fixtures");

describe("loadMDX", () => {
  it("returns an empty array when the directory is empty", () => {
    const items = loadMDX<{ title: string }>(path.resolve(__dirname, "fixtures-empty"));
    expect(items).toEqual([]);
  });

  it("parses frontmatter and body from each .mdx file", () => {
    const items = loadMDX<{ title: string; year: number }>(fixtureDir);
    expect(items).toHaveLength(2);
    const first = items.find((i) => i.slug === "first");
    expect(first?.title).toBe("First");
    expect(first?.year).toBe(2026);
    expect(first?.body.trim()).toBe("Body of first.");
  });
});
