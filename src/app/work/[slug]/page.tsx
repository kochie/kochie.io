import { notFound } from "next/navigation";
import { getAllWork, getWorkBySlug } from "@/lib/content/work";
import { WorkLayout } from "@/components/content/WorkLayout";
import { MdxContent } from "@/components/content/MdxContent";

export function generateStaticParams() {
  return getAllWork().map((w) => ({ slug: w.slug }));
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getWorkBySlug(slug);
  if (!item) notFound();
  return (
    <main>
      <WorkLayout item={item}>
        <MdxContent source={item.body} />
      </WorkLayout>
    </main>
  );
}
