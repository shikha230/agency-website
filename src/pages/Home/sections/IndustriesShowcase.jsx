import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import image1 from "../../../assets/image (1).jpg";
import image2 from "../../../assets/image (2).jpg";
import image3 from "../../../assets/image (3).jpg";
import image4 from "../../../assets/image (4).jpg";
import image5 from "../../../assets/image (5).jpg";

gsap.registerPlugin(ScrollTrigger);

const images = [image1, image2, image3, image4, image5];

const rawServices = [
  // Marketing experts
  { name: "Hire Digital Marketing Experts", description: "Improve your digital presence and visibility across major search engines in your target city and country by conducting our strategic digital marketing solutions.", cta: "Hire Digital Marketing Experts" },
  { name: "Hire SEO Experts", description: "Have your website optimized for search by experts who understand technical SEO, keyword research, on-page and off-page optimization, link building and content strategy.", cta: "Hire SEO Specialists" },
  { name: "Hire Performance Marketing Experts", description: "Collaborate with advertising specialists for the planning, management and optimization of paid campaigns focused on relevant traffic, quality leads and conversions.", cta: "Hire Performance Experts" },
  { name: "Hire Social Media Marketing Experts", description: "Have your social media presence managed by professionals for creating content and engagement that foster relationships with your audience.", cta: "Hire Social Media Experts" },
  { name: "Hire Content Marketing Experts", description: "Work with a content strategist and copywriter for creating marketing collaterals and website content that support your brand.", cta: "Hire Content Experts" },
  { name: "Hire AI Marketing Automation Experts", description: "Explore the advanced automated solutions and simplify your processes to increase your business efficiency and operations.", cta: "Hire AI Automation Experts" },
  { name: "Hire AI Search Optimization Experts", description: "Gain a competitive edge by using our AI SEO experts to enhance your content and increase your qualified traffic.", cta: "Hire AI SEO Experts" },
  { name: "Hire CRO Experts", description: "Our CRO specialists provide end-to-end solutions to improve your webpages, enhance user experience and remove obstacles to conversions.", cta: "Hire CRO Specialists" },
  { name: "Hire Marketing Automation Experts", description: "Gain a competitive edge by automating all of your marketing automation with the help of our marketing automation experts.", cta: "Hire Marketing Automation Experts" },
  // Developers
  { name: "Hire Web Developers", description: "Have your website designed and developed by professionals for an optimal user experience and to meet your business goals.", cta: "Hire Web Developers" },
  { name: "Hire Application Developers", description: "Our experienced application developers build powerful, dynamic applications specific to your business needs.", cta: "Hire App Developers" },
  { name: "Hire Software Developers", description: "Our software development professionals create customized solutions, enhance and enrich your digital ecosystem.", cta: "Hire Software Developers" },
  { name: "Hire IoT Developers", description: "Build connected IoT applications that enable real-time monitoring, smart automation and efficient business operations.", cta: "Hire IoT Developers" },
  { name: "Hire DevOps Experts", description: "Streamline software development with CI/CD, cloud integration and automation to improve delivery speed and system reliability.", cta: "Hire DevOps Experts" },
  { name: "Hire AI Developers", description: "Develop intelligent AI solutions using machine learning and automation to streamline workflows and improve business efficiency.", cta: "Hire AI Developers" },
];

const services = rawServices.map((service, index) => ({
  ...service,
  image: images[index % images.length],
}));

const SERVICE_COUNT = services.length;

const pillClass =
  "inline-flex flex-none items-center justify-center gap-[0.55rem] min-h-11 rounded-full border border-white/45 px-[1.15rem] py-[0.6rem] text-[0.82rem] font-medium text-white no-underline transition-colors duration-200 hover:border-blue-400 hover:bg-blue-400/10 motion-reduce:transition-none";

export default function IndustriesShowcaseSection() {
  const sectionRef = useRef(null);
  const listWindowRef = useRef(null);
  const listRef = useRef(null);
  const scrollTriggerRef = useRef(null);
  const activeIndexRef = useRef(0);
  const descriptionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex];

  const activate = useCallback((nextIndex) => {
    const safeIndex = Math.max(0, Math.min(SERVICE_COUNT - 1, nextIndex));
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
          const focusLine = listWindow.clientHeight * 0.34;
          return focusLine - itemStep() * (index + 0.5);
        };
        const tween = gsap.fromTo(
          list,
          { y: () => listOffset(0) },
          {
            y: () => listOffset(SERVICE_COUNT - 1),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${window.innerHeight * SERVICE_COUNT * 0.45}`,
              pin: true,
              scrub: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const nextIndex = Math.round(self.progress * (SERVICE_COUNT - 1));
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
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const tween = gsap.fromTo(
      node,
      { autoAlpha: 0, y: 10 },
      { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out", clearProps: "all" }
    );
    return () => tween.kill();
  }, [activeIndex]);

  const handleServiceClick = (index) => {
    const trigger = scrollTriggerRef.current;
    if (!trigger) {
      activate(index);
      return;
    }
    const progress = index / (SERVICE_COUNT - 1);
    window.scrollTo({
      top: trigger.start + (trigger.end - trigger.start) * progress,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="hire-experts"
      className="relative z-10 flex min-h-[100svh] items-center overflow-hidden bg-[#02040a] px-[clamp(1.25rem,5vw,5rem)] py-[clamp(2.5rem,6vh,5rem)] text-white max-md:px-[1.15rem] max-md:py-8"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Header */}
        <header className="mb-[clamp(2rem,6vh,4.5rem)] flex items-center justify-between gap-8 max-md:mb-6 max-md:flex-col max-md:items-start max-md:gap-4">
          <div className="max-w-[58rem] flex-auto">
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Hire Experts
            </span>
            <h2 className="m-0 text-3xl font-medium leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Hire Dedicated Marketing Experts &amp; Developers –{" "}
              <span className="bg-gradient-to-r from-[#4da4f4] to-[#28c4dc] bg-clip-text text-transparent">
                Build Your Digital Team with Reachmest
              </span>
            </h2>
            <p className="mt-3 max-w-[45rem] text-[0.9rem] leading-[1.65] text-[#aeb9c6] max-md:text-[0.82rem]">
              Get dedicated marketing professionals, creative specialists and software developers to support your
              business goals. Choose the expertise you need, scale your team flexibly and bring your digital projects
              to life with us.
            </p>
          </div>
          <a className={pillClass} href="#contact">
            Hire Marketing Experts <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </header>

        {/* Grid */}
        <div className="grid grid-cols-1 items-center gap-5 md:max-[900px]:grid-cols-[minmax(10rem,0.8fr)_minmax(12rem,1.2fr)] md:max-[900px]:gap-x-8 md:max-[900px]:gap-y-6 min-[901px]:grid-cols-[minmax(12rem,0.9fr)_minmax(13rem,1fr)_minmax(17rem,1.25fr)] min-[901px]:gap-[clamp(1.5rem,4vw,4rem)]">
          {/* Image */}
          <div
            className="relative h-[clamp(16rem,38vh,24rem)] w-full max-w-[22rem] overflow-hidden rounded-2xl border border-white/10 bg-[#0b1e2b] max-md:aspect-[2.2] max-md:h-auto max-md:max-w-none md:max-[900px]:col-start-1 md:max-[900px]:row-start-1 md:max-[900px]:h-[clamp(14rem,32vh,20rem)]"
            aria-label={`${activeService.name} image`}
          >
            {services.map((service, index) => (
              <img
                key={service.name}
                src={service.image}
                alt="Reachmest team collaborating"
                aria-hidden={activeIndex !== index}
                loading="eager"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover transition-[opacity,filter] duration-[400ms] ease-in-out motion-reduce:duration-[10ms] ${
                  activeIndex === index ? "opacity-100 brightness-100" : "opacity-0 brightness-[0.55]"
                }`}
              />
            ))}
          </div>

          {/* Scrolling list */}
          <div className="md:max-[900px]:col-start-2 md:max-[900px]:row-span-2 md:max-[900px]:row-start-1">
            <div
              ref={listWindowRef}
              className="relative h-[min(58vh,30rem)] min-h-80 overflow-hidden max-md:h-[min(30vh,15rem)] max-md:min-h-48 motion-reduce:h-auto motion-reduce:min-h-0 motion-reduce:overflow-visible"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-[34%] z-0 h-px bg-gradient-to-r from-blue-400/70 to-blue-400/0 opacity-[0.45] motion-reduce:hidden"
              />
              <ul
                id="hire-expert-list"
                ref={listRef}
                className="absolute inset-x-0 top-0 m-0 list-none p-0 will-change-transform motion-reduce:static motion-reduce:!transform-none"
              >
                {services.map((service, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <li
                      key={service.name}
                      className="flex h-[68px] items-center max-md:h-[54px] motion-reduce:h-auto motion-reduce:min-h-11"
                    >
                      <button
                        type="button"
                        aria-current={isActive ? "true" : undefined}
                        style={{ opacity: Math.max(0.26, 1 - Math.abs(index - activeIndex) * 0.24) }}
                        onClick={() => handleServiceClick(index)}
                        className={`block max-w-full origin-left cursor-pointer border-0 bg-transparent py-[0.35rem] text-left text-[clamp(1rem,1.35vw,1.3rem)] leading-tight transition-all duration-300 max-md:text-[clamp(0.95rem,4.5vw,1.15rem)] motion-reduce:transition-none ${
                          isActive
                            ? "scale-110 font-bold text-white"
                            : "scale-100 font-normal text-[#737b87] hover:text-slate-300"
                        }`}
                      >
                        {service.name}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Details */}
          <div
            aria-live="polite"
            className="flex min-h-[clamp(16rem,38vh,24rem)] max-w-[34rem] items-center max-md:min-h-0 md:max-[900px]:col-start-1 md:max-[900px]:row-start-2 md:max-[900px]:min-h-[clamp(14rem,32vh,20rem)]"
          >
            <div key={activeService.name} ref={descriptionRef}>
              <h3 className="mb-[0.9rem] mt-0 text-[clamp(1.3rem,1.8vw,1.65rem)] font-semibold leading-tight text-white">
                {activeService.name}
              </h3>
              <p className="mb-6 mt-0 text-[0.9rem] leading-[1.8] text-[#d4dae2] max-md:mb-4 max-md:text-[0.82rem] max-md:leading-[1.6]">
                {activeService.description}
              </p>
              <a className={`${pillClass} !min-h-[2.55rem] !px-4 !py-2`} href="#contact">
                {activeService.cta} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}