import { getAllProducts } from "@/lib/content/products";
import { ProductCard } from "@/components/cards/ProductCard";
import { SectionHead } from "@/components/chrome/SectionHead";

export function ProductsRow() {
  const products = getAllProducts().slice(0, 2);
  return (
    <section className="max-w-(--container-ui) mx-auto px-4 md:px-8 py-20">
      <SectionHead title="Products" kicker="// 03 · PRODUCTS" more={{ href: "/products", label: "All products →" }} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {products.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </section>
  );
}
