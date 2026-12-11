import ContactCTA from "./ContactCTA";
import HeroSection from "./HeroSection";
import IndustryInsightsSection from "./IndustryInsightsSection";
import MarketingHighlights from "./MarketingHighlights";
import ServicesOverview from "./ServicesOverview";
import WhyChooseUs from "./WhyChooseUs";
import TrendsSection from "./TrendsSection";
import DigitalMarketingStatistics from "./DigitalMarketingStatistics";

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
      <ContactCTA />
    </main>
  );
}
