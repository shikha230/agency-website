import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BarChart3,
  BookOpen,
  Building2,
  ClipboardCheck,
  Code2,
  FileText,
  Gauge,
  Globe,
  Link2,
  ListChecks,
  Map,
  MapPin,
  MapPinned,
  Search,
  Star,
  Store,
  Target,
} from "lucide-react";
import CtaArrow from "../../../../components/CtaArrow";
import UnderlineText from "../../../../components/UnderlineText";
import "../../../Home/sections/IndustriesShowcase.css";
gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Local SEO Strategy & Consulting",
    description: "We develop tailored local SEO strategies by evaluating your business goals, target locations, audience behaviour and local competition. Our approach prioritises opportunities across Google Business Profile, local keywords, website pages, citations and reputation signals to support local growth.",
    cta: "Build Your Local SEO Strategy",
    icon: Target,
  },
  {
    title: "Local SEO Audits",
    description: "Our Local SEO Audit evaluates your website, Google Business Profile, business listings, local keyword visibility and competitors to identify issues affecting your local search performance. We provide actionable recommendations to address listing inconsistencies, technical problems, content gaps and other optimization opportunities.",
    cta: "Request a Local SEO Audit",
    icon: ClipboardCheck,
  },
  {
    title: "Google Business Profile Optimization",
    description: "We optimize your Google Business Profile with accurate business details, relevant categories, services, descriptions, photos, opening hours and service areas to improve visibility across Google Search and Maps. Ongoing profile management keeps your information updated and helps customers discover your business.",
    cta: "Optimize Your Google Business Profile",
    icon: Store,
  },
  {
    title: "Google Maps SEO",
    description: "By using our strategic Google Maps SEO solutions, we improve your business visibility in relevant local searches through Google Business Profile (GMP) optimization, accurate business information, location-based content, customer reviews and local authority building. We help nearby customers discover your business and take action.",
    cta: "Improve Your Google Maps Visibility",
    icon: MapPinned,
  },
  {
    title: "Local Keyword Research & Competitor Analysis",
    description: "Our local keyword research identifies relevant location-based search terms, customer search intent and competitor opportunities to help optimize your website, landing pages and Google Business Profile for better local visibility.",
    cta: "Discover Local Keyword Opportunities",
    icon: Search,
  },
  {
    title: "Local On-Page SEO",
    description: "SEO experts at Reachmest optimize page titles, meta descriptions, headings, content, internal links, image alt text and location-specific information. This helps search engines understand your services and locations while improving local search relevance and user experience.",
    cta: "Optimize Your Website Pages",
    icon: FileText,
  },
  {
    title: "Location Page Optimization",
    description: "We create and optimise unique location pages with relevant local keywords, useful content, business information, FAQs and internal links to improve geographical visibility. Each page is designed to provide genuine value to local visitors and attract potential customers in targeted areas.",
    cta: "Strengthen Your Location Pages",
    icon: Map,
  },
  {
    title: "Local Technical SEO",
    description: "Our local technical SEO services address issues affecting website speed, mobile usability, crawlability, indexation and overall site performance. We optimise technical elements, including URL structure, canonical tags, redirects, sitemaps and internal links, to support better local search visibility and user experience.",
    cta: "Improve Your Website Health",
    icon: Gauge,
  },
  {
    title: "Local Business Schema Markup",
    description: "At Reachmest, our local schema services implement and validate relevant structured data, such as LocalBusiness, organization and service schema, to help search engines better understand your business, services and location information.",
    cta: "Strengthen Your Local Presence",
    icon: Code2,
  },
  {
    title: "Local Citation Building & Management",
    description: "By using our strategic SEO solutions, we ensure your business information remains accurate and consistent across relevant online directories, industry platforms and trusted local listing sites. In addition to that, we also focus on listing quality, relevance and consistency to strengthen your local online presence.",
    cta: "Build Consistent Local Citations",
    icon: ListChecks,
  },
  {
    title: "NAP Consistency & Business Listings Management",
    description: "We will audit and manage your business listings so that your name, address, phone number (NAP), website URL, and other important information is always consistent on important platforms. This will help you build trust and establish an online presence for your brand.",
    cta: "Manage Your Business Listings",
    icon: Building2,
  },
  {
    title: "Local Link Building",
    description: "By using our strategic link building solutions, we aim to get you backlinks from trusted local sites, business directories, community groups, and trade publications.",
    cta: "Strengthen Your Local Authority",
    icon: Link2,
  },
  {
    title: "Local Content Marketing",
    description: "Develop localized content for our customers in the form of local articles, localized services page, local guides, FAQS and content marketing based on the customer search intent.",
    cta: "Create Locally Relevant Content",
    icon: BookOpen,
  },
  {
    title: "Online Reviews & Reputation Management",
    description: "Manage your online reputation with our review management services that will help you monitor your online reviews and suggest ways for encouraging genuine reviews from your customers.",
    cta: "Strengthen Your Online Reputation",
    icon: Star,
  },
  {
    title: "Multi-Location SEO",
    description: "Using our strategic SEO solutions, our SEO experts can help you enhance your visibility in local search results for all your branches through our optimized Google Business Profiles, local pages, local keywords and citations.",
    cta: "Grow Across Multiple Locations",
    icon: Globe,
  },
  {
    title: "Service Area Business SEO",
    description: "Reachmest offers local business services SEO through Google Business Profile optimization, localized keywords, relevant content, and local link building for improving your visibility. Our goal is to showcase your services and operating locations to get clients from your target city, and country.",
    cta: "Expand Your Reach",
    icon: MapPin,
  },
  {
    title: "Local SEO Tracking & Reporting",
    description: "Local SEO tracking and reporting involves monitoring the ranking of your localized keywords, Google Business Profile performance, website traffic, calls, enquiries, and conversion rates. With regular reporting, you will have insights on how to improve your local SEO campaign.",
    cta: "Track Your Local SEO Performance",
    icon: BarChart3,
  },
];

export default function LocalSEOServicesOverview() {
  const sectionRef = useRef(null);
  const listWindowRef = useRef(null);
  const listRef = useRef(null);
  const scrollTriggerRef = useRef(null);
  const activeIndexRef = useRef(0);
  const descriptionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeService = services[activeIndex];
  const ActiveIcon = activeService.icon;

  const activate = useCallback((nextIndex) => {
    const safeIndex = Math.max(0, Math.min(services.length - 1, nextIndex));
    activeIndexRef.current = safeIndex;
    setActiveIndex(safeIndex);
  }, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const list = listRef.current;
    const listWindow = listWindowRef.current;
    if (!section || !list || !listWindow) return undefined;

    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const itemStep = () => window.innerWidth < 768 ? 54 : 68;
        const listOffset = (index) => {
          const focusLine = listWindow.clientHeight * 0.34;
          return focusLine + itemStep() / 2 + 4 - itemStep() * (index + 0.5);
        };

        const tween = gsap.fromTo(
          list,
          { y: () => listOffset(0) },
          {
            y: () => listOffset(services.length - 1),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${window.innerHeight * services.length * 0.68}`,
              pin: true,
              scrub: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const nextIndex = Math.round(self.progress * (services.length - 1));
                if (nextIndex !== activeIndexRef.current) activate(nextIndex);
              },
            },
          }
        );

        scrollTriggerRef.current = tween.scrollTrigger;
        return () => {
          scrollTriggerRef.current = null;
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      media.add("(prefers-reduced-motion: reduce)", () => {
        scrollTriggerRef.current = null;
        gsap.set(list, { clearProps: "transform" });
      });
      return () => media.revert();
    }, section);

    return () => context.revert();
  }, [activate]);

  useLayoutEffect(() => {
    const node = descriptionRef.current;
    if (!node || prefersReducedMotion) return undefined;
    const tween = gsap.fromTo(
      node,
      { autoAlpha: 0, y: 10 },
      { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out", clearProps: "all" }
    );
    return () => tween.kill();
  }, [activeIndex, prefersReducedMotion]);

  const handleServiceClick = (index) => {
    const trigger = scrollTriggerRef.current;
    if (!trigger) {
      activate(index);
      return;
    }
    const progress = index / (services.length - 1);
    window.scrollTo({
      top: trigger.start + (trigger.end - trigger.start) * progress,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section ref={sectionRef} id="local-seo-services-showcase" className="industries-showcase">
      <div className="industries-showcase__inner">
        <header className="industries-showcase__header">
          <div className="industries-showcase__heading-copy xl:max-w-none">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.4em] text-cyan-300">O U R&nbsp;&nbsp; S E R V I C E S</p>
            <h2 className="text-3xl font-medium leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[42px] xl:max-w-none">
              Our Comprehensive Range of Local SEO{" "}
              <UnderlineText>Services</UnderlineText>
            </h2>
            <p>
              Get peace of mind with Reachmest managing every aspect of your local SEO, from strategy and technical optimization to content and link building, helping your business attract nearby customers.
            </p>
          </div>
        </header>

        <div className="industries-showcase__tabs" aria-label="Service category">
          <span className="industries-showcase__tab is-active">Local SEO</span>
        </div>

        <div className="industries-showcase__grid" aria-label="Local SEO services">
          <div className="industries-showcase__image-wrap blue-backlight" role="img" aria-label={`Visual for ${activeService.title}`}>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#07152a] via-[#0b1b31] to-[#050914]" />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,.08)_1px,transparent_1px)] bg-[size:30px_30px]" />
            <div aria-hidden="true" className="absolute -right-12 -top-12 size-48 rounded-full bg-cyan-400/20 blur-[70px]" />
            <div aria-hidden="true" className="absolute inset-[12%] rounded-full border border-cyan-200/10" />
            <div aria-hidden="true" className="absolute inset-[22%] rounded-full border border-cyan-200/[0.08]" />
            <AnimatePresence mode="sync" initial={false}>
              <motion.div
                key={activeService.title}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, clipPath: "inset(0 0 0 100%)" }}
                animate={{ opacity: 1, scale: 1, clipPath: "inset(0 0 0 0%)" }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 1.03, clipPath: "inset(0 100% 0 0)" }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
              >
                <span className="grid size-20 place-items-center rounded-[24px] border border-cyan-100/25 bg-cyan-300/[0.08] text-cyan-100 shadow-[0_0_60px_rgba(34,211,238,0.16)] sm:size-24">
                  <ActiveIcon aria-hidden="true" className="size-10 sm:size-12" strokeWidth={1.4} />
                </span>
                <span className="mt-6 text-[10px] font-semibold uppercase tracking-[0.24em] text-cyan-200/80">LOCAL SEO SERVICE {String(activeIndex + 1).padStart(2, "0")}</span>
                <span className="mt-2 max-w-sm text-lg font-medium leading-snug text-white sm:text-xl">{activeService.title}</span>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="industries-showcase__list-column">
            <div className="industries-showcase__list-window" ref={listWindowRef}>
              <span className="industries-showcase__focus-line" aria-hidden="true" />
              <ul className="industries-showcase__list" id="local-seo-service-list" ref={listRef}>
                {services.map((service, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <li className="industries-showcase__item" key={service.title}>
                      <button
                        type="button"
                        aria-current={isActive ? "true" : undefined}
                        className={`industries-showcase__industry${isActive ? " is-active" : ""}`}
                        style={{ opacity: Math.max(0.26, 1 - Math.abs(index - activeIndex) * 0.24) }}
                        onClick={() => handleServiceClick(index)}
                      >
                        {service.title}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="industries-showcase__details" aria-live="polite">
            <div key={activeService.title} ref={descriptionRef}>
              <h3 className="industries-showcase__service-title">{activeService.title}</h3>
              <p className="industries-showcase__description">{activeService.description}</p>
              <CtaArrow href="/#contact" variant="dark">{activeService.cta}</CtaArrow>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}