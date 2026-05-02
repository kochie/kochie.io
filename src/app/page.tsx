import { Hero } from "@/components/home/Hero";
import { SelectedWorkRow } from "@/components/home/SelectedWorkRow";
import { ProductsRow } from "@/components/home/ProductsRow";
import { HowIWorkGrid } from "@/components/home/HowIWorkGrid";
import { WritingTeaser } from "@/components/home/WritingTeaser";

export default function Home() {
  return (
    <main>
      <Hero slotsOpen={2} quarter="Q3 2026" />
      <SelectedWorkRow />
      <ProductsRow />
      <HowIWorkGrid />
      <WritingTeaser />
    </main>
  );
}
