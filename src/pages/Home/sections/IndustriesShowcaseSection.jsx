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

const digitalMarketingServices = [
  { name: "Digital Marketing", image: image1, description: "Gain more customers online with our comprehensive digital marketing solutions including SEO, performance marketing, website development, social media marketing and content marketing. We create and employ intelligent AI-powered strategies that are tailored to our clients' needs and budgets.", cta: "Accelerate Business Growth" },
  { name: "Search Engine Optimization (SEO)", image: image4, description: "Fine tune your site for optimal performance and better rankings with the help of our expert SEO team at Reachmest. Get started today to gain more customers organically.", cta: "Boost Your Visibility" },
  { name: "AI Marketing", image: image2, description: "Take your marketing to the next level with smart solutions for research, content and automation as well as gain valuable insights for your campaigns. We provide intelligent strategies that help you stay ahead of the competition.", cta: "Unlock Your AI Advantage" },
  { name: "AI Search Optimization", image: image4, description: "Optimize your content to enhance your brand's visibility on AI-powered search platforms. Provide the right information and utilize structured data to improve your search presence.", cta: "Boost Your AI Visibility" },
  { name: "Performance Marketing", image: image3, description: "Gain a competitive edge in the marketplace with winning ads and campaigns powered by AI.", cta: "Maximize Your ROI" },
  { name: "Content Marketing", image: image5, description: "Blog away the competition with our comprehensive and intelligent AI-powered content marketing solutions.", cta: "Make Your Content Count" },
  { name: "Social Media Marketing", image: image1, description: "Increase your brand presence across all major social media channels by crafting compelling content with us. We help raise brand awareness and develop quality leads.", cta: "Amplify Your Brand" },
  { name: "Conversion Rate Optimization (CRO)", image: image3, description: "Increase the number of customers from your website by using our conversion rate optimization. We improve your site's user experience and increase the number of leads and sales.", cta: "Increase Your Conversions" },
  { name: "Marketing Automation", image: image2, description: "By using our strategic and result-driven AI marketing automation tool, we help you to automate all the work of digital marketing including SEO, and content writing.", cta: "Automate Your Workflow" },
  { name: "White Label Digital Marketing", image: image5, description: "Build your client base by using our digital marketing services, which include SEO and content, social media and advertisement services, all under your brand.", cta: "Scale Your Agency" },
];

const developmentServices = [
  { name: "Web Development", image: image1, description: "Build your high-performing website using cutting-edge technology and modern design to deliver a seamless, and engaging user experience.", cta: "Elevate Your Website" },
  { name: "Application Development", image: image2, description: "Build intelligent apps with us to improve your business' workflows and processes. Leverage the latest technology to deliver a seamless, intuitive, and an engaging user experience.", cta: "Bring Your App to Life" },
  { name: "Software Development", image: image3, description: "We develop scalable and reliable software solutions that fit your business needs. Using state-of-the-art technology, we can help you streamline operations and achieve increased productivity.", cta: "Develop Your Software" },
  { name: "IoT Application Development", image: image4, description: "Link devices, systems and applications using intelligent IoT solutions. Monitor everything in real time and increase efficiency using connected solutions.", cta: "Link Your Business" },
  { name: "DevOps", image: image5, description: "Faster and more efficient software development and deployment with streamlined DevOps practices. Increased collaboration and automation in order to build reliable systems.", cta: "Accelerate Your Development" },
  { name: "AI Development", image: image2, description: "Revolutionize business operations with intelligent AI solutions. Benefit from machine learning, automation and advanced AI technologies to make smarter decisions.", cta: "Learn More About AI Solutions" },
  { name: "White-Label Software Development", image: image3, description: "Increase your services by providing your clients with custom software solutions under your brand. Expand your portfolio, reach more customers and develop your business without handling the whole development process.", cta: "Develop Your Software Business" },
];

const categories = {
  marketing: { label: "Digital Marketing", services: digitalMarketingServices },
  development: { label: "Development", services: developmentServices },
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
          return focusLine - itemStep() * (index + 0.5);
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
            <h2 className="text-3xl font-medium leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[42px] xl:max-w-none xl:whitespace-nowrap">
              Comprehensive Digital Marketing &amp; Software Development <span>Services</span>
            </h2>
            <p>Let us help power your business growth with the aid of our AI-driven marketing and software development solutions.</p>
          </div>
          <a className="industries-showcase__pill" href="#seo-service-list">
            Explore Services <ArrowUpRight size={16} aria-hidden="true" />
          </a>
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
          <div className="industries-showcase__image-wrap" aria-label={`${activeService.name} service image`}>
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
              <a className="industries-showcase__pill industries-showcase__pill--more" href="#contact">
                {activeService.cta} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
