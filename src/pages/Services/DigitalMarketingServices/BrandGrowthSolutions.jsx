
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import CtaArrow from "../../../components/CtaArrow";
import UnderlineText from "../../../components/UnderlineText";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../../Home/sections/IndustriesShowcase.css";

gsap.registerPlugin(ScrollTrigger);

const categories = {
  marketing: {
    label: "Digital Marketing",
    services: [
      {
        name: "Digital Marketing Services",
        image: "/images/services/digital-marketing.jpg",
        description:
          "Get more leads and reach by using our personalized digital marketing strategies and services. Reachmest will help you boost your digital presence locally, nationwide, and globally across search engines and AI engines.",
        cta: "Get Started Now",
      },
      {
        name: "Search Engine Optimization (SEO)",
        image: "/images/services/seo.jpg",
        description:
          "We provide a suite of SEO services to improve site visibility and organic traffic. Our SEO specialists help businesses improve their discoverability across major search engines, including Google and Bing, through strategic and data-driven solutions. From technical SEO and content optimization to strategic link building, we develop tailored strategies that improve search rankings, attract qualified traffic, and support your long-term business objectives.",
        cta: "Boost Your Search Rankings",
      },
      {
        name: "AI Search Optimization (GEO & AEO)",
        image: "/images/services/ai-search.jpg",
        description:
          "Improve your visibility across major AI-powered search engines, including ChatGPT, Gemini, Claude and Perplexity, through our strategic GEO and AEO approaches. We help you develop high-quality, relevant and structured content to help AI understand, cite and recommend your brand.",
        cta: "Improve Your Visibility in AI Search",
      },
      {
        name: "AI Marketing",
        image: "/images/services/ai-marketing.jpg",
        description:
          "Our AI marketing specialists utilize their knowledge and skills, combined with AI tools, to understand and adjust to consumer needs, developing, implementing and automating data-driven marketing strategies and campaigns.",
        cta: "Discover Smarter AI Marketing Solutions",
      },
      {
        name: "Content Marketing",
        image: "/images/services/content-marketing.jpg",
        description:
          "We have marketing professionals with expertise in developing tailored and optimized content for search and other marketing channels. We apply artificial intelligence and data to produce content, and analyze and optimize content to improve SERP rankings.",
        cta: "Get Started Today",
      },
      {
        name: "Social Media Marketing & Management",
        image: "/images/services/social-media.jpg",
        description:
          "We are a social media marketing and management agency committed to increasing your brand visibility, connecting with the right audiences and driving business growth. Our team manages end-to-end social media activities according to your business goals.",
        cta: "Get Started Today",
      },
      {
        name: "Performance Marketing",
        image: "/images/services/performance-marketing.jpg",
        description:
          "At Reachmest, our performance marketing experts help clients achieve high ROAS, reach the right audiences, effectively manage advertising budgets and optimize campaigns. We focus on audience research, paid search, paid social, conversion tracking and continuous optimization to achieve your goals.",
        cta: "Get Started Today",
      },
      {
        name: "PPC Management & Marketing",
        image: "/images/services/ppc.jpg",
        description:
          "Our PPC experts help your business gain greater visibility across major search engines like Google and Bing while reaching the audiences that matter most. Through strategic, data-driven PPC campaigns, we focus on improving Quality Scores, maximizing ad performance and driving more conversions. From keyword research and audience targeting to compelling ad copy, campaign optimization and conversion tracking, we manage your campaigns end to end to maximize advertising ROI.",
        cta: "Get Started with PPC Marketing",
      },
      {
        name: "Email Marketing",
        image: "/images/services/email-marketing.jpg",
        description:
          "Improve customer relationships, convert subscribers into customers and increase sales using personalized emails with marketing automation. We take a data-driven approach to email marketing campaigns to achieve long-term business growth and improve overall engagement and conversions.",
        cta: "Turn Emails into Business Opportunities",
      },
      {
        name: "Marketing Automation",
        image: "/images/services/marketing-automation.jpg",
        description:
          "We use automated marketing and sales software to create scalable systems that increase the flow of qualified leads and improve the quality of interactions throughout the customer journey.",
        cta: "Streamline Marketing with Smart Automation",
      },
      {
        name: "Conversion Rate Optimization (CRO)",
        image: "/images/services/cro.jpg",
        description:
          "We provide conversion-rate optimization and marketing automation solutions to increase website inquiries and leads through improved usability, user experience and design; enhanced calls to action; effective landing pages; clear conversion paths; and data-backed, A/B-tested strategies.",
        cta: "Optimize Website for More Conversions",
      },
      {
        name: "Lead Generation",
        image: "/images/services/lead-generation.jpg",
        description:
          "We offer marketing and sales software that seamlessly integrates to increase the quality and quantity of leads by attracting qualified prospects and converting more web visitors into customers. Our data-driven and results-focused strategies help companies build their customer base through SEO, PPC advertising and other online platforms.",
        cta: "Generate More Quality Leads",
      },
      {
        name: "B2B Digital Marketing",
        image: "/images/services/b2b-marketing.jpg",
        description:
          "Our strategic digital marketing solutions combine marketing and sales automation, CRM software, integrated services and support to help businesses optimize their lead and sales pipelines. We help B2B brands reach the right audiences with the right messages at every stage of their buying journey, build customer trust and achieve measurable growth.",
        cta: "Ready to Grow Your B2B Business?",
      },
      {
        name: "B2C Digital Marketing",
        image: "/images/services/b2c-marketing.jpg",
        description:
          "Understanding consumer behavior and using digital marketing strategies to meet business growth goals is the focus of our B2C digital marketing solutions. From raising brand awareness to lead generation and improving conversions, our strategies are data-driven and aligned with measurable business objectives.",
        cta: "Ready to Reach More Customers?",
      },
      {
        name: "Ecommerce Digital Marketing",
        image: "/images/services/ecommerce-marketing.jpg",
        description:
          "Our focus with ecommerce marketing is product marketing. We improve product visibility, increase relevant online traffic and optimize customer journeys to increase conversions. Through SEO, paid advertising, social media and product page marketing, we implement data-driven strategies and campaigns to meet your business goals.",
        cta: "Grow Your E-Store with Smarter Marketing",
      },
    ],
  },
};

export default function IndustriesShowcaseSection() {
  const sectionRef = useRef(null);
  const listWindowRef = useRef(null);
  const listRef = useRef(null);
  const scrollTriggerRef = useRef(null);
  const activeIndexRef = useRef(0);
  const descriptionRef = useRef(null);

  const [category, setCategory] = useState("marketing");
  const [activeIndex, setActiveIndex] = useState(0);

  const services = categories[category].services;
  const activeService = services[activeIndex];

  const activate = useCallback((nextIndex) => {
    const safeIndex = Math.max(
      0,
      Math.min(categories[category].services.length - 1, nextIndex)
    );

    activeIndexRef.current = safeIndex;
    setActiveIndex(safeIndex);
  }, [category]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const list = listRef.current;
    const listWindow = listWindowRef.current;

    if (!section || !list || !listWindow) return undefined;

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const itemStep = () =>
          window.innerWidth < 768 ? 54 : 68;

        const listOffset = (index) => {
          const focusLine = listWindow.clientHeight * 0.34;

          return (
            focusLine +
            itemStep() / 2 +
            4 -
            itemStep() * (index + 0.5)
          );
        };

        const serviceCount = categories[category].services.length;

        const tween = gsap.fromTo(
          list,
          { y: () => listOffset(0) },
          {
            y: () => listOffset(serviceCount - 1),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () =>
                `+=${window.innerHeight * serviceCount * 0.68}`,
              pin: true,
              scrub: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const nextIndex = Math.round(
                  self.progress * (serviceCount - 1)
                );

                if (nextIndex !== activeIndexRef.current) {
                  activate(nextIndex);
                }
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
  }, [activate, category]);

  useLayoutEffect(() => {
    const node = descriptionRef.current;

    if (
      !node ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const tween = gsap.fromTo(
      node,
      { autoAlpha: 0, y: 10 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.3,
        ease: "power2.out",
        clearProps: "all",
      }
    );

    return () => tween.kill();
  }, [activeIndex, category]);

  const handleServiceClick = (index) => {
    const trigger = scrollTriggerRef.current;

    if (!trigger) {
      activate(index);
      return;
    }

    const progress = index / (services.length - 1);

    window.scrollTo({
      top:
        trigger.start +
        (trigger.end - trigger.start) * progress,
      behavior: "smooth",
    });
  };

  const selectCategory = (nextCategory) => {
    if (nextCategory === category) return;

    setCategory(nextCategory);
    activeIndexRef.current = 0;
    setActiveIndex(0);
  };

  return (
    <section
      ref={sectionRef}
      id="seo-services"
      className="industries-showcase"
    >
      <div className="industries-showcase__inner">
        <header className="industries-showcase__header">
          <div className="industries-showcase__heading-copy xl:max-w-none">
            <h2 className="text-3xl font-medium leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[42px] xl:max-w-none">
              End-to-End Digital Marketing
              <br />
              Solutions at Reachmest{" "}
              <UnderlineText>That Drive Growth</UnderlineText>
            </h2>

            <p>
              Explore our complete range of digital marketing solutions
              designed to increase visibility, attract qualified leads,
              connect with your audience and accelerate business growth.
            </p>
          </div>
        </header>

        <div
          className="industries-showcase__tabs"
          role="tablist"
          aria-label="Service categories"
        >
          {Object.entries(categories).map(([key, value]) => (
            <button
              key={key}
              id={`services-tab-${key}`}
              type="button"
              role="tab"
              aria-selected={category === key}
              aria-controls="services-panel"
              className={`industries-showcase__tab${
                category === key ? " is-active" : ""
              }`}
              onClick={() => selectCategory(key)}
            >
              {value.label}
            </button>
          ))}
        </div>

        <div
          className="industries-showcase__grid"
          id="services-panel"
          role="tabpanel"
          aria-labelledby={`services-tab-${category}`}
        >
          <div
            className="industries-showcase__image-wrap blue-backlight transition-[filter] duration-300 motion-reduce:transition-none"
            aria-label={`${activeService.name} service image`}
          >
            {services.map((service, index) => (
              <img
                key={service.name}
                src={service.image}
                alt={service.name}
                aria-hidden={activeIndex !== index}
                loading="eager"
                decoding="async"
                className={`industries-showcase__image${
                  activeIndex === index ? " is-active" : ""
                }`}
              />
            ))}
          </div>

          <div className="industries-showcase__list-column">
            <div
              className="industries-showcase__list-window"
              ref={listWindowRef}
            >
              <span
                className="industries-showcase__focus-line"
                aria-hidden="true"
              />

              <ul
                className="industries-showcase__list"
                id="seo-service-list"
                ref={listRef}
              >
                {services.map((service, index) => {
                  const isActive = index === activeIndex;

                  return (
                    <li
                      className="industries-showcase__item"
                      key={service.name}
                    >
                      <button
                        type="button"
                        aria-current={isActive ? "true" : undefined}
                        className={`industries-showcase__industry${
                          isActive ? " is-active" : ""
                        }`}
                        style={{
                          opacity: Math.max(
                            0.26,
                            1 - Math.abs(index - activeIndex) * 0.24
                          ),
                        }}
                        onClick={() => handleServiceClick(index)}
                      >
                        {service.name}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div
            className="industries-showcase__details"
            aria-live="polite"
          >
            <div
              key={`${category}-${activeService.name}`}
              ref={descriptionRef}
            >
              <h3 className="industries-showcase__service-title">
                {activeService.name}
              </h3>

              <p className="industries-showcase__description">
                {activeService.description}
              </p>

              <CtaArrow href="#contact" variant="dark">
                {activeService.cta}
              </CtaArrow>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
