import { FaqSection } from "@/components/home/FaqSection";
import { HeroSection } from "@/components/home/HeroSection";
import { PracticeAndScopeSection } from "@/components/home/PracticeAndScopeSection";
import { RedressalStrip } from "@/components/home/RedressalStrip";
import { SampleReportPreview } from "@/components/home/SampleReportPreview";
import { clientConfig } from "@/config/clientConfig";

/** Institutional homepage arranged in 4 calm editorial bands plus a slim redressal bar. */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PracticeAndScopeSection />
      <SampleReportPreview />
      <FaqSection faqs={clientConfig.faqs} />
      <RedressalStrip />
    </>
  );
}
