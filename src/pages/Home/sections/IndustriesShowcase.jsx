import { useCallback, useLayoutEffect, useRef, useState } from "react";
import CtaArrow from "../../../components/CtaArrow";
import UnderlineText from "../../../components/UnderlineText";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import image1 from "../../../assets/image (1).jpg";
import image2 from "../../../assets/image (2).jpg";
import image3 from "../../../assets/image (3).jpg";
import image4 from "../../../assets/image (4).jpg";
import image5 from "../../../assets/image (5).jpg";
import "./IndustriesShowcase.css";

gsap.registerPlugin(ScrollTrigger);

const images = [image1, image2, image3, image4, image5];

const rawMarketingServices = [
  { name: "Hire Digital Marketing Experts", description: "Improve your digital presence and visibility across major search engines in your target city and country by conducting our strategic digital marketing solutions.", cta: "Hire Digital Marketing Experts" },
  { name: "Hire SEO Experts", description: "Have your website optimized for search by experts who understand technical SEO, keyword research, on-page and off-page optimization, link building and content strategy.", cta: "Hire SEO Specialists" },
  { name: "Hire Performance Marketing Experts", description: "Collaborate with advertising specialists for the planning, management and optimization of paid campaigns focused on relevant traffic, quality leads and conversions.", cta: "Hire Performance Experts" },
  { name: "Hire Social Media Marketing Experts", description: "Have your social media presence managed by professionals for creating content and engagement that foster relationships with your audience.", cta: "Hire Social Media Experts" },
  { name: "Hire Content Marketing Experts", description: "Work with a content strategist and copywriter for creating marketing collaterals and website content that support your brand.", cta: "Hire Content Experts" },
  { name: "Hire AI Marketing Automation Experts", description: "Explore the advanced automated solutions and simplify your processes to increase your business efficiency and operations.", cta: "Hire AI Automation Experts" },
  { name: "Hire AI Search Optimization Experts", description: "Gain a competitive edge by using our AI SEO experts to enhance your content and increase your qualified traffic.", cta: "Hire AI SEO Experts" },
  { name: "Hire CRO Experts", description: "Our CRO specialists provide end-to-end solutions to improve your webpages, enhance user experience and remove obstacles to conversions.", cta: "Hire CRO Specialists" },
  { name: "Hire Marketing Automation Experts", description: "Gain a competitive edge by automating all of your marketing automation with the help of our marketing automation experts.", cta: "Hire Marketing Automation Experts" },
];

const rawHiringServices = [
  { name: "Hire Web Developers", description: "Have your website designed and developed by professionals for an optimal user experience and to meet your business goals.", cta: "Hire Web Developers" },
  { name: "Hire Application Developers", description: "Our experienced application developers build powerful, dynamic applications specific to your business needs.", cta: "Hire App Developers" },
  { name: "Hire Software Developers", description: "Our software development professionals create customized solutions, enhance and enrich your digital ecosystem.", cta: "Hire Software Developers" },
  { name: "Hire IoT Developers", description: "Build connected IoT applications that enable real-time monitoring, smart automation and efficient business operations.", cta: "Hire IoT Developers" },
  { name: "Hire DevOps Experts", description: "Streamline software development with CI/CD, cloud integration and automation to improve delivery speed and system reliability.", cta: "Hire DevOps Experts" },
  { name: "Hire AI Developers", description: "Develop intelligent AI solutions using machine learning and automation to streamline workflows and improve business efficiency.", cta: "Hire AI Developers" },
];

const categories = {
  marketing: {
    label: "Marketing Experts",
    services: rawMarketingServices.map((service, index) => ({ ...service, image: images[index % images.length] })),
  },
  hiring: {
    label: "Developers",
    services: rawHiringServices.map((service, index) => ({
      ...service,
      image: images[(rawMarketingServices.length + index) % images.length],
    })),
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
    const safeIndex = Math.max(0, Math.min(categories[category].services.length - 1, nextIndex));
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
        const itemStep = () => (window.innerWidth < 768 ? 54 : 68);
        const listOffset = (index) => {
          const focusLine = listWindow.clientHeight * 0.34;
          return focusLine + itemStep() / 2 + 4 - itemStep() * (index + 0.5);
        };
        const serviceCount = categories[category].services.length;
        const tween = gsap.fromTo(list, { y: () => listOffset(0) }, {
          y: () => listOffset(serviceCount - 1),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${window.innerHeight * serviceCount * 0.68}`,
            pin: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const nextIndex = Math.round(self.progress * (serviceCount - 1));
              if (nextIndex !== activeIndexRef.current) activate(nextIndex);
            },
          },
        });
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
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const tween = gsap.fromTo(node, { autoAlpha: 0, y: 10 }, {
      autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out", clearProps: "all",
    });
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
      top: trigger.start + (trigger.end - trigger.start) * progress,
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
    <section ref={sectionRef} id="hire-experts" className="industries-showcase">
      <div className="industries-showcase__inner">
        <header className="industries-showcase__header">
          <div className="industries-showcase__heading-copy">
            <span className="mb-3 inline-block text-[.75rem] font-normal uppercase tracking-[.24em] text-[#92979f]">
              Hire Experts
            </span>
            <h2 className="text-3xl font-medium leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Hire Dedicated Marketing Experts &amp; Developers –<br />
              <UnderlineText className="bg-gradient-to-r from-[#4da4f4] to-[#28c4dc] bg-clip-text text-transparent">
                Build Your Digital Team with Reachmest
              </UnderlineText>
            </h2>
            <p>Get dedicated marketing professionals, creative specialists and software developers to support your business goals. Choose the expertise you need, scale your team flexibly and bring your digital projects to life with us.</p>
          </div>
        </header>

        <div className="industries-showcase__tabs" role="tablist" aria-label="Expert categories">
          {Object.entries(categories).map(([key, value]) => (
            <button
              key={key}
              id={`hire-tab-${key}`}
              type="button"
              role="tab"
              aria-selected={category === key}
              aria-controls="hire-expert-panel"
              className={`industries-showcase__tab${category === key ? " is-active" : ""}`}
              onClick={() => selectCategory(key)}
            >
              {value.label}
            </button>
          ))}
        </div>

        <div className="industries-showcase__grid" id="hire-expert-panel" role="tabpanel" aria-labelledby={`hire-tab-${category}`}>
          <div className="industries-showcase__image-wrap blue-backlight transition-[filter] duration-300 motion-reduce:transition-none" aria-label={`${activeService.name} image`}>
            {services.map((service, index) => (
              <img key={service.name} src={service.image} alt="Reachmest team collaborating" aria-hidden={activeIndex !== index} loading="eager" decoding="async" className={`industries-showcase__image${activeIndex === index ? " is-active" : ""}`} />
            ))}
          </div>

          <div className="industries-showcase__list-column">
            <div className="industries-showcase__list-window" ref={listWindowRef}>
              <span className="industries-showcase__focus-line" aria-hidden="true" />
              <ul className="industries-showcase__list" id="hire-expert-list" ref={listRef}>
                {services.map((service, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <li className="industries-showcase__item" key={service.name}>
                      <button
                        type="button"
                        aria-current={isActive ? "true" : undefined}
                        className={`industries-showcase__industry${isActive ? " is-active" : ""}`}
                        style={{ opacity: Math.max(0.26, 1 - Math.abs(index - activeIndex) * 0.24) }}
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
            <div key={`${category}-${activeService.name}`} ref={descriptionRef}>
              <h3 className="industries-showcase__service-title">{activeService.name}</h3>
              <p className="industries-showcase__description">{activeService.description}</p>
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
