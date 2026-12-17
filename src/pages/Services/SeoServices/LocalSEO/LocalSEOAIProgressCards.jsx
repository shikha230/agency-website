import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const AUTOPLAY_MS = 3600;

const steps = [
  {
    title: "Local SEO Audit",
    description: "Audit your current website, Google Business Profile, local rankings, citations and competitors in order to spot opportunities for optimisation.",
    tag: "BUSINESS PROFILE",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Business team planning a local growth strategy",
    footer: "Website · Rankings · Competitors",
  },
  {
    title: "Local Keyword Research",
    description: "Find out location-specific keywords that will align with your services and customer search intent.",
    tag: "LOCAL SEARCH TERMS",
    image: "https://images.unsplash.com/photo-1460925895917-afdab8277781?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Search performance analytics on a laptop",
    footer: "Location Terms · Services · Search Intent",
  },
  {
    title: "Google Business Profile Optimization",
    description: "Optimize your business profile with relevant information, category, services, pictures and business description.",
    tag: "CONSISTENT LISTINGS",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Local storefront representing a Google Business Profile",
    footer: "Categories · Services · Business Details",
  },
  {
    title: "Website and On-Page Optimization",
    description: "Optimize your website content, title tags, meta description, headings and location pages.",
    tag: "CUSTOMER REPUTATION",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Website page being optimized on a desktop",
    footer: "Content · Metadata · Location Pages",
  },
  {
    title: "Local Citation Management",
    description: "Create and maintain consistent citations of your business on relevant directories and local sites.",
    tag: "LOCATION CONTENT",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Workspace for managing local business citations",
    footer: "Directories · Local Sites · Consistent Citations",
  },
  {
    title: "Local Link Building",
    description: "Generate high-quality backlinks to enhance your website and local authority.",
    tag: "LOCAL CONNECTIONS",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Local professionals building business connections",
    footer: "Backlinks · Local Authority · Reach",
  },
  {
    title: "Review and Reputation Management",
    description: "Enhance your online reputation through customer feedback and review activity.",
    tag: "ON-PAGE RELEVANCE",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Customer sharing feedback about a local business",
    footer: "Customer Feedback · Reviews · Reputation",
  },
  {
    title: "Performance Monitoring and Reporting",
    description: "Monitor local keyword rankings, Google Business Profile, website traffic and enquiries.",
    tag: "MOBILE EXPERIENCE",
    image: "https://images.unsplash.com/photo-1460925895917-afdab8277781?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Local search performance analytics displayed on a laptop",
    footer: "Rankings · Website Traffic · Enquiries",
  },
];

export default function LocalSEOAIProgressCards() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const cardRefs = useRef([]);
  const autoplayPaused = paused || focused;

  function setActive(index) {
    setActiveIndex((index + steps.length) % steps.length);
  }

  function handleKeyDown(event) {
    const current = Number(event.target.dataset.stepIndex);
    if (!Number.isInteger(current)) return;
    let next;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (current + 1) % steps.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (current - 1 + steps.length) % steps.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = steps.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    requestAnimationFrame(() => cardRefs.current[next]?.focus());
  }

  const visibleSteps = [0, 1, 2].map((offset) => {
    const index = (activeIndex + offset + steps.length) % steps.length;
    return { step: steps[index], index };
  });

  return (
    <section
      className="relative isolate overflow-hidden border-y border-blue-300/15 bg-[#071426] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10 lg:py-24"
      aria-labelledby="local-seo-ai-progress-title"
      onFocusCapture={(event) => { if (event.target.matches(":focus-visible")) setFocused(true); }}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      onKeyDown={handleKeyDown}
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-0 size-[30rem] rounded-full bg-blue-600/[0.08] blur-[130px]" />
      <div className="relative mx-auto max-w-[1200px]">
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-9 max-w-3xl text-center sm:mb-11"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">O U R&nbsp; S T R A T E G Y</p>
          <h2 id="local-seo-ai-progress-title" className="text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
            How We Strengthens Local SEO in the <span className="text-blue-400">AI Era</span>
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            In Reachmest, we have adopted an efficient and evidence-based strategy to assist businesses with boosting their visibility on local search results as well as engage with potential customers within their targeted regions. Local SEO by Reachmest involves optimization of Google Business Profile, location-based keywords, website and local authority.
          </p>
        </motion.header>

        <div
          className="hidden h-[500px] md:flex"
          onPointerEnter={(event) => { if (event.pointerType !== "touch") setPaused(true); }}
          onPointerLeave={(event) => { if (event.pointerType !== "touch") setPaused(false); }}
        >
          {visibleSteps.map(({ step, index }) => {
            const isActive = index === activeIndex;
            const number = String(index + 1).padStart(2, "0");
            return (
              <motion.article
                key={step.title}
                layout
                transition={{ layout: { duration: prefersReducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] } }}
                className={`relative min-w-0 flex-none border-l border-white/20 pl-5 pr-5 text-white transition-[flex-grow,border-color] duration-[650ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none md:h-full md:basis-0 ${isActive ? "border-l-cyan-300 md:grow-[2]" : "md:grow"}`}
              >
                {isActive && !prefersReducedMotion && (
                  <div
                    aria-hidden="true"
                    onAnimationEnd={() => setActiveIndex((current) => current === index ? (current + 1) % steps.length : current)}
                    className="absolute inset-y-0 left-[-1px] z-[2] hidden w-[2px] origin-top bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.55)] md:block"
                    style={{ animation: `local-seo-ai-progress ${AUTOPLAY_MS}ms linear forwards`, animationPlayState: autoplayPaused ? "paused" : "running" }}
                  />
                )}

                <p className={`text-4xl font-semibold leading-none ${isActive ? "text-slate-300" : "text-slate-500"}`}>{number}</p>
                <h3 className={`mt-2 text-lg leading-snug transition-colors duration-500 lg:text-xl ${isActive ? "font-medium text-white" : "font-normal text-slate-300"}`}>{step.title}</h3>
                {isActive && (
                  <div className="mt-5">
                    <p className="text-sm leading-relaxed text-slate-300">{step.description}</p>
                    <img src={step.image} alt={step.imageAlt} loading="lazy" className="mt-5 aspect-[2.23/1] w-full rounded-lg border border-white/10 object-cover" />
                    <p className="mt-8 text-xs text-slate-300">{step.footer.replaceAll("\u00c2\u00b7", "\u00b7")}</p>
                  </div>
                )}

                <button
                  ref={(node) => { cardRefs.current[index] = node; }}
                  data-step-index={index}
                  type="button"
                  aria-expanded={isActive}
                  aria-label={`${isActive ? "Active step" : "Open step"} ${number}: ${step.title}`}
                  onClick={() => setActive(index)}
                  onFocus={(event) => {
                    setActive(index);
                    if (event.currentTarget.matches(":focus-visible")) setFocused(true);
                  }}
                  className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-300"
                >
                  <span className="sr-only">{step.title}: {step.description}</span>
                </button>
              </motion.article>
            );
          })}
        </div>

        <div className="space-y-3 md:hidden">
          {steps.map((step, index) => {
            return (
              <article key={step.title} className="border-l border-white/20 py-2 pl-5 text-white">
                <p className="text-4xl font-semibold leading-none text-slate-300">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-lg font-medium leading-snug">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{step.description}</p>
                <img src={step.image} alt={step.imageAlt} loading="lazy" className="mt-5 aspect-[2.23/1] w-full rounded-lg border border-white/10 object-cover" />
                <p className="mt-5 text-xs text-slate-300">{step.footer.replaceAll("\u00c2\u00b7", "\u00b7")}</p>
              </article>
            );
          })}
        </div>
      </div>
      <style>{`@keyframes local-seo-ai-progress { from { transform: scaleY(0); } to { transform: scaleY(1); } }`}</style>
    </section>
  );
}
