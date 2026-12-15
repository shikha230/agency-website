"use client";

import { useEffect, useRef, useState } from "react";

const img = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=85`;

const steps = [
  {
    number: "01",
    title: "Discover & Understand",
    description:
      "Get to know your business, your audience, your industry, and your goals.",
    image: img("1521737711867-e3b97375f902"),
    imageAlt: "Team discussing business goals",
  },
  {
    number: "02",
    title: "Research & Analyze",
    description:
      "Look into your competition, market opportunities, existing performance, and customer behavior.",
    image: img("1551288049-bebda4e38f71"),
    imageAlt: "Analytics dashboard on a computer",
  },
  {
    number: "03",
    title: "Plan & Strategize",
    description:
      "Decide which channels you'll use and set clear priorities for your marketing strategy.",
    image: img("1454165804606-c3d57bc86b40"),
    imageAlt: "Marketing strategy planning",
  },
  {
    number: "04",
    title: "Execute & Implement",
    description:
      "Carry out your marketing activities and align your messaging across every channel.",
    image: img("1552664730-d307ca884978"),
    imageAlt: "Team collaborating on campaign execution",
  },
  {
    number: "05",
    title: "Monitor & Optimize",
    description:
      "Look into your campaigns, measure performance, and find areas for continuous improvement.",
    image: img("1460925895917-afdab827c52f"),
    imageAlt: "Digital marketing performance analytics",
  },
  {
    number: "06",
    title: "Report & Grow",
    description:
      "Dive into the numbers and help clients make informed decisions that support sustainable growth.",
    image: img("1556761175-b413da4baf72"),
    imageAlt: "Business team reviewing growth reports",
  },
];

const AUTOPLAY_DELAY = 4200;

/* Desktop geometry. Bricks and connector share these values, so they always line up. */
const ROW = 64;
const STACK = ROW * steps.length;
const MID = STACK / 2;

const boltPath = (index) => {
  const y = index * ROW + ROW / 2;
  const at = (t) => y + (MID - y) * t;
  return [
    `M 0 ${y}`,
    `L 14 ${at(0.05) - 7}`,
    `L 27 ${at(0.18) + 8}`,
    `L 41 ${at(0.34) - 10}`,
    `L 55 ${at(0.5) + 7}`,
    `L 69 ${at(0.68) - 8}`,
    `L 84 ${at(0.86) + 5}`,
    `L 100 ${MID}`,
  ].join(" ");
};

const css = `
@keyframes dm-up { from { opacity:0; transform:translateY(18px) } to { opacity:1; transform:none } }
@keyframes dm-zoom { from { transform:scale(1) } to { transform:scale(1.12) } }
@keyframes dm-float { 0%,100% { transform:translateY(0) } 50% { transform:translateY(-4px) } }
@keyframes dm-draw { from { stroke-dashoffset:100 } to { stroke-dashoffset:0 } }
@keyframes dm-flow { to { stroke-dashoffset:-32 } }
@keyframes dm-flicker { 0%,100% { opacity:.9 } 45% { opacity:.45 } 55% { opacity:1 } 70% { opacity:.65 } }
@keyframes dm-scan { from { transform:translateY(-100%) } to { transform:translateY(450%) } }
@keyframes dm-orb { 0%,100% { transform:translate(0,0) } 50% { transform:translate(60px,-40px) } }

.dm-reveal { opacity:0; }
.dm-in .dm-reveal { animation:dm-up .8s cubic-bezier(.2,.7,.2,1) both; }
.dm-text { animation:dm-up .6s cubic-bezier(.2,.7,.2,1) both; }
.dm-zoom { animation:dm-zoom 6s ease-out both; }
.dm-float { animation:dm-float 2.4s ease-in-out infinite; }
.dm-draw { stroke-dasharray:100; animation:dm-draw .5s ease-out both; }
.dm-flow { stroke-dasharray:10 6; animation:dm-flow .7s linear infinite, dm-flicker 1.3s linear infinite; }
.dm-scan { animation:dm-scan 3.5s linear infinite; }
.dm-orb { animation:dm-orb 14s ease-in-out infinite; }

@media (prefers-reduced-motion: reduce) {
  .dm-reveal { opacity:1; }
  .dm-in .dm-reveal, .dm-text, .dm-zoom, .dm-float, .dm-draw,
  .dm-flow, .dm-scan, .dm-orb { animation:none; }
}
`;

function Brick({ step, active, onClick, onKeyDown, buttonRef }) {
  const id = `dm-brick-${step.number}`;
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      onKeyDown={onKeyDown}
      aria-label={`Show step ${step.number}: ${step.title}`}
      aria-current={active ? "step" : undefined}
      className="group flex h-16 w-full cursor-pointer items-center justify-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
    >
      <span className={`block w-full max-w-[128px] ${active ? "dm-float" : ""}`}>
        <svg
          viewBox="0 0 128 48"
          className={[
            "block h-auto w-full overflow-visible transition-all duration-500 group-hover:-translate-y-1",
            active
              ? "scale-105 [filter:drop-shadow(0_0_7px_#00c8ff)_drop-shadow(0_0_18px_#0869ff)]"
              : "[filter:drop-shadow(0_9px_6px_rgba(0,0,0,.5))] group-hover:brightness-150",
          ].join(" ")}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={active ? "#ffffff" : "#1d4ed8"} />
              <stop offset=".5" stopColor={active ? "#67e8f9" : "#172554"} />
              <stop offset="1" stopColor={active ? "#2563eb" : "#061a43"} />
            </linearGradient>
          </defs>
          {/* front, then top face */}
          <path
            d="M2 18 H126 V39 Q126 46 119 46 H9 Q2 46 2 39 Z"
            fill={active ? "#1d4ed8" : "#0b2a66"}
            stroke={active ? "#22d3ee" : "#1e40af"}
          />
          <path
            d="M15 3 H113 L126 18 H2 Z"
            fill={`url(#${id})`}
            stroke={active ? "#cffafe" : "#1d4ed8"}
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </button>
  );
}

export default function DigitalMarketingApproach() {
  const [activeStep, setActiveStep] = useState(0);
  // Autoplay is off for visitors who turned on "reduce motion"
  const [reducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(false);
  const [seen, setSeen] = useState(false);
  const sectionRef = useRef(null);
  const brickRefs = useRef([]);

  const paused = reducedMotion || hovering || !inView;

  const goTo = (index) => {
    setActiveStep((index + steps.length) % steps.length);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold: 0.15 }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Autoplay: move to the next step after a delay
  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setTimeout(() => {
      setActiveStep((current) => (current + 1) % steps.length);
    }, AUTOPLAY_DELAY);
    return () => window.clearTimeout(timer);
  }, [activeStep, paused]);

  const handleKeys = (event, index) => {
    const move = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!move) return;
    event.preventDefault();
    const next = (index + move + steps.length) % steps.length;
    goTo(next);
    brickRefs.current[next]?.focus();
  };

  // Only mouse hover pauses (touch devices would otherwise get stuck paused).
  const hoverPause = {
    onPointerEnter: (e) => e.pointerType === "mouse" && setHovering(true),
    onPointerLeave: () => setHovering(false),
  };

  const path = boltPath(activeStep);

  return (
    <section
      ref={sectionRef}
      aria-label="Our digital marketing approach"
      className={`relative isolate overflow-hidden bg-[#020b20] px-5 py-20 text-white sm:px-8 lg:px-[5.5%] lg:py-28 ${
        seen ? "dm-in" : ""
      }`}
    >
      <style>{css}</style>

      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_50%,rgba(0,79,190,.24),transparent_45%)]" />
      <div className="dm-orb pointer-events-none absolute -left-24 bottom-0 -z-10 h-80 w-80 rounded-full bg-blue-600/15 blur-3xl" />
      <div className="dm-orb pointer-events-none absolute -right-24 top-10 -z-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl [animation-delay:-7s]" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-30 [background-image:linear-gradient(rgba(47,126,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(47,126,255,.08)_1px,transparent_1px)] [background-size:54px_54px] [mask-image:linear-gradient(to_bottom,transparent,#000_20%,#000_80%,transparent)]" />

      <div className="mx-auto w-full max-w-[1320px]">
        <header className="dm-reveal mx-auto mb-12 max-w-[850px] text-center md:mb-16">
          <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.48em] text-cyan-300">
            Our Approach
          </p>
          <h2 className="mb-5 text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[50px] lg:leading-[1.15]">
            A Connected{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Digital Marketing
            </span>{" "}
            Approach
          </h2>
          <p className="text-pretty text-sm leading-7 text-blue-100/80 sm:text-base sm:leading-8">
            Most digital channels are support pillars for each other in a
            strong digital marketing strategy. Paid ads help you reach your
            audience immediately, SEO builds long-term search visibility,
            content marketing answers key questions, and email marketing
            strengthens customer relationships.
          </p>
        </header>

        <div className="dm-reveal grid items-center gap-7 [animation-delay:.15s] lg:grid-cols-[minmax(0,1fr)_132px_84px_minmax(0,1.1fr)] lg:gap-0">
          {/* Image: all images stacked, so they cross-fade with no flash */}
          <div
            {...hoverPause}
            className="relative h-[260px] overflow-hidden rounded-3xl border-2 border-blue-400 shadow-[0_0_25px_rgba(0,115,255,.5)] sm:h-[340px] lg:mr-6 lg:h-[420px]"
          >
            {steps.map((step, i) => (
              <div
                key={step.number}
                aria-hidden={i !== activeStep}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  i === activeStep ? "opacity-100" : "opacity-0"
                }`}
              >
                <img
                  src={step.image}
                  alt={step.imageAlt}
                  className={`h-full w-full object-cover ${i === activeStep ? "dm-zoom" : ""}`}
                />
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-[#00081b]/85 via-transparent to-transparent" />
            <div className="dm-scan absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-transparent via-cyan-300/10 to-transparent" />
            <div className="absolute bottom-5 left-5 flex items-center gap-2 text-[11px] font-bold tracking-[0.18em]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_12px_#20d8ff]" />
              OUR PROCESS / {steps[activeStep].number}
            </div>
          </div>

          {/* Bricks */}
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-1 lg:gap-0">
            {steps.map((step, i) => (
              <Brick
                key={step.number}
                step={step}
                active={i === activeStep}
                buttonRef={(el) => {
                  brickRefs.current[i] = el;
                }}
                onClick={() => goTo(i)}
                onKeyDown={(e) => handleKeys(e, i)}
              />
            ))}
          </div>

          {/* Electric connector (desktop only) */}
          <svg
            key={activeStep}
            viewBox={`0 0 100 ${STACK}`}
            preserveAspectRatio="none"
            className="hidden w-full overflow-visible lg:block"
            style={{ height: STACK }}
            aria-hidden="true"
          >
            <path d={path} pathLength="100" fill="none" stroke="#087cff" strokeWidth="9" strokeLinecap="round" className="dm-draw opacity-70 blur-[5px]" />
            <path d={path} pathLength="100" fill="none" stroke="#1d8fff" strokeWidth="2" strokeLinejoin="round" className="dm-draw" />
            <path d={path} fill="none" stroke="#d9fdff" strokeWidth="2.5" strokeLinejoin="round" className="dm-flow [filter:drop-shadow(0_0_5px_#00d9ff)]" />
          </svg>

          {/* Content card */}
          <article
            {...hoverPause}
            className="flex flex-col justify-center rounded-3xl border-2 border-blue-400 bg-gradient-to-br from-[#081939]/95 to-[#051027]/95 p-7 shadow-[0_0_25px_rgba(0,105,255,.4),inset_0_0_20px_rgba(0,111,255,.1)] sm:p-9 lg:h-[420px]"
          >
            {/* All steps share one grid cell, so the card never jumps in height */}
            <div className="grid">
              {steps.map((step, i) => {
                const on = i === activeStep;
                return (
                  <div
                    key={step.number}
                    aria-hidden={!on}
                    className={`[grid-area:1/1] ${on ? "" : "invisible"}`}
                  >
                    <div className={`mb-6 grid h-16 w-24 place-items-center rounded-2xl bg-gradient-to-r from-sky-400 to-blue-600 text-[32px] font-extrabold shadow-[0_0_22px_rgba(0,119,255,.5)] ${on ? "dm-text" : ""}`}>
                      {step.number}
                    </div>
                    <h3 className={`mb-3 text-[22px] font-bold leading-tight sm:text-[28px] ${on ? "dm-text [animation-delay:.1s]" : ""}`}>
                      {step.title}
                    </h3>
                    <p className={`text-sm leading-7 text-blue-100/85 sm:text-base ${on ? "dm-text [animation-delay:.2s]" : ""}`}>
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </article>
        </div>

        <p className="dm-reveal mx-auto mt-12 max-w-[900px] text-pretty text-center text-sm leading-7 text-blue-100/80 [animation-delay:.3s] sm:text-[15px] sm:leading-8 md:mt-16">
          Taking an integrated approach toward marketing helps businesses move
          away from fragmented and disconnected marketing tasks. Instead,
          businesses can shift towards a digital marketing strategy that is
          structured, connected, and measurable.
        </p>
      </div>
    </section>
  );
}