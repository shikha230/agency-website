import { useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BarChart3,
  Building2,
  FileText,
  Link2,
  MapPin,
  MapPinned,
  Search,
  ShieldCheck,
  Smartphone,
  Star,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const strategies = [
  {
    title: "Google Business Profile Optimization",
    description:
      "We complete and refine your Google Business Profile with accurate categories, services, service areas, hours, photos and business details. Regular updates help customers find useful information and strengthen your presence in local results and Google Maps.",
    icon: MapPinned,
    visualLabel: "Business profile",
  },
  {
    title: "Local Keyword Research",
    description:
      "We research the service, city and neighborhood phrases your customers use, then group them by search intent. This gives each page and profile a clear local focus and helps prioritize opportunities that can attract qualified nearby searches.",
    icon: Search,
    visualLabel: "Local search terms",
  },
  {
    title: "Local Citation Building",
    description:
      "We identify relevant directories and local platforms, then build or correct listings so your business name, address, phone number and website stay consistent. Accurate citations make it easier for customers and search platforms to verify your business.",
    icon: Building2,
    visualLabel: "Consistent listings",
  },
  {
    title: "Review and Reputation Management",
    description:
      "We help you create a steady, customer-friendly process for requesting reviews, monitoring feedback and responding thoughtfully. A clear review presence builds trust and gives prospective customers useful insight when comparing local businesses.",
    icon: Star,
    visualLabel: "Customer reputation",
  },
  {
    title: "Location-Based Content Optimization",
    description:
      "We develop useful content around your services and the places you serve, including location pages where they provide distinct value. Each page is written for local customers with specific needs instead of repeating the same text across locations.",
    icon: FileText,
    visualLabel: "Location content",
  },
  {
    title: "Local Link Building",
    description:
      "We look for credible ways to earn links and mentions from relevant local organizations, publishers, partners and community resources. These connections support local authority while helping more people discover your business.",
    icon: Link2,
    visualLabel: "Local connections",
  },
  {
    title: "On-Page Local SEO",
    description:
      "We align page titles, headings, copy, internal links and contact details with your services and service areas. Clear page structure helps search engines understand local relevance and helps visitors find the information they need.",
    icon: MapPin,
    visualLabel: "On-page relevance",
  },
  {
    title: "Mobile and Technical SEO",
    description:
      "We review mobile usability, page speed, crawlability, indexation and technical errors that can get in the way of local discovery. A reliable mobile experience makes it easier for nearby customers to explore your site and contact you.",
    icon: Smartphone,
    visualLabel: "Mobile experience",
  },
  {
    title: "Local Schema Markup",
    description:
      "We add and validate relevant structured data for your business, services and locations. Accurate schema can clarify key business details for search engines and complement the information already visible on your pages.",
    icon: ShieldCheck,
    visualLabel: "Structured details",
  },
  {
    title: "Local SEO Performance Tracking",
    description:
      "We monitor local rankings, map visibility, profile interactions and website activity across your target areas. Regular reporting shows what is improving and where to focus the next round of local SEO work.",
    icon: BarChart3,
    visualLabel: "Visibility tracking",
  },
];

function StrategyStoryVisual({ strategy, activeIndex, reducedMotion }) {
  const Icon = strategy.icon;
  const progress = ((activeIndex + 1) / strategies.length) * 100;

  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden rounded-[26px] border border-blue-200/15 bg-gradient-to-br from-[#0d1930] via-[#07101f] to-[#05070d] p-5 shadow-[0_30px_90px_rgba(0,0,0,0.42)] sm:p-7"
      role="img"
      aria-label={`Local SEO strategy: ${strategy.title}`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(148,163,184,.055)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,.055)_1px,transparent_1px)] bg-[size:38px_38px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-cyan-400/[0.09] blur-[90px]" />
      <div className="relative flex h-full flex-col">
        <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-cyan-200/80">LOCAL SEO STRATEGY</p>
            <p className="mt-1.5 text-xs text-slate-400">Reach customers nearby</p>
          </div>
          <span className="rounded-full border border-cyan-200/15 bg-cyan-200/[0.06] px-2.5 py-1 text-[10px] font-medium text-cyan-100">
            {String(activeIndex + 1).padStart(2, "0")} / {strategies.length}
          </span>
        </div>
        <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden py-5 text-center">
          <div aria-hidden="true" className="absolute inset-4 rounded-full border border-cyan-300/10" />
          <div aria-hidden="true" className="absolute inset-10 rounded-full border border-cyan-300/[0.08]" />
          <div aria-hidden="true" className="absolute inset-[4.5rem] rounded-full border border-cyan-300/[0.07]" />
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={strategy.title}
              initial={reducedMotion ? false : { opacity: 0, x: 24, clipPath: "inset(0 0 0 100%)" }}
              animate={{ opacity: 1, x: 0, clipPath: "inset(0 0 0 0%)" }}
              exit={reducedMotion ? undefined : { opacity: 0, x: -24, clipPath: "inset(0 100% 0 0)" }}
              transition={{ duration: reducedMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <span className="grid size-20 place-items-center rounded-[24px] border border-cyan-200/20 bg-cyan-300/[0.08] text-cyan-100 shadow-[0_0_55px_rgba(34,211,238,0.12)] sm:size-24">
                <Icon aria-hidden="true" className="size-9 sm:size-10" strokeWidth={1.5} />
              </span>
              <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-300">{strategy.visualLabel}</p>
              <h3 className="mt-2 max-w-sm text-lg font-medium leading-snug tracking-tight text-white sm:text-xl">{strategy.title}</h3>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="border-t border-white/10 pt-4">
          <div className="mb-2 flex items-center justify-between text-[10px] text-slate-400">
            <span>LOCAL VISIBILITY</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-white/[0.08]" role="progressbar" aria-label="Local SEO story progress" aria-valuemin={1} aria-valuemax={strategies.length} aria-valuenow={activeIndex + 1}>
            <motion.div
              animate={{ width: `${progress}%` }}
              transition={{ duration: reducedMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-blue-400 to-cyan-300"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LocalSEOStrategyStory() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const prefersReducedMotion = useReducedMotion();
  const activeStrategy = strategies[activeIndex];

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return undefined;

    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add("(min-width: 1024px)", () => {
        const activateFromScroll = (index) => {
          if (activeIndexRef.current === index) return;
          activeIndexRef.current = index;
          setActiveIndex(index);
        };

        const trigger = ScrollTrigger.create({
          trigger: stage,
          start: "top top",
          end: () => `+=${window.innerHeight * strategies.length * 0.68}`,
          pin: stage,
          pinSpacing: true,
          pinReparent: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => activateFromScroll(Math.round(self.progress * (strategies.length - 1))),
          onEnter: () => activateFromScroll(0),
          onLeave: () => activateFromScroll(strategies.length - 1),
          onEnterBack: () => activateFromScroll(strategies.length - 1),
          onLeaveBack: () => activateFromScroll(0),
        });

        return () => trigger.kill();
      });
      return () => media.revert();
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-x-clip border-y border-white/[0.08] bg-[#03060d] text-white"
      aria-labelledby="local-seo-strategy-title"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 size-[30rem] rounded-full bg-blue-600/[0.08] blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-10 max-w-3xl text-center sm:mb-12"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">OUR STRATEGY</p>
          <h2 id="local-seo-strategy-title" className="text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Our <span className="text-blue-400">Local SEO Strategies</span> to Improve Rankings
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Local search is constantly evolving, making it important for businesses to adapt their optimisation strategies to changing search behaviour and Google updates. At Reachmest, we follow a data-driven local SEO approach that focuses on improving local search visibility, strengthening Google Maps presence and connecting businesses with relevant nearby customers.
          </p>
        </motion.header>

        <div
          ref={stageRef}
          className="hidden h-[min(76svh,48rem)] min-h-[34rem] items-center gap-10 lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14"
        >
          <div className="mx-auto w-full max-w-[30rem]">
            <StrategyStoryVisual strategy={activeStrategy} activeIndex={activeIndex} reducedMotion={prefersReducedMotion} />
          </div>
          <div className="relative flex h-full min-w-0 items-center">
            <AnimatePresence mode="sync" initial={false}>
              <motion.div
                key={activeStrategy.title}
                initial={prefersReducedMotion ? false : { opacity: 0, x: 28, clipPath: "inset(0 0 0 100%)" }}
                animate={{ opacity: 1, x: 0, clipPath: "inset(0 0 0 0%)" }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, x: -28, clipPath: "inset(0 100% 0 0)" }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.48, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 mx-auto max-w-2xl"
                aria-live="polite"
              >
                <p className="mb-4 font-mono text-xs tracking-[0.2em] text-cyan-300">{String(activeIndex + 1).padStart(2, "0")} <span className="text-slate-500">/ {String(strategies.length).padStart(2, "0")}</span></p>
                <h3 className="text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl">{activeStrategy.title}</h3>
                <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">{activeStrategy.description}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mx-auto max-w-2xl lg:hidden">
          <div className="mx-auto mb-8 w-full max-w-[30rem]">
            <StrategyStoryVisual strategy={strategies[0]} activeIndex={0} reducedMotion={prefersReducedMotion} />
          </div>
          <div className="divide-y divide-white/10">
            {strategies.map((strategy, index) => (
              <article key={strategy.title} className="py-6 first:pt-0">
                <p className="mb-3 font-mono text-xs tracking-[0.2em] text-cyan-300">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="text-lg font-semibold leading-snug text-white">{strategy.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{strategy.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}