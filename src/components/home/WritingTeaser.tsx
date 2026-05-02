import { fetchBlogItems } from "@/lib/blog-feed";
import { EssayCard } from "@/components/cards/EssayCard";
import { SectionHead } from "@/components/chrome/SectionHead";

export async function WritingTeaser() {
  const items = await fetchBlogItems(3);
  if (items.length === 0) return null;
  return (
    <section className="max-w-(--container-ui) mx-auto px-4 md:px-8 py-20">
      <SectionHead
        title="From the blog"
        kicker="// 05 · DISPATCH"
        more={{ href: "https://blog.kochie.io", label: "Visit Field Journal ↗", external: true }}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {items.map((item) => (
          <EssayCard
            key={item.url}
            title={item.title}
            url={item.url}
            meta={`${item.category} · 5 min read`}
            blurb={item.blurb}
          />
        ))}
      </div>
    </section>
  );
}
