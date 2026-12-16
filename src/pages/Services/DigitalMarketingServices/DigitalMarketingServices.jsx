import HeroSection from "./HeroSection";
import IndustryInsightsSection from "./IndustryInsightsSection";
import MarketingHighlights from "./MarketingHighlights";
import ServicesOverview from "./ServicesOverview";
import WhyChooseUs from "./WhyChooseUs";
import TrendsSection from "./TrendsSection";
import DigitalMarketingStatistics from "./DigitalMarketingStatistics";
import BrandGrowthSection from "./BrandGrowthSolutions";
import ProcessWaveTimeline from "./ProcessWaveTimeline";
import DigitalMarketingApproach from "./DigitalMarketingApproach";
import WhenItMatters from "./WhenItMatters";
import WhyChooseReachmestDigitalMarketing from "./WhyChooseReachmestDigitalMarketing";
import TechStackSection from "./TechStackSection";
import IndustriesWeServeSection from "../../Home/sections/IndustriesWeServeSection";
import ClientsTestimonialsSection from "../../Home/sections/ClientsTestimonialsSection";
import FaqSection from "../../Home/sections/FaqSection";
import { digitalMarketingFaqs } from "./digitalMarketingFaqs";


export default function DigitalMarketingServices() {
  return (
    <main className="relative isolate overflow-hidden bg-[#02040a] pb-16 text-white sm:pb-20">
      <HeroSection />
      <MarketingHighlights />
      <IndustryInsightsSection />
      <ServicesOverview />
      <WhyChooseUs />
      <TrendsSection />
      <DigitalMarketingStatistics />
      <BrandGrowthSection />
      <ProcessWaveTimeline />
      <DigitalMarketingApproach />
      <WhenItMatters />
      <WhyChooseReachmestDigitalMarketing />
      <TechStackSection />
      <IndustriesWeServeSection />
      <ClientsTestimonialsSection />
      <FaqSection items={digitalMarketingFaqs} />
    </main>
  );
}
