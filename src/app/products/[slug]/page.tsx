import { notFound } from "next/navigation";
import { getAllProducts, getProductBySlug } from "@/lib/content/products";
import { ProductLayout } from "@/components/content/ProductLayout";
import { MdxContent } from "@/components/content/MdxContent";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  return (
    <main>
      <ProductLayout product={product}>
        <MdxContent source={product.body} />
      </ProductLayout>
    </main>
  );
}
