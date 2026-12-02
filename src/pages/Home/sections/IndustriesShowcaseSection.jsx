import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import image1 from "../../../assets/image (1).jpg";
import image2 from "../../../assets/image (2).jpg";
import image3 from "../../../assets/image (3).jpg";
import image4 from "../../../assets/image (4).jpg";
import image5 from "../../../assets/image (5).jpg";
import "./IndustriesShowcase.css";

gsap.registerPlugin(ScrollTrigger);

const seoServices = [
  {
    name: "AI Search Optimization",
    image: image4,
    description:
      "Make your brand easier to find across AI-powered search. We strengthen your content, authority, and structure so the right answers point back to your business.",
  },
  {
    name: "Google Business Profile",
    image: image1,
    description:
      "Show up where local customers are searching. We optimize your business profile, service details, and local signals to turn nearby searches into real enquiries.",
  },
  {
    name: "Technical SEO Audit",
    image: image3,
    description:
      "Find and fix the technical issues holding your website back. We review crawlability, site speed, indexation, and structure, then give you a clear plan to improve.",
  },
  {
    name: "SEO Analysis",
    image: image2,
    description:
      "Understand what is driving your organic performance. We uncover keyword opportunities, benchmark competitors, and turn your data into practical next steps.",
  },
  {
    name: "SEO Consulting",
    image: image5,
    description:
      "Get experienced SEO guidance shaped around your goals. We work alongside your team to prioritize opportunities and build a strategy you can put into action.",
  },
  {
    name: "SEO Copywriting",
    image: image4,
    description:
      "Publish useful, search-focused content that sounds like your brand. Our writers balance clear answers for readers with the structure search engines understand.",
  },
  {
    name: "Blogging Services",
    image: image2,
    description:
      "Build steady organic reach with a consistent flow of valuable articles. From topic research to polished drafts, we make content production easier to scale.",
  },
  {
    name: "Link Building",
    image: image3,
    description:
      "Earn relevant links that support your authority and long-term visibility. We focus on thoughtful outreach and quality placements that make sense for your business.",
  },
  {
    name: "Digital PR",
    image: image1,
    description:
      "Put your expertise in front of the right audiences. We shape compelling stories and campaigns that can earn meaningful coverage, attention, and links.",
  },
  {
    name: "Website Migration",
    image: image5,
    description:
      "Website migration covers any move to a new domain, platform, host or design, planned so your organic traffic moves with you. It can be the riskiest thing you do for your SEO: one missed redirect can erase rankings that took years to build. Our SEO and web development teams map every old URL to its new one, set up redirects and canonical tags, keep your valuable permalinks and update Google Search Console. After launch we check rankings and traffic so you can make the switch knowing exactly what changed.",
  },
];

const FOCUS_RATIO = 0.34;
const PIN_VH_PER_SERVICE = 0.68;

export default function IndustriesShowcaseSection() {
  const sectionRef = useRef(null);
  const listWindowRef = useRef(null);
  const listRef = useRef(null);
  const scrollTriggerRef = useRef(null);
  const activeIndexRef = useRef(0);
  const descriptionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = seoServices[activeIndex];

  const activate = useCallback((nextIndex) => {
    const safeIndex = Math.max(0, Math.min(seoServices.length - 1, nextIndex));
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
        const itemStep = () => (window.innerWidth < 768 ? 54 : 68);
        const listOffset = (index) => {
          const focusLine = listWindow.clientHeight * FOCUS_RATIO;
          return focusLine - itemStep() * (index + 0.5);
        };

        const tween = gsap.fromTo(
          list,
          { y: () => listOffset(0) },
          {
            y: () => listOffset(seoServices.length - 1),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${window.innerHeight * seoServices.length * PIN_VH_PER_SERVICE}`,
              pin: true,
              scrub: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const nextIndex = Math.round(self.progress * (seoServices.length - 1));
                if (nextIndex !== activeIndexRef.current) activate(nextIndex);
              },
            },
          },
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
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const tween = gsap.fromTo(
      node,
      { autoAlpha: 0, y: 10 },
      { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out", clearProps: "all" },
    );
    return () => tween.kill();
  }, [activeIndex]);

  const handleServiceClick = (index) => {
    const trigger = scrollTriggerRef.current;
    if (!trigger) {
      activate(index);
      return;
    }

    const progress = index / (seoServices.length - 1);
    window.scrollTo({
      top: trigger.start + (trigger.end - trigger.start) * progress,
      behavior: "smooth",
    });
  };

  return (
    <section ref={sectionRef} id="seo-services" className="industries-showcase">
      <div className="industries-showcase__inner">
        <header className="industries-showcase__header">
          <div className="industries-showcase__heading-copy">
            <h2>Comprehensive SEO services, <span>so no opportunity is missed.</span></h2>
            <p>Get peace of mind knowing that with Reachmest as your SEO partner, every part of your SEO is handled: strategy, technical work, content and links, or SEO consulting when your own team does the work.</p>
          </div>
          <a className="industries-showcase__pill" href="#seo-service-list">
            Explore SEO Services <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </header>

        <div className="industries-showcase__grid">
          <div className="industries-showcase__image-wrap" aria-label={`${activeService.name} service image`}>
            {seoServices.map((service, index) => (
              <img
                key={service.name}
                src={service.image}
                alt="Reachmest team collaborating"
                aria-hidden={activeIndex !== index}
                loading="eager"
                decoding="async"
                className={`industries-showcase__image${activeIndex === index ? " is-active" : ""}`}
              />
            ))}
          </div>

          <div className="industries-showcase__list-column">
            <div className="industries-showcase__list-window" ref={listWindowRef}>
              <span className="industries-showcase__focus-line" aria-hidden="true" />
              <ul className="industries-showcase__list" id="seo-service-list" ref={listRef}>
                {seoServices.map((service, index) => {
                  const distance = Math.abs(index - activeIndex);
                  const isActive = index === activeIndex;
                  return (
                    <li className="industries-showcase__item" key={service.name}>
                      <button
                        type="button"
                        aria-current={isActive ? "true" : undefined}
                        className={`industries-showcase__industry${isActive ? " is-active" : ""}`}
                        style={{ opacity: Math.max(0.26, 1 - distance * 0.24) }}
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

          <div className="industries-showcase__details" aria-live="polite">
            <div key={activeService.name} ref={descriptionRef}>
              <h3 className="industries-showcase__service-title">{activeService.name}</h3>
              <p className="industries-showcase__description">{activeService.description}</p>
              <a className="industries-showcase__pill industries-showcase__pill--more" href="#contact">
                Know More <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
