import { describe, it, expect } from "@jest/globals";
import { parseBlogRss } from "../blog-rss";

const SAMPLE = `<?xml version="1.0"?>
<rss version="2.0"><channel>
  <title>Field Journal</title>
  <item>
    <title>Stop writing recursive Lambdas</title>
    <link>https://blog.kochie.io/articles/13-lambda-recursion</link>
    <description>I'm not sure why this still needs repeating, but please.</description>
    <category>Contrarian</category>
    <pubDate>Sun, 27 Apr 2026 10:00:00 +1000</pubDate>
  </item>
  <item>
    <title>Halo physics, properly</title>
    <link>https://blog.kochie.io/articles/12-halo</link>
    <description>How fast does a halo need to spin to generate its own gravity?</description>
    <category>Maths</category>
    <pubDate>Sat, 12 Apr 2026 10:00:00 +1000</pubDate>
  </item>
</channel></rss>`;

describe("parseBlogRss", () => {
  it("returns the most recent items with title, url, blurb, category", () => {
    const items = parseBlogRss(SAMPLE).slice(0, 3);
    expect(items[0].title).toBe("Stop writing recursive Lambdas");
    expect(items[0].url).toBe("https://blog.kochie.io/articles/13-lambda-recursion");
    expect(items[0].category).toBe("Contrarian");
    expect(items[0].blurb).toContain("repeating");
  });
});
