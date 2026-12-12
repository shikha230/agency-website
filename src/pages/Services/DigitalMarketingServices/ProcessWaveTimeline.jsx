import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

/* -------------------------------------------------------------------------- */
/*  CONTENT                                                                   */
/* -------------------------------------------------------------------------- */

const STEPS = [
  {
    title: "Discovery & Business Understanding",
    description:
      "We understand your business goals, challenges and opportunities by looking at your digital marketing presence, your target audience, competitors and your available performance data. Where required, we audit your website and current campaigns. This helps to create a foundation for your business priorities and inform the next steps.",
    output:
      "Understanding of business priorities, marketing challenges and opportunities, digital marketing presence and target audience.",
  },
  {
    title: "Research & Strategy Development",
    description:
      "The foundation of good marketing planning is good marketing research. We look at what audiences are searching, your competitors and appropriate marketing channels. Using the insights gathered, we create a custom digital marketing strategy. This involves ways to optimize your marketing for search engines (SEO), paid marketing, content marketing, social marketing and other digital marketing channels.",
    output:
      "Clear marketing direction aligned with business goals and audience needs, data-driven channel selection, targeted campaigns and a strategic roadmap focused on improving conversions and ROI.",
  },
  {
    title: "Planning & Campaign Setup",
    description:
      "Having a clear marketing strategy means we are then able to set the foundations for successful execution. This includes planning campaigns and content, website optimization, suggesting target audience and tracking and technology set-up, always mapping activities to clear objectives and measurable goals.",
    output:
      "Structured campaign roadmap, organised content planning, precise audience targeting and reliable performance tracking for focused marketing execution and measurable business growth.",
  },
  {
    title: "Execution & Campaign Launch",
    description:
      "With the strategy and activities in place, we ensure the marketing activities are integrated and work in parallel to achieve the goals. This means we optimize the content of the website, manage Search Engine Optimisation campaigns, create and publish content on social media, run paid advertising campaigns, and ensure a consistent presence in the digital channels where the audience can be found.",
    output:
      "Optimized website content, coordinated live campaigns, consistent social media presence, targeted advertising and improved audience reach across selected digital channels.",
  },
  {
    title: "Performance Monitoring & Analysis",
    description:
      "We use the analytics and reporting tools at our disposal to closely monitor the performance of active campaigns. This helps us understand how different types of traffic and engagement are converted to leads and sales as well as how keywords rank and perform. From this, we make decisions on the best ways to optimize marketing campaigns to meet set goals and objectives.",
    output:
      "Clear insights into campaign performance, traffic and conversions, identification of improvement areas, and data-driven recommendations for continuous optimisation and better marketing results.",
  },
  {
    title: "Continuous Optimization & Growth",
    description:
      "In the fast paced digital world, the best strategies are rarely the most effective in the long term. Constant improvement of your marketing strategy means updating campaigns and content, refining targeting, and testing new possibilities to ensure the marketing spend brings maximum return. Relevance of your marketing is constantly tied to efficiency and alignment with the goals of your business.",
    output:
      "Continuous campaign improvement, stronger marketing performance, updated content and targeting, and a clear growth roadmap aligned with evolving business goals.",
  },
];

/* -------------------------------------------------------------------------- */
/*  BRAND COLOURS – change these two values to match Reachmest's palette      */
/* -------------------------------------------------------------------------- */

const BRAND_PRIMARY = "#3b82f6";
const BRAND_SECONDARY = "#22d3ee";

/* -------------------------------------------------------------------------- */
/*  WAVE GEOMETRY                                                             */
/* -------------------------------------------------------------------------- */

const W = 1000; // viewBox width
const H = 220; // viewBox height
const PAD = 60; // horizontal padding so first/last labels never clip
const Y = [120, 58, 150, 66, 158, 92]; // node heights – one per step

const N = STEPS.length;
const X = STEPS.map((_, i) => PAD + (i * (W - PAD * 2)) / (N - 1));

// Smooth S-curve through every node (horizontal tangents, x stays monotonic)
const WAVE_PATH = X.map((x, i) => {
  if (i === 0) return `M ${x} ${Y[0]}`;
  const px = X[i - 1];
  const mid = (x - px) / 2;
  return `C ${px + mid} ${Y[i - 1]} ${x - mid} ${Y[i]} ${x} ${Y[i]}`;
}).join(" ");
const AREA_PATH = `${WAVE_PATH} L ${X[N - 1]} ${H} L ${X[0]} ${H} Z`;

/* -------------------------------------------------------------------------- */
/*  SMALL HELPERS                                                             */
/* -------------------------------------------------------------------------- */

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const pad2 = (n) => String(n).padStart(2, "0");

// Scroll distance (in viewport heights) given to each step on desktop.
// Higher = more reading time before the next step takes over.
const VH_PER_STEP = 0.9;

/* -------------------------------------------------------------------------- */
/*  STEP CONTENT (shared by desktop box + mobile accordion)                   */
/* -------------------------------------------------------------------------- */

function StepBody({ step, index }) {
  return (
    <>
      <div className="flex items-center gap-3">
        <span className="rounded-full bg-[var(--rm-1)] px-3 py-1 text-sm font-semibold tabular-nums text-white">
          {pad2(index + 1)}
        </span>
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
          Step {index + 1}
        </span>
      </div>
      <h3 className="mt-3 text-2xl font-bold leading-tight text-white">
        {step.title}
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-slate-300">
        {step.description}
      </p>
      <div className="mt-4 rounded-xl border border-[color-mix(in_srgb,var(--rm-1)_25%,transparent)] bg-white/[0.04] px-4 py-3">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--rm-1)]">
          Output
        </p>
        <p className="mt-1 text-sm leading-relaxed text-slate-200">
          {step.output}
        </p>
      </div>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  MOBILE ACCORDION                                                          */
/* -------------------------------------------------------------------------- */

function MobileAccordion({ steps }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto mt-8 flex max-w-xl flex-col gap-3 md:hidden">
      {steps.map((step, i) => {
        const isOpen = open === i;
        return (
          <div
            key={step.title}
            className={`rounded-2xl border bg-[#0a1020] transition-colors duration-300 ${
              isOpen
                ? "border-[color-mix(in_srgb,var(--rm-1)_40%,transparent)]"
                : "border-white/10"
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`rm-acc-${i}`}
              onClick={() => setOpen(i)}
              className="flex w-full items-center gap-3 p-4 text-left"
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold tabular-nums transition-colors duration-300 ${
                  isOpen
                    ? "bg-[var(--rm-1)] text-white"
                    : "bg-white/10 text-slate-400"
                }`}
              >
                {pad2(i + 1)}
              </span>
              <span
                className={`flex-1 text-base font-semibold leading-snug transition-colors duration-300 ${
                  isOpen ? "text-white" : "text-slate-400"
                }`}
              >
                {step.title}
              </span>
              <svg
                viewBox="0 0 20 20"
                className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m5 8 5 5 5-5" />
              </svg>
            </button>
            <div
              id={`rm-acc-${i}`}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-4 pb-5">
                  <p className="text-[15px] leading-relaxed text-slate-300">
                    {step.description}
                  </p>
                  <div className="mt-4 rounded-xl border border-[color-mix(in_srgb,var(--rm-1)_25%,transparent)] bg-white/[0.04] p-4">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--rm-1)]">
                      Output
                    </p>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-slate-200">
                      {step.output}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  MAIN COMPONENT                                                            */
/* -------------------------------------------------------------------------- */

export default function ProcessWaveTimeline({
  eyebrow = "Our Process",
  title = "Our Digital Marketing Process",
  description = "Launching digital campaigns and posting online content are just a few elements of digital marketing. We combine our research expertise and understanding of marketing strategy to create a connected, comprehensive plan revolving around your business objectives, target audience and marketing opportunities. Our plans are implemented through a combination of research, creativity and the use of Artificial Intelligence (AI).",
  steps = STEPS,
  primary = BRAND_PRIMARY,
  secondary = BRAND_SECONDARY,
}) {
  const [active, setActive] = useState(0);

  // DOM refs (updated every frame without re-rendering React)
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const waveRef = useRef(null);
  const pathRef = useRef(null);
  const litRef = useRef(null);
  const clipRectRef = useRef(null);
  const boxRef = useRef(null);
  const panelRefs = useRef([]);

  // animation state
  const geo = useRef({ total: 0, lens: [] });
  const target = useRef(0);
  const current = useRef(0);
  const raf = useRef(0);
  const lastT = useRef(0);
  const activeRef = useRef(0);
  const dragging = useRef(false);
  const dragProgress = useRef(0);

  /* ---- measure the SVG path once (length at each node) ------------------- */
  const measure = useCallback(() => {
    const path = pathRef.current;
    if (!path) return false;
    const total = path.getTotalLength();
    if (!total) return false; // hidden (mobile) – try again later
    const lens = X.map((x) => {
      let lo = 0;
      let hi = total;
      for (let k = 0; k < 24; k++) {
        const mid = (lo + hi) / 2;
        if (path.getPointAtLength(mid).x < x) lo = mid;
        else hi = mid;
      }
      return hi;
    });
    geo.current = { total, lens };
    return true;
  }, []);

  /* ---- paint wave for a given progress (0..1) ---------------------------- */
  const paint = useCallback(
    (p) => {
      const { total, lens } = geo.current;
      if (!total) return;
      const t = p * (N - 1);
      const i = Math.min(Math.floor(t), N - 2);
      const f = t - i;
      const len = lens[i] + (lens[i + 1] - lens[i]) * f;
      const pt = pathRef.current.getPointAtLength(len);

      litRef.current.style.strokeDasharray = `${len} ${total + 10}`;
      clipRectRef.current.setAttribute("width", pt.x);

      const idx = Math.round(t);
      if (idx !== activeRef.current) {
        activeRef.current = idx;
        setActive(idx);
      }
    },
    []
  );

  /* ---- rAF loop: ease current progress toward the scroll target ---------- */
  const loop = useCallback(
    function tick(now) {
      const dt = Math.min(now - (lastT.current || now), 64);
      lastT.current = now;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const diff = target.current - current.current;
      if (reduce || Math.abs(diff) < 0.0003) {
        current.current = target.current;
        paint(current.current);
        raf.current = 0;
        lastT.current = 0;
        return;
      }
      current.current += diff * (1 - Math.exp(-dt / 120));
      paint(current.current);
      raf.current = requestAnimationFrame(tick);
    },
    [paint]
  );

  const sync = useCallback(() => {
    const el = sectionRef.current;
    if (!el || !el.offsetHeight) return;
    const range = el.offsetHeight - window.innerHeight;
    const rect = el.getBoundingClientRect();
    const top = rect.top;

    // Pin the content while the section scrolls. Done in JS (instead of CSS
    // `position: sticky`) so it still works when a parent has overflow hidden.
    const pin = pinRef.current;
    if (pin) {
      const st = pin.style;
      if (!window.matchMedia("(min-width: 768px)").matches) {
        st.position = st.top = st.bottom = st.left = st.width = "";
      } else if (top > 0) {
        st.position = "absolute";
        st.top = "0px";
        st.bottom = "auto";
        st.left = "0px";
        st.width = "100%";
      } else if (-top >= range) {
        st.position = "absolute";
        st.top = "auto";
        st.bottom = "0px";
        st.left = "0px";
        st.width = "100%";
      } else {
        st.position = "fixed";
        st.top = "0px";
        st.bottom = "auto";
        st.left = `${rect.left}px`;
        st.width = `${rect.width}px`;
      }
    }

    if (!geo.current.total && !measure()) return;
    target.current = range > 0 ? clamp(-top / range) : 0;
    if (!raf.current) raf.current = requestAnimationFrame(loop);
  }, [loop, measure]);

  useLayoutEffect(() => {
    measure();
    current.current = target.current;
    sync();
    paint(current.current);
  }, [measure, sync, paint]);

  useEffect(() => {
    const onResize = () => {
      geo.current.total = 0;
      sync();
    };
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [sync]);

  /* ---- content box height follows the active panel ----------------------- */
  const syncHeight = useCallback(() => {
    const panel = panelRefs.current[activeRef.current];
    if (panel && boxRef.current) {
      boxRef.current.style.height = `${panel.offsetHeight}px`;
    }
  }, []);

  useLayoutEffect(syncHeight, [active, syncHeight]);

  useEffect(() => {
    const ro = new ResizeObserver(syncHeight);
    panelRefs.current.forEach((p) => p && ro.observe(p));
    return () => ro.disconnect();
  }, [syncHeight]);

  /* ---- navigation: scroll position is the single source of truth --------- */
  const scrollToProgress = useCallback((p, behavior = "smooth") => {
    const el = sectionRef.current;
    if (!el) return;
    const range = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + clamp(p) * range, behavior });
  }, []);

  const goToStep = (i) => scrollToProgress(i / (N - 1));

  const seek = (e) => {
    const rect = waveRef.current.getBoundingClientRect();
    const vx = ((e.clientX - rect.left) / rect.width) * W;
    const p = clamp((vx - PAD) / (W - PAD * 2));
    dragProgress.current = p;
    scrollToProgress(p, "auto");
  };

  const onPointerDown = (e) => {
    if (e.target.closest("button")) return;
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    seek(e);
  };
  const onPointerMove = (e) => {
    if (dragging.current) seek(e);
  };
  const onPointerUp = () => {
    if (!dragging.current) return;
    dragging.current = false;
    // settle on the nearest step so exactly one is active
    scrollToProgress(Math.round(dragProgress.current * (N - 1)) / (N - 1));
  };

  /* ---- render ------------------------------------------------------------ */
  return (
    <section
      ref={sectionRef}
      style={{
        "--rm-1": primary,
        "--rm-2": secondary,
        // desktop: tall scroll track; mobile overrides to auto height
        "--rm-track": `calc(100vh + ${(N - 1) * VH_PER_STEP * 100}vh)`,
      }}
      className="relative bg-[#05070d] text-white md:h-[var(--rm-track)]"
      aria-label={title}
    >
      <div ref={pinRef} className="px-5 py-12 md:flex md:h-screen md:flex-col md:justify-center md:overflow-visible md:py-6">
        {/* static heading – never changes */}
        <header className="mx-auto max-w-5xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--rm-1)]">
            {eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold leading-tight text-white md:text-[2rem]">
            {title}
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-slate-400 md:text-sm lg:text-[15px]">
            {description}
          </p>
        </header>

        {/* ------------------------- DESKTOP / TABLET ---------------------- */}
        <div className="hidden md:block">
          {/* waveform */}
          <div
            ref={waveRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className="relative mx-auto mt-3 h-[clamp(110px,17vh,190px)] w-full max-w-5xl cursor-grab touch-pan-y select-none active:cursor-grabbing"
          >
            <svg
              viewBox={`0 0 ${W} ${H}`}
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="rm-stroke"
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  x2={W}
                  y1="0"
                  y2="0"
                >
                  <stop offset="0" style={{ stopColor: "var(--rm-1)" }} />
                  <stop offset="1" style={{ stopColor: "var(--rm-2)" }} />
                </linearGradient>
                <linearGradient id="rm-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop
                    offset="0"
                    style={{ stopColor: "var(--rm-1)", stopOpacity: 0.16 }}
                  />
                  <stop
                    offset="1"
                    style={{ stopColor: "var(--rm-1)", stopOpacity: 0 }}
                  />
                </linearGradient>
                <clipPath id="rm-clip">
                  <rect ref={clipRectRef} x="0" y="0" width="0" height={H} />
                </clipPath>
              </defs>

              {/* guide lines */}
              {[44, 110, 176].map((y) => (
                <line
                  key={y}
                  x1="0"
                  x2={W}
                  y1={y}
                  y2={y}
                  className="stroke-white/10"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              ))}

              {/* lit fill under the travelled part of the wave */}
              <path d={AREA_PATH} fill="url(#rm-fill)" clipPath="url(#rm-clip)" />

              {/* dimmed full wave */}
              <path
                ref={pathRef}
                d={WAVE_PATH}
                fill="none"
                className="stroke-slate-500"
                strokeWidth="2"
                strokeDasharray="2 7"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />

              {/* lit wave – drawn up to the current progress */}
              <path
                ref={litRef}
                d={WAVE_PATH}
                fill="none"
                stroke="url(#rm-stroke)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="0 99999"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* step numbers */}
            {steps.map((step, i) => {
              const isActive = i === active;
              const isPassed = i < active;
              return (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => goToStep(i)}
                  aria-label={`Step ${i + 1}: ${step.title}`}
                  aria-current={isActive ? "step" : undefined}
                  style={{
                    left: `${(X[i] / W) * 100}%`,
                    top: `${(Y[i] / H) * 100}%`,
                  }}
                  className="group absolute -translate-x-1/2 -translate-y-[10px] cursor-pointer rounded-md px-3 pb-2 outline-none focus-visible:ring-2 focus-visible:ring-[var(--rm-1)]"
                >
                  <span className="flex flex-col items-center gap-2">
                    <span
                      className={`block h-5 w-5 rounded-full border-2 transition-all duration-500 ${
                        isActive
                          ? "scale-125 border-[var(--rm-1)] bg-[var(--rm-1)] shadow-[0_0_0_6px_color-mix(in_srgb,var(--rm-1)_18%,transparent)]"
                          : isPassed
                          ? "border-[var(--rm-1)] bg-[var(--rm-1)]"
                          : "border-slate-600 bg-[#0a1020] group-hover:border-slate-400"
                      }`}
                    />
                    <span
                      className={`text-sm tabular-nums tracking-wider transition-all duration-500 ${
                        isActive
                          ? "scale-110 font-bold text-[var(--rm-1)]"
                          : isPassed
                          ? "font-semibold text-slate-600"
                          : "font-medium text-slate-500 group-hover:text-slate-300"
                      }`}
                    >
                      {pad2(i + 1)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* content box – height follows the active step */}
          <div
            ref={boxRef}
            style={{ height: 320 }}
            className="relative mx-auto mt-5 w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0a1020] via-[#070a13] to-[#05070d] shadow-[0_18px_50px_rgba(0,0,0,0.28)] transition-[height] duration-500 ease-out motion-reduce:transition-none"
            aria-live="polite"
          >
            {steps.map((step, i) => {
              const isActive = i === active;
              return (
                <div
                  key={step.title}
                  ref={(el) => (panelRefs.current[i] = el)}
                  aria-hidden={!isActive}
                  className={`absolute inset-x-0 top-0 p-5 transition-[opacity,transform,visibility] duration-500 ease-out motion-reduce:transition-none lg:px-7 ${
                    isActive
                      ? "visible translate-y-0 opacity-100 delay-150"
                      : `invisible pointer-events-none opacity-0 ${
                          i < active ? "-translate-y-6" : "translate-y-6"
                        }`
                  }`}
                >
                  <StepBody step={step} index={i} />
                </div>
              );
            })}
          </div>
        </div>

        {/* --------------------------- MOBILE ------------------------------ */}
        <MobileAccordion steps={steps} />
      </div>
    </section>
  );
}