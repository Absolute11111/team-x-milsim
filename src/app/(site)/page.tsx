import { Hero } from "@/components/home/hero";
import { AboutSection } from "@/components/home/about-section";
import { ValuesSection } from "@/components/home/values-section";
import { StatsSection } from "@/components/home/stats-section";
import { OperationsPreview } from "@/components/home/operations-preview";
import { RecruitmentCta } from "@/components/home/recruitment-cta";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ValuesSection />
      <StatsSection />
      <OperationsPreview />
      <RecruitmentCta />
    </>
  );
}
