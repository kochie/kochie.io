export type BlogItem = {
  title: string;
  url: string;
  blurb: string;
  category: string;
  publishedAt: Date;
};

const BLOG_RSS_URL = "https://blog.kochie.io/feed/rss.xml";

/** Strip a single surrounding <![CDATA[ ... ]]> wrapper if present. */
function unwrapCdata(s: string): string {
  const m = s.match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/);
  return m ? m[1].trim() : s.trim();
}

export function parseBlogRss(xml: string): BlogItem[] {
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  const pickTag = (block: string, tag: string) => {
    const m = block.match(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`));
    return m ? unwrapCdata(m[1]) : "";
  };

  const items: BlogItem[] = [];
  let m: RegExpExecArray | null;
  // eslint-disable-next-line no-cond-assign
  while ((m = itemRegex.exec(xml)) !== null) {
    const block = m[1];
    items.push({
      title: pickTag(block, "title"),
      url: pickTag(block, "link"),
      blurb: pickTag(block, "description"),
      category: pickTag(block, "category"),
      publishedAt: new Date(pickTag(block, "pubDate")),
    });
  }
  return items.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
}

export async function fetchBlogItems(limit = 3): Promise<BlogItem[]> {
  try {
    const res = await fetch(BLOG_RSS_URL, { next: { revalidate: 900 } });
    if (!res.ok) return [];
    const xml = await res.text();
    return parseBlogRss(xml).slice(0, limit);
  } catch {
    return [];
  }
}
