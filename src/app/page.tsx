import { HeroSection } from "@/components/home/HeroSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { RedressalStrip } from "@/components/home/RedressalStrip";
import { SampleReportPreview } from "@/components/home/SampleReportPreview";
import { ScopeBoundarySection } from "@/components/home/ScopeBoundarySection";

/** Institutional homepage composing pure Server Component sections. */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProcessSection />
      <SampleReportPreview />
      <ScopeBoundarySection />
      <RedressalStrip />
    </>
  );
}
