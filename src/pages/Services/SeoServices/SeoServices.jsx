import ContactCTA from "../DigitalMarketingServices/ContactCTA";
import SeoHeroSection from "./SeoHeroSection";
import SeoHighlights from "./SeoHighlights";
import SeoSubServicesGrid from "./SeoSubServicesGrid";
import SeoWhyChooseUs from "./SeoWhyChooseUs";

export default function SeoServices() {
  return (
    <main className="relative isolate overflow-hidden bg-[#02040a] pb-16 text-white sm:pb-20">
      <SeoHeroSection />
      <SeoHighlights />
      <SeoSubServicesGrid />
      <SeoWhyChooseUs />
      <ContactCTA
        eyebrow="Start ranking higher"
        title="Ready to Scale Your Organic Search?"
        description="Get a tailored SEO roadmap covering technical health, content, and authority building for your market."
        ctaLabel="Consult Our SEO Experts"
      />
    </main>
  );
}
