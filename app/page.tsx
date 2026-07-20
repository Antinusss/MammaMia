import { Hero } from "@/components/sections/hero";
import { ProblemStats } from "@/components/sections/problem-stats";
import { ImagineTimeline } from "@/components/sections/imagine-timeline";
import { ExperienceCards } from "@/components/sections/experience-cards";
import { PhoneMockupShowcase } from "@/components/sections/phone-mockup-showcase";
import { MarketplacePreview } from "@/components/sections/marketplace-preview";
import { AiCompanionDemo } from "@/components/sections/ai-companion-demo";
import { ImpactCounters } from "@/components/sections/impact-counters";
import { VisionStatement } from "@/components/sections/vision-statement";
import { FinalCta } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <main>
      <Hero />
      <ProblemStats />
      <ImagineTimeline />
      <ExperienceCards />
      <PhoneMockupShowcase />
      <MarketplacePreview />
      <AiCompanionDemo />
      <ImpactCounters />
      <VisionStatement />
      <FinalCta />
    </main>
  );
}
