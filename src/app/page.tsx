import { Hero } from "@/components/home/Hero";
import { SelectedWorkRow } from "@/components/home/SelectedWorkRow";
import { ProductsRow } from "@/components/home/ProductsRow";
import { HowIWorkGrid } from "@/components/home/HowIWorkGrid";
import { WritingTeaser } from "@/components/home/WritingTeaser";
import { SkyChart } from "@/components/spectacles/SkyChart/SkyChart";
import { getStudioAsterism } from "@/components/spectacles/SkyChart/asterism";

export default function Home() {
  const asterism = getStudioAsterism();
  return (
    <main>
      <Hero
        slotsOpen={2}
        quarter="Q3 2026"
        aside={<SkyChart asterism={asterism} initialDate={new Date().toISOString()} />}
      />
      <SelectedWorkRow />
      <ProductsRow />
      <HowIWorkGrid />
      <WritingTeaser />
    </main>
  );
}
