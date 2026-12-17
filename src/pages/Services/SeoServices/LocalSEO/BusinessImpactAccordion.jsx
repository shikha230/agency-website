import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  BarChart3,
  MapPin,
  MapPinned,
  PhoneCall,
  Search,
  ShieldCheck,
  Store,
  UsersRound,
} from "lucide-react";

const AUTOPLAY_MS = 6500;
const spring = "ease-[cubic-bezier(0.22,1.12,0.36,1)]";

const businessImpacts = [
  {
    label: "Local Visibility",
    title: "01. Improve Local Search Visibility",
    description:
      "Help your business appear in relevant location-based searches and reach customers actively looking for your services.",
    icon: Search,
  },
  {
    label: "Nearby Customers",
    title: "02. Attract Nearby Customers",
    description:
      "Connect with potential customers searching for products and services within your target locations.",
    icon: UsersRound,
  },
  {
    label: "Google Maps",
    title: "03. Strengthen Google Maps Rankings",
    description:
      "Optimize your Google Business Profile to improve your presence in relevant Google Maps searches.",
    icon: MapPinned,
  },
  {
    label: "Local Leads",
    title: "04. Generate Quality Local Leads",
    description:
      "Reach users with strong local intent and encourage more calls, enquiries and visits.",
    icon: PhoneCall,
  },
  {
    label: "Online Reputation",
    title: "05. Build Online Reputation",
    description:
      "Strengthen customer confidence through accurate business information, reviews and consistent online listings.",
    icon: ShieldCheck,
  },
  {
    label: "Website Traffic",
    title: "06. Increase Website Traffic",
    description:
      "Drive more relevant visitors to your website through location-focused keywords and content.",
    icon: BarChart3,
  },
  {
    label: "Local Competition",
    title: "07. Stay Ahead of Local Competitors",
    description:
      "Identify local search opportunities and improve your visibility against competing businesses.",
    icon: MapPin,
  },
  {
    label: "Long-Term Growth",
    title: "08. Support Long-Term Business Growth",
    description:
      "Build a stronger local search presence that supports ongoing customer discovery and business development.",
    icon: Store,
  },
];

export default function BusinessImpactAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [pointerInside, setPointerInside] = useState(false);
  const [keyboardFocusInside, setKeyboardFocusInside] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const triggerRefs = useRef([]);
  const paused = pointerInside || keyboardFocusInside;
  const animationDuration = prefersReducedMotion ? 0 : 0.7;

  function handlePointerEnter(event) {
    if (event.pointerType !== "touch") setPointerInside(true);
  }

  function handlePointerLeave(event) {
    if (event.pointerType !== "touch") setPointerInside(false);
  }

  function moveFocus(index) {
    const nextIndex = (index + businessImpacts.length) % businessImpacts.length;
    setActiveIndex(nextIndex);
    triggerRefs.current[nextIndex]?.focus();
  }

  function handleKeyDown(event) {
    const currentIndex = triggerRefs.current.indexOf(event.target);
    if (currentIndex < 0) return;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      moveFocus(currentIndex + 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      moveFocus(currentIndex - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      moveFocus(0);
    } else if (event.key === "End") {
      event.preventDefault();
      moveFocus(businessImpacts.length - 1);
    }
  }

  return (
    <section
      className="relative isolate overflow-hidden border-y border-white/[0.08] bg-[#03060d] text-white"
      aria-labelledby="business-impact-title"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocusCapture={(event) => {
        if (event.target.matches(":focus-visible")) setKeyboardFocusInside(true);
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardFocusInside(false);
      }}
      onKeyDown={handleKeyDown}
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-0 size-[30rem] rounded-full bg-blue-600/[0.08] blur-[130px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 size-[30rem] rounded-full bg-cyan-500/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-9 max-w-3xl text-center sm:mb-11"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">BUSINESS IMPACT</p>
          <h2 id="business-impact-title" className="text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
            How Can <span className="text-blue-400">Local SEO</span> Transform Your Business?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Local SEO services help businesses reach the right audience in their target locations, enhance local brand recognition and create valuable business opportunities.
          </p>
        </motion.header>

        <div className="flex flex-col gap-2 lg:h-[520px] lg:flex-row">
          {businessImpacts.map((item, index) => {
            const isOpen = activeIndex === index;
            const number = String(index + 1).padStart(2, "0");
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                layout
                transition={{ layout: { duration: animationDuration, ease: [0.22, 1, 0.36, 1] } }}
                onPointerEnter={(event) => {
                  if (event.pointerType !== "touch") setActiveIndex(index);
                }}
                className={`group relative min-w-0 flex-none overflow-hidden rounded-2xl border bg-[#080f20] text-white transition-[flex-grow,height,border-color,box-shadow] duration-700 motion-reduce:transition-none lg:h-full lg:basis-0 ${spring} ${
                  isOpen
                    ? "h-[370px] border-cyan-300/55 shadow-[0_0_35px_rgba(37,99,235,0.3)] lg:grow-[7]"
                    : "h-16 border-blue-300/20 hover:border-cyan-300/55 hover:shadow-[0_0_24px_rgba(34,211,238,0.2)] lg:grow"
                }`}
              >
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#101f3d] via-[#081225] to-[#050914]" />
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,.055)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,.055)_1px,transparent_1px)] bg-[size:34px_34px]" />
                <div aria-hidden="true" className={`absolute inset-0 bg-gradient-to-br from-blue-600/35 via-blue-500/[0.08] to-cyan-400/20 transition-opacity duration-700 ${isOpen ? "opacity-100" : "opacity-30 group-hover:opacity-70"}`} />
                <div aria-hidden="true" className={`absolute -right-12 -top-10 size-52 rounded-full bg-cyan-400/15 blur-[70px] transition-opacity duration-700 ${isOpen ? "opacity-100" : "opacity-0"}`} />

                <div className={`absolute inset-0 flex items-center gap-3 px-5 transition-opacity duration-300 lg:flex-col lg:justify-between lg:px-0 lg:py-6 ${isOpen ? "pointer-events-none opacity-0" : "opacity-100 delay-150"}`} aria-hidden="true">
                  <span className="text-sm font-semibold text-cyan-200">{number}</span>
                  <span className="whitespace-nowrap text-sm font-semibold uppercase tracking-widest text-slate-200 lg:rotate-180 lg:[writing-mode:vertical-rl]">{item.label}</span>
                </div>

                <div className={`pointer-events-none absolute right-5 top-5 transition-all duration-500 ${isOpen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`} aria-hidden="true">
                  <span className="grid size-14 place-items-center rounded-2xl border border-cyan-100/20 bg-cyan-100/[0.06] text-cyan-100 sm:size-16">
                    <Icon className="size-7" strokeWidth={1.5} />
                  </span>
                </div>

                {isOpen && !prefersReducedMotion && (
                  <div
                    key={`progress-${index}`}
                    aria-hidden="true"
                    onAnimationEnd={() => setActiveIndex((current) => current === index ? (current + 1) % businessImpacts.length : current)}
                    className="absolute inset-x-0 top-0 z-[2] h-1 origin-left bg-gradient-to-r from-blue-500 to-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.75)]"
                    style={{ animation: `business-impact-progress ${AUTOPLAY_MS}ms linear forwards`, animationPlayState: paused ? "paused" : "running" }}
                  />
                )}

                <span aria-hidden="true" className={`pointer-events-none absolute right-4 top-0 text-8xl font-black text-cyan-200/[0.10] transition-opacity duration-500 ${isOpen ? "opacity-100" : "opacity-0"}`}>
                  {number}
                </span>

                <div className="absolute bottom-0 left-0 w-full p-6 sm:p-7 lg:w-[440px] lg:p-8">
                  <span className={`mb-3 inline-block rounded-full border border-cyan-200/30 bg-blue-500/15 px-3 py-1 text-xs font-medium text-cyan-200 transition-all duration-500 motion-reduce:transition-none ${isOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`} style={{ transitionDelay: isOpen ? "130ms" : "0ms" }}>
                    {item.label}
                  </span>
                  <h3 className={`text-xl font-bold leading-snug text-white transition-all duration-500 motion-reduce:transition-none lg:text-3xl ${isOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`} style={{ transitionDelay: isOpen ? "210ms" : "0ms" }}>
                    {item.title}
                  </h3>
                  <p className={`mt-3 text-sm leading-relaxed text-slate-300 transition-all duration-500 motion-reduce:transition-none lg:text-base ${isOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`} style={{ transitionDelay: isOpen ? "290ms" : "0ms" }}>
                    {item.description}
                  </p>
                </div>

                <button
                  ref={(node) => { triggerRefs.current[index] = node; }}
                  type="button"
                  aria-expanded={isOpen}
                  aria-label={`${isOpen ? "Currently open" : "Open"}: ${item.title}`}
                  onClick={() => setActiveIndex(index)}
                  onFocus={(event) => {
                    setActiveIndex(index);
                    if (event.currentTarget.matches(":focus-visible")) setKeyboardFocusInside(true);
                  }}
                  className="absolute inset-0 z-10 cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-cyan-300"
                >
                  <span className="sr-only">{item.title}</span>
                </button>
              </motion.article>
            );
          })}
        </div>
        <style>{`@keyframes business-impact-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }`}</style>
      </div>
    </section>
  );
}