import { Hero } from "@/components/home/Hero";
import { SelectedWorkRow } from "@/components/home/SelectedWorkRow";
import { ProductsRow } from "@/components/home/ProductsRow";
import { HowIWorkGrid } from "@/components/home/HowIWorkGrid";
import { WritingTeaser } from "@/components/home/WritingTeaser";
import { Closer } from "@/components/home/Closer";
import { SkyChart } from "@/components/spectacles/SkyChart/SkyChart";
import { getStudioAsterism } from "@/components/spectacles/SkyChart/asterism";
import { LiveStudio } from "@/components/spectacles/LiveStudio/LiveStudio";
import { SectionHead } from "@/components/chrome/SectionHead";
import { SectionRise } from "@/components/chrome/SectionRise";
import { AVAILABILITY } from "@/lib/availability";
import { getWeather } from "@/lib/weather";
import { fetchBlogItems } from "@/lib/blog-feed";
import { getNextFixture } from "@/lib/squiggle";
import { fetchLatestCommit } from "@/lib/github";
import { NOW } from "@/lib/now";

export default async function Home() {
  const asterism = getStudioAsterism();
  const [weather, blogItems, fixture, latestCommit] = await Promise.all([
    getWeather(),
    fetchBlogItems(1),
    getNextFixture(),
    fetchLatestCommit(),
  ]);
  const initial = {
    timestamp: new Date().toISOString(),
    melbourne: new Date().toLocaleString("en-AU", { timeZone: "Australia/Melbourne", hour: "2-digit", minute: "2-digit", hour12: false }),
    weather,
    availability: AVAILABILITY,
    latestDispatch: blogItems[0] ?? null,
    fixture,
    latestCommit,
    now: NOW,
  };

  return (
    <main>
      <Hero
        slotsOpen={AVAILABILITY.slotsOpen}
        quarter={AVAILABILITY.quarter}
        aside={<SkyChart asterism={asterism} initialDate={initial.timestamp} />}
        latestCommit={latestCommit}
        now={NOW}
      />
      <SectionRise className="max-w-(--container-ui) mx-auto px-4 md:px-8 py-20 bg-(--color-bg-deep)">
        <SectionHead title="The studio, today" sub="auto-updates every minute" kicker="// 01 · STUDIO STATUS" />
        <LiveStudio initial={initial} />
      </SectionRise>
      <SectionRise as="div">
        <SelectedWorkRow />
      </SectionRise>
      <SectionRise as="div">
        <ProductsRow />
      </SectionRise>
      <SectionRise as="div">
        <HowIWorkGrid />
      </SectionRise>
      <SectionRise as="div">
        <WritingTeaser />
      </SectionRise>
      <Closer />
    </main>
  );
}
