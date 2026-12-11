import { useCallback, useLayoutEffect, useRef, useState } from "react";
import CtaArrow from "../../../components/CtaArrow";
import UnderlineText from "../../../components/UnderlineText";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { serviceCategories as categories } from "../../../data/services";
import "./IndustriesShowcase.css";

gsap.registerPlugin(ScrollTrigger);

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
    <section ref={sectionRef} id="seo-services" className="industries-showcase">
      <div className="industries-showcase__inner">
        <header className="industries-showcase__header">
          <div className="industries-showcase__heading-copy xl:max-w-none">
            <h2 className="text-3xl font-medium leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[42px] xl:max-w-none">
              Comprehensive Digital Marketing &amp;<br />
              Software Development <UnderlineText>Services</UnderlineText>
            </h2>
            <p>Let us help power your business growth with the aid of our AI-driven marketing and software development solutions.</p>
          </div>
        </header>

        <div className="industries-showcase__tabs" role="tablist" aria-label="Service categories">
          {Object.entries(categories).map(([key, value]) => (
            <button
              key={key}
              id={`services-tab-${key}`}
              type="button"
              role="tab"
              aria-selected={category === key}
              aria-controls="services-panel"
              className={`industries-showcase__tab${category === key ? " is-active" : ""}`}
              onClick={() => selectCategory(key)}
            >
              {value.label}
            </button>
          ))}
        </div>

        <div className="industries-showcase__grid" id="services-panel" role="tabpanel" aria-labelledby={`services-tab-${category}`}>
          <div className="industries-showcase__image-wrap blue-backlight transition-[filter] duration-300 motion-reduce:transition-none" aria-label={`${activeService.name} service image`}>
            {services.map((service, index) => (
              <img key={service.name} src={service.image} alt="Reachmest team collaborating" aria-hidden={activeIndex !== index} loading="eager" decoding="async" className={`industries-showcase__image${activeIndex === index ? " is-active" : ""}`} />
            ))}
          </div>

          <div className="industries-showcase__list-column">
            <div className="industries-showcase__list-window" ref={listWindowRef}>
              <span className="industries-showcase__focus-line" aria-hidden="true" />
              <ul className="industries-showcase__list" id="seo-service-list" ref={listRef}>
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
