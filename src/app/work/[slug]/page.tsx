import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllWork, getWorkBySlug } from "@/lib/content/work";
import { WorkLayout } from "@/components/content/WorkLayout";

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
        <MDXRemote source={item.body} />
      </WorkLayout>
    </main>
  );
}
