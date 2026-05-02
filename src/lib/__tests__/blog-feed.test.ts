import { describe, it, expect } from "@jest/globals";
import { parseBlogFeed } from "../blog-feed";

const SAMPLE = JSON.stringify({
  version: "https://jsonfeed.org/version/1",
  title: "Kochie Engineering",
  items: [
    {
      id: "https://blog.kochie.io/articles/13-lambda-recursion",
      url: "https://blog.kochie.io/articles/13-lambda-recursion",
      title: "Never, Ever Make Recursive Lambda Calls",
      content_html: "<p>I'm not sure why this still needs repeating, but please.</p>",
      date_published: "2026-04-27T10:00:00.000Z",
      tags: ["Contrarian", "AWS"],
    },
    {
      id: "https://blog.kochie.io/articles/01-halo-physics",
      url: "https://blog.kochie.io/articles/01-halo-physics",
      title: "Halo Physics",
      content_html: "Wait, so how fast does a halo need to spin to generate it's own gravity?",
      date_modified: "2021-05-28T02:30:00.000Z",
      tags: ["gaming", "physics", "maths"],
    },
  ],
});

describe("parseBlogFeed", () => {
  it("returns items sorted newest first with title, url, blurb, category, date", () => {
    const items = parseBlogFeed(SAMPLE);
    expect(items).toHaveLength(2);
    expect(items[0].title).toBe("Never, Ever Make Recursive Lambda Calls");
    expect(items[0].url).toBe("https://blog.kochie.io/articles/13-lambda-recursion");
    expect(items[0].category).toBe("Contrarian");
    expect(items[0].blurb).toContain("repeating");
    expect(items[0].publishedAt.getUTCFullYear()).toBe(2026);
  });

  it("strips HTML tags from content_html when building the blurb", () => {
    const items = parseBlogFeed(SAMPLE);
    expect(items[0].blurb.startsWith("<p>")).toBe(false);
    expect(items[0].blurb).not.toContain("</p>");
  });

  it("falls back to date_modified when date_published is absent", () => {
    const items = parseBlogFeed(SAMPLE);
    const halo = items.find((i) => i.title === "Halo Physics")!;
    expect(halo.publishedAt.getUTCFullYear()).toBe(2021);
  });

  it("uses the first tag as the category", () => {
    const items = parseBlogFeed(SAMPLE);
    const halo = items.find((i) => i.title === "Halo Physics")!;
    expect(halo.category).toBe("gaming");
  });

  it("returns an empty array for a feed with no items", () => {
    expect(parseBlogFeed(JSON.stringify({}))).toEqual([]);
    expect(parseBlogFeed(JSON.stringify({ items: [] }))).toEqual([]);
  });
});
