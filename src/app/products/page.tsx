import { getAllProducts } from "@/lib/content/products";
import { ProductCard } from "@/components/cards/ProductCard";

export const metadata = { title: "Products · Kochie Engineering / Studio" };

export default function ProductsIndex() {
  const products = getAllProducts();
  return (
    <main>
      <section className="max-w-(--container-ui) mx-auto px-4 md:px-8 py-20">
        <h1 className="text-[2rem] font-semibold tracking-tight mb-3">Products</h1>
        <p className="text-[1.1875rem] text-(--color-text-mute) max-w-[56ch] mb-10">
          Small, sharp software. Built for engineers who don&apos;t want to be sold to.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>
    </main>
  );
}
