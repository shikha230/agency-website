import { useCallback, useLayoutEffect, useRef, useState } from "react";
import CtaArrow from "../../../../components/CtaArrow";
import UnderlineText from "../../../../components/UnderlineText";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { serviceCategories as categories } from "../../../../data/services";
import "../../../Home/sections/IndustriesShowcase.css";

gsap.registerPlugin(ScrollTrigger);

const nationalSEOServices = [
  {
    name: "National SEO Strategy & Consulting",
    description:
      "Following an in-depth consultation, we develop a customized national SEO strategy based on your business goals, target markets, audience behaviour and competitive landscape. Our national SEO consulting focuses on identifying growth opportunities, setting priorities and creating a practical roadmap for long-term search visibility.",
    cta: "Build Your National SEO Strategy",
  },
  {
    name: "National SEO Audit",
    description:
      "With our results-oriented SEO audit approach, we assess the search performance of your website and look into the problems that might have an impact on its national visibility. Technical performance, indexing, website architecture, content quality, keyword research, and backlink profile are all part of our review.",
    cta: "Audit Your Website",
  },
  {
    name: "National Keyword Research & Targeting",
    description:
      "We look into search intent, keyword difficulty, competitiveness, and business goals and find and select appropriate national keywords through our process. This process helps us to identify highly valuable search terms and align them with relevant website pages.",
    cta: "Find National Keywords",
  },
  {
    name: "National Competitor & SERP Analysis",
    description:
      "The process of investigating and analyzing the competing sites and national search engine results pages (SERPs) to understand how other companies are attracting organic traffic and targeting valuable keywords is known as competitor analysis.",
    cta: "Analyze Your National Competitors",
  },
  {
    name: "National On-Page SEO",
    description:
      "Some of the important parts of a website are made better in order to increase relevancy, usability, and search engine understanding. Some of these include meta title tags, meta description tags, headings, content, internal linking, images, and keywords based on your National SEO goals.",
    cta: "Improve Your On-Page SEO",
  },
  {
    name: "National Technical SEO",
    description:
      "National Technical SEO involves improvements to the technical aspects of a website in terms of crawling, indexing, website structure, XML sitemap, robots instructions, canonicalization, redirects, mobile friendliness, and page speed so that search engines can access your website easily.",
    cta: "Strengthen Your Technical SEO",
  },
  {
    name: "National Off-Page SEO",
    description:
      "Authority and reputation of your website will improve via external signals. A well-planned national off-page SEO strategy may involve link acquisition, mention, industry presence, and content publishing to establish a trustworthy backlink profile.",
    cta: "Build Your Website Authority",
  },
  {
    name: "National Content Strategy & Development",
    description:
      "The process of national keyword research revolves around finding search terms of value considering the search intent, competitive nature of the term, relevance to the business and their potential conversion value. The keywords found are strategically grouped and then mapped to the appropriate website pages for nationwide visibility, traffic and audience targeting.",
    cta: "Develop Your Content Strategy",
  },
  {
    name: "National Content Optimization",
    description:
      "Content optimization is all about ensuring that your website pages are relevant, informational and relevant to the intent of the searches made by visitors. We check the structure of the content, keywords used, headings, internal links, readability and topical coverage in order to find the improvement areas.",
    cta: "Optimize Your Website Content",
  },
  {
    name: "National Link Building",
    description:
      "Backlinking helps with building website authority and credibility and improves its organic visibility on a national level. Our link building strategy involves linking with relevant sites, getting links from the editorial side, making industry connections and having credible backlinks rather than just a lot of them.",
    cta: "Strengthen Your Backlink Profile",
  },
  {
    name: "Digital PR & Brand Authority Development",
    description:
      "Brand awareness is increased by digital PR through the use of relevant publications, industry placements, expert contributions, and digital media opportunities. Our aim is to generate valuable brand placements and authoritative citations that will contribute to your business reputation, industry credibility and brand recognition in the long run.",
    cta: "Build Your Brand Authority",
  },
  {
    name: "E-E-A-T & Brand Authority Optimization",
    description:
      "Trust and credibility are important factors when it comes to creating an online presence. Reachmest helps improve the E-E-A-T factors of your website, such as business details, author descriptions, expertise, customer reviews and quality content, which will position your business as an authority in its industry.",
    cta: "Strengthen Your Online Credibility",
  },
  {
    name: "National SEO for Multi-Location Businesses",
    description:
      "Multi-location businesses require national search engine optimization to be carried out effectively. It requires a well-organized strategy that includes location-based landing pages, internal links, business data and regional content. We help you improve these elements in order to boost search visibility across multiple target locations.",
    cta: "Expand Your Multi-Location Visibility",
  },
  {
    name: "Performance Tracking for National SEO",
    description:
      "Performance tracking consistently will enable you to evaluate the performance of your website in national searches. Keyword rankings, organic traffic, indexing status, technical performance, and engagement metrics will help us find new opportunities and improve your national SEO campaign.",
    cta: "Monitor Your SEO Performance",
  },
  {
    name: "National SEO Analytics & Reporting",
    description:
      "Our SEO report gives you insight into the progress of your campaign and organic search performance. The report will be generated from our tracking on key metrics such as keyword visibility, impressions, clicks, organic sessions, conversions, and inquiries. This information is helpful in evaluating the progress of your SEO campaigns.",
    cta: "Track Your National SEO Growth",
  },
];

const fallbackImage = Object.values(categories)
  .flatMap((category) => category.services ?? [])
  .find((service) => service.image)?.image;

export default function IndustriesShowcaseSection() {
  const sectionRef = useRef(null);
  const listWindowRef = useRef(null);
  const listRef = useRef(null);
  const scrollTriggerRef = useRef(null);
  const activeIndexRef = useRef(0);
  const descriptionRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const services = nationalSEOServices;
  const activeService = services[activeIndex];

  const activate = useCallback((nextIndex) => {
    const safeIndex = Math.max(
      0,
      Math.min(nationalSEOServices.length - 1, nextIndex)
    );

    activeIndexRef.current = safeIndex;
    setActiveIndex(safeIndex);
  }, []);

  // Scroll-based service navigation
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

        const serviceCount = services.length;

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
  }, [activate, services.length]);

  // Service description animation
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
  }, [activeIndex]);

  // Click service to navigate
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

  return (
    <section
      ref={sectionRef}
      id="seo-services"
      className="industries-showcase"
    >
      <div className="industries-showcase__inner">

        {/* Section Heading */}
        <header className="industries-showcase__header">
          <div className="industries-showcase__heading-copy xl:max-w-none">

            <span className="mb-5 inline-flex items-center gap-3 text-xs font-semibold tracking-[4px] text-cyan-400 md:text-sm">
              <span className="h-[2px] w-8 bg-gradient-to-r from-blue-500 to-cyan-400" />
              O U R &nbsp; S E R V I C E S
            </span>

            <h2 className="text-3xl font-medium leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[42px] xl:max-w-none">
              Our Comprehensive Range of{" "}
              <br className="hidden md:block" />
              <UnderlineText>
                National SEO Services
              </UnderlineText>
            </h2>

            <p>
              By using our tailored and strategic SEO solutions, we deliver
              results-driven National SEO services through strategic planning,
              technical optimization and quality content to improve organic
              visibility, attract relevant traffic and generate qualified
              business opportunities.
            </p>

            <p>
              We offer a comprehensive range of National SEO services designed
              to help businesses improve organic search performance and expand
              their reach across the country.
            </p>

          </div>
        </header>

        {/* Services Content */}
        <div
          className="industries-showcase__grid"
          id="services-panel"
        >

          {/* Service Image */}
          <div
            className="industries-showcase__image-wrap blue-backlight transition-[filter] duration-300 motion-reduce:transition-none"
            aria-label={`${activeService.name} service image`}
          >
            {fallbackImage && (
              <img
                src={fallbackImage}
                alt="National SEO services and digital marketing"
                loading="eager"
                decoding="async"
                className="industries-showcase__image is-active"
              />
            )}
          </div>

          {/* Service List */}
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

          {/* Active Service Details */}
          <div
            className="industries-showcase__details"
            aria-live="polite"
          >
            <div
              key={activeService.name}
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