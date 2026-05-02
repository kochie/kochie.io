/** Reads blog.kochie.io's JSON Feed v1 and exposes the latest items.
 *  https://jsonfeed.org/version/1 */

export type BlogItem = {
  title: string;
  url: string;
  blurb: string;
  category: string;
  publishedAt: Date;
};

const BLOG_FEED_URL = "https://blog.kochie.io/feed/json";

type RawItem = {
  id?: string;
  url?: string;
  title?: string;
  content_html?: string;
  content_text?: string;
  summary?: string;
  date_published?: string;
  date_modified?: string;
  tags?: string[];
};

type RawFeed = { items?: RawItem[] };

/** Strip HTML tags and collapse whitespace into a short plain-text blurb. */
function htmlToBlurb(html: string, maxChars = 200): string {
  const stripped = html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  return stripped.length > maxChars ? stripped.slice(0, maxChars - 1).trimEnd() + "…" : stripped;
}

export function parseBlogFeed(raw: string | RawFeed): BlogItem[] {
  const feed: RawFeed = typeof raw === "string" ? JSON.parse(raw) : raw;
  const items = feed.items ?? [];

  return items
    .map<BlogItem>((it) => {
      const blurbSource = it.summary ?? it.content_text ?? it.content_html ?? "";
      return {
        title: it.title ?? "",
        url: it.url ?? it.id ?? "",
        blurb: htmlToBlurb(blurbSource),
        category: it.tags?.[0] ?? "",
        publishedAt: new Date(it.date_published ?? it.date_modified ?? 0),
      };
    })
    .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
}

export async function fetchBlogItems(limit = 3): Promise<BlogItem[]> {
  try {
    const res = await fetch(BLOG_FEED_URL, { next: { revalidate: 900 } });
    if (!res.ok) return [];
    return parseBlogFeed(await res.text()).slice(0, limit);
  } catch {
    return [];
  }
}
