import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Award,
  Building2,
  MapPin,
  MapPinned,
  MessageCircle,
  Search,
  Star,
  TrendingUp,
} from "lucide-react";
import step1Discover from "../../../../assets/how-we-work/step-1-discover.jpg";
import step2Research from "../../../../assets/how-we-work/step-2-research.jpg";
import step3Plan from "../../../../assets/how-we-work/step-3-plan.jpg";
import step4Execute from "../../../../assets/how-we-work/step-4-execute.jpg";
import step5Monitor from "../../../../assets/how-we-work/step-5-monitor.jpg";
import step6Grow from "../../../../assets/how-we-work/step-6-grow.jpg";
import image3 from "../../../../assets/image (3).jpg";
import image5 from "../../../../assets/image (5).jpg";

const AUTOPLAY_MS = 6500;
const SCROLL_IDLE_MS = 1400;

const items = [
  {
    title: "Attract High-Intent Local Customers",
    description: "Reach people searching for your product or service in your target locations. Local SEO allows your business to connect with relevant audiences who are more likely to call, visit or submit an enquiry.",
    icon: Search,
    image: step1Discover,
    alt: "A team researching local customer needs",
  },
  {
    title: "Increase Google Maps Visibility",
    description: "Boost your appearance in local Google maps searches by using Google Business Profile optimization and other location-specific strategies.",
    icon: MapPinned,
    image: image3,
    alt: "Local business visibility and map search planning",
  },
  {
    title: "Generate More Qualified Enquiries",
    description: "Reach people who are already searching for your services. Increased local visibility will help them discover what you offer and make contact.",
    icon: MessageCircle,
    image: step2Research,
    alt: "Reviewing local search leads and performance data",
  },
  {
    title: "Expand Your Reach Across Multiple Locations",
    description: "Increase your visibility in various cities, neighborhoods or regions by creating location-specific landing pages and optimizing your business profile and local information.",
    icon: MapPin,
    image: step3Plan,
    alt: "Planning local SEO coverage across service areas",
  },
  {
    title: "Gain a Competitive Advantage Locally",
    description: "Obtain an advantageous positioning in the local search result pages through relevant keyword targeting, website relevancy, and analysis of the competition.",
    icon: Award,
    image: step4Execute,
    alt: "Local search strategy planning and optimization",
  },
  {
    title: "Build Stronger Local Brand Awareness",
    description: "Raise brand awareness in Google Search, Google Maps, and any related online directories through consistency in business information, valuable content, and customer reviews.",
    icon: TrendingUp,
    image: image5,
    alt: "Building visibility for a local business brand",
  },
  {
    title: "Drive More In-Store Visits",
    description: "Provide your nearby consumers with easy-to-find information on the address, working hours, contact options, and services provided by your local company.",
    icon: Building2,
    image: step6Grow,
    alt: "Local customers discovering a nearby business",
  },
  {
    title: "Build Customer Trust and Online Reputation",
    description: "Establish yourself in the online space and develop a reputation through business listing accuracy, authentic reviews, and consistent interaction with your visitors.",
    icon: Star,
    image: step5Monitor,
    alt: "Monitoring customer feedback and local business reputation",
  },
];

export default function LocalSEOBusinessValue() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [manualScrolling, setManualScrolling] = useState(false);
  const listRef = useRef(null);
  const itemRefs = useRef([]);
  const manualTimerRef = useRef(null);
  const programmaticTimerRef = useRef(null);
  const programmaticScrollRef = useRef(false);
  const autoScrollRef = useRef(true);
  const reducedMotion = useReducedMotion();
  const paused = hovering || focused || manualScrolling;

  useEffect(() => () => {
    window.clearTimeout(manualTimerRef.current);
    window.clearTimeout(programmaticTimerRef.current);
  }, []);

  useEffect(() => {
    if (!autoScrollRef.current || manualScrolling) {
      autoScrollRef.current = true;
      return undefined;
    }
    const list = listRef.current;
    const item = itemRefs.current[activeIndex];
    if (!list || !item) return undefined;

    programmaticScrollRef.current = true;
    const targetTop = item.offsetTop - (list.clientHeight - item.clientHeight) / 2;
    list.scrollTo({ top: Math.max(0, targetTop), behavior: reducedMotion ? "auto" : "smooth" });
    programmaticTimerRef.current = window.setTimeout(() => {
      programmaticScrollRef.current = false;
    }, reducedMotion ? 0 : 750);
    return () => window.clearTimeout(programmaticTimerRef.current);
  }, [activeIndex, manualScrolling, reducedMotion]);

  function activate(index, shouldScroll = false) {
    autoScrollRef.current = shouldScroll;
    setActiveIndex((index + items.length) % items.length);
  }

  function handleListScroll() {
    const list = listRef.current;
    if (!list || programmaticScrollRef.current) return;

    setManualScrolling(true);
    window.clearTimeout(manualTimerRef.current);
    manualTimerRef.current = window.setTimeout(() => setManualScrolling(false), SCROLL_IDLE_MS);

    const center = list.getBoundingClientRect().top + list.clientHeight / 2;
    let nearestIndex = activeIndex;
    let nearestDistance = Number.POSITIVE_INFINITY;
    itemRefs.current.forEach((item, index) => {
      if (!item) return;
      const rect = item.getBoundingClientRect();
      const distance = Math.abs(rect.top + rect.height / 2 - center);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });
    if (nearestIndex !== activeIndex) activate(nearestIndex, false);
  }

  return (
    <section
      className="relative isolate overflow-x-clip border-y border-white/[0.08] bg-[#02040a] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10 lg:py-24"
      aria-labelledby="local-seo-business-value-title"
      onFocusCapture={(event) => { if (event.target.matches(":focus-visible")) setFocused(true); }}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/4 size-[30rem] rounded-full bg-blue-700/10 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl">
        <motion.header
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-9 max-w-3xl sm:mb-11"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">B U S I N E S S&nbsp; V A L U E</p>
          <h2 id="local-seo-business-value-title" className="text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Why Should You Invest in <span className="text-blue-400">Local SEO?</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            The use of local SEO will allow your business to reach out to the local market, enhance visibility on both Google search and maps and increase opportunities to get more inquiries and sales. With our local SEO strategies, you will be able to develop local brand awareness, gain customer trust and develop local online presence.
          </p>
        </motion.header>

        <div className="grid items-start gap-7 lg:grid-cols-2 lg:gap-10">
          <div className="relative mx-auto aspect-square w-full max-w-[520px] overflow-hidden rounded-2xl border border-blue-300/20 bg-[#080f20] lg:sticky lg:top-24 lg:self-start">
            {items.map((item, index) => (
              <div
                key={item.title}
                aria-hidden="true"
                className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${activeIndex === index ? "scale-100 opacity-100" : "scale-[1.035] opacity-0"}`}
              >
                <img src={item.image} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#02040a]/75 via-transparent to-[#02040a]/10" />
                <span className="absolute bottom-5 left-5 right-5 text-lg font-medium text-white sm:text-xl">{item.title}</span>
              </div>
            ))}
          </div>

          <div
            className="relative mx-auto h-[480px] w-full max-w-[600px] lg:h-[520px]"
            onPointerEnter={(event) => { if (event.pointerType !== "touch") setHovering(true); }}
            onPointerLeave={(event) => { if (event.pointerType !== "touch") setHovering(false); }}
          >
            <div
              ref={listRef}
              onScroll={handleListScroll}
              className="absolute inset-0 space-y-3 overflow-y-auto py-3 pl-2 pr-4 [scrollbar-color:#2563eb_#0b1422] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[#0b1422] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-blue-500"
              aria-label="Local SEO business value benefits"
            >
              {items.map((item, index) => {
                const isActive = activeIndex === index;
                const Icon = item.icon;
                const number = String(index + 1).padStart(2, "0");
                return (
                  <article
                    key={item.title}
                    ref={(node) => { itemRefs.current[index] = node; }}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") {
                        setHovering(true);
                        activate(index);
                      }
                    }}
                    className={`relative overflow-hidden border px-4 py-4 transition-[background-color,border-color,box-shadow] duration-500 motion-reduce:transition-none sm:px-5 ${isActive ? "border-cyan-300/70 bg-[#091525] shadow-[0_0_8px_rgba(34,211,238,0.4),0_0_24px_rgba(37,99,235,0.2)]" : "border-white/10 bg-[#070c15] hover:border-cyan-300/35"}`}
                  >
                    <button
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={`local-seo-business-value-${number}`}
                      onClick={() => activate(index)}
                      className="flex w-full items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-300"
                    >
                      <span className={`grid size-10 shrink-0 place-items-center border border-blue-400/30 bg-[#040914] ${isActive ? "text-cyan-200" : "text-slate-300"}`}>
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <span className="text-sm font-semibold leading-snug text-white sm:text-base">{item.title}</span>
                    </button>

                    <div
                      id={`local-seo-business-value-${number}`}
                      aria-hidden={!isActive}
                      className="grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                      style={{ gridTemplateRows: isActive ? "1fr" : "0fr", opacity: isActive ? 1 : 0 }}
                    >
                      <div className="overflow-hidden">
                        <p className="pt-3 pl-[52px] text-sm leading-relaxed text-slate-300">{item.description}</p>
                        <div className="mb-1 ml-[52px] mt-4 h-1 overflow-hidden rounded-full bg-white/10 motion-reduce:hidden">
                          {isActive && !reducedMotion && (
                            <span
                              aria-hidden="true"
                              onAnimationEnd={() => {
                                autoScrollRef.current = true;
                                setActiveIndex((current) => current === index ? (current + 1) % items.length : current);
                              }}
                              className="block h-full origin-left rounded-full bg-gradient-to-r from-blue-500 to-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                              style={{ animation: `local-seo-business-value-progress ${AUTOPLAY_MS}ms linear forwards`, animationPlayState: paused ? "paused" : "running" }}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes local-seo-business-value-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }`}</style>
    </section>
  );
}
