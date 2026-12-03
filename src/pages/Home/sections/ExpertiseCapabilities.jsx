import { useCallback, useEffect, useRef, useState } from "react";

const capabilities = [
  {
    title: "SEO for Better Search Visibility",
    description: "Optimize your site to increase organic visibility and improve performance and relevance in search.",
    art: "from-blue-950 via-slate-900 to-indigo-950",
  },
  {
    title: "Custom Software Development",
    description: "Create custom software and automation for your business processes to increase efficiency and effectiveness.",
    art: "from-cyan-950 via-slate-900 to-blue-950",
  },
  {
    title: "AI-Powered Marketing",
    description: "Use AI for research, content creation and marketing to enhance productivity and focus.",
    art: "from-violet-950 via-slate-900 to-blue-950",
  },
  {
    title: "Sales-Driven Advertising",
    description: "Maximize Google, Meta and Bing Ads, PPC and digital advertising to achieve your business goals.",
    art: "from-indigo-950 via-slate-900 to-cyan-950",
  },
  {
    title: "Custom Software Integration",
    description: "We integrate software to improve data transfer and simplify processes, and provide a seamless environment for employees to work.",
    art: "from-sky-950 via-slate-900 to-violet-950",
  },
  {
    title: "Social Media Growth",
    description: "Get your brand in front of more potential customers across all major social media channels.",
    art: "from-cyan-950 via-slate-900 to-violet-950",
  },
  {
    title: "Content & Brand Strategy",
    description: "Position your brand where it matters with audience-centric content that supports the customer journey.",
    art: "from-blue-950 via-slate-900 to-fuchsia-950",
  },
  {
    title: "AI Automation Solutions",
    description: "We develop digital solutions to assist your business with workflow and task automation.",
    art: "from-teal-950 via-slate-900 to-blue-950",
  },
  {
    title: "DevOps & Cloud Infrastructure",
    description: "Streamline software development, automate deployment workflows, and improve system reliability through scalable DevOps and cloud infrastructure solutions.",
    art: "from-indigo-950 via-slate-900 to-sky-950",
  },
  {
    title: "IoT & Connected Solutions",
    description: "Connect smart devices, applications and business systems through IoT solutions that enable real-time monitoring, intelligent automation, and improved operational efficiency.",
    art: "from-cyan-950 via-slate-900 to-blue-950",
  },
];

/* ------------------------------------------------------------------
   3D COVERFLOW GEOMETRY  (measured from the reference animation)
   offset 0  -> flat centre card
   offset ±1 -> neighbours: tilted 32° toward the centre, inner edge
                stays big, outer edge recedes, dimmed by an overlay
   offset ±2 -> staging cards (invisible, they slide/fade in & out)
   x is a % of the card's own width.
------------------------------------------------------------------- */
const SLOTS = {
  0: { x: 0,   rot: 0,  scale: 1,   opacity: 1, z: 10, dim: 0 },
  1: { x: 89,  rot: 32, scale: 0.913, opacity: 1, z: 5, dim: 0.5 },
  2: { x: 170, rot: 50, scale: 0.8,   opacity: 0, z: 1, dim: 0.75 },
  3: { x: 240, rot: 60, scale: 0.7,   opacity: 0, z: 0, dim: 0.8 },
};

/* IMAGE PATH FOR EACH CARD (same order as the cards above)
   Put your images in /public/images/ and change the file names here */
const cardImages = [
  "/images/seo.jpg",                  // 1 SEO for Better Search Visibility
  "/images/custom-software.jpg",      // 2 Custom Software Development
  "/images/ai-marketing.jpg",         // 3 AI-Powered Marketing
  "/images/sales-advertising.jpg",    // 4 Sales-Driven Advertising
  "/images/software-integration.jpg", // 5 Custom Software Integration
  "/images/social-media.jpg",         // 6 Social Media Growth
  "/images/brand-strategy.jpg",       // 7 Content & Brand Strategy
  "/images/ai-automation.jpg",        // 8 AI Automation Solutions
  "/images/devops-cloud.jpg",         // 9 DevOps & Cloud Infrastructure
  "/images/iot.jpg",                  // 10 IoT & Connected Solutions
];

const DURATION = 1000; // ms – slide animation
const AUTOPLAY_DELAY = 3000; // ms – hold between slides
const EASE = "cubic-bezier(.65,0,.35,1)";

const arrowClasses = "group grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 p-px text-slate-100 shadow-[0_0_0_1px_rgba(60,180,240,.16)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(31,143,226,.38)] active:scale-[.94] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300";

export default function ExpertiseCapabilities() {
  const total = capabilities.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const activeRef = useRef(0);
  const animatingRef = useRef(false);
  const reducedRef = useRef(false);
  const hoverTarget = useRef(null);
  const lastHoverPos = useRef(null);
  const pausedReasons = useRef(new Set(["offscreen"]));
  const sectionRef = useRef(null);
  const autoplayTimer = useRef(null);
  const unlockTimer = useRef(null);
  const intentTimer = useRef(null);
  const resumeTimers = useRef(new Map());
  const touchStart = useRef(null);
  const goToRef = useRef(null);
  const chaseHoverRef = useRef(null);

  const syncPaused = () => setIsPaused(pausedReasons.current.size > 0);

  const stopAutoplay = useCallback(() => {
    window.clearTimeout(autoplayTimer.current);
    autoplayTimer.current = null;
  }, []);

  const startAutoplay = useCallback(() => {
    stopAutoplay();
    if (reducedRef.current || pausedReasons.current.size > 0 || document.hidden) return;
    autoplayTimer.current = window.setTimeout(() => {
      goToRef.current?.(activeRef.current + 1);
    }, AUTOPLAY_DELAY);
  }, [stopAutoplay]);

  const pause = useCallback((reason) => {
    pausedReasons.current.add(reason);
    syncPaused();
    stopAutoplay();
    const t = resumeTimers.current.get(reason);
    if (t) window.clearTimeout(t);
    resumeTimers.current.delete(reason);
  }, [stopAutoplay]);

  const resumeAfter = useCallback((reason, delay = 600) => {
    const t = resumeTimers.current.get(reason);
    if (t) window.clearTimeout(t);
    resumeTimers.current.set(reason, window.setTimeout(() => {
      pausedReasons.current.delete(reason);
      resumeTimers.current.delete(reason);
      syncPaused();
      startAutoplay();
    }, delay));
  }, [startAutoplay]);

  const goTo = useCallback((index) => {
    if (animatingRef.current) return;
    const target = ((index % total) + total) % total;
    if (target === activeRef.current) return;

    animatingRef.current = true;
    setIsAnimating(true);
    stopAutoplay();
    activeRef.current = target;
    setActiveIndex(target);

    window.clearTimeout(unlockTimer.current);
    unlockTimer.current = window.setTimeout(() => {
      animatingRef.current = false;
      setIsAnimating(false);
      startAutoplay();
    }, reducedRef.current ? 200 : DURATION + 40);
  }, [startAutoplay, stopAutoplay, total]);

  useEffect(() => { goToRef.current = goTo; }, [goTo]);

  const next = () => goTo(activeRef.current + 1);
  const prev = () => goTo(activeRef.current - 1);

  useEffect(() => {
    const timers = resumeTimers.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => {
      reducedRef.current = mq.matches;
      setReducedMotion(mq.matches);
      if (mq.matches) stopAutoplay(); else startAutoplay();
    };
    onMotion();
    mq.addEventListener?.("change", onMotion);

    const onVisibility = () => {
      if (document.hidden) pause("hidden");
      else { pausedReasons.current.delete("hidden"); syncPaused(); startAutoplay(); }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { pausedReasons.current.delete("offscreen"); syncPaused(); startAutoplay(); }
      else pause("offscreen");
    }, { threshold: 0.15 });
    if (sectionRef.current) io.observe(sectionRef.current);

    return () => {
      mq.removeEventListener?.("change", onMotion);
      document.removeEventListener("visibilitychange", onVisibility);
      io.disconnect();
      stopAutoplay();
      window.clearTimeout(unlockTimer.current);
      window.clearTimeout(intentTimer.current);
      timers.forEach((t) => window.clearTimeout(t));
      timers.clear();
    };
  }, [pause, startAutoplay, stopAutoplay]);

  const offsetFor = (index) => {
    let o = (index - activeIndex + total) % total;
    if (o > total / 2) o -= total;
    return o;
  };

  /* hover a side card -> glide it to the centre (waits if a slide is running) */
  const chaseHover = useCallback(() => {
    const target = hoverTarget.current;
    if (target === null || target === activeRef.current) return;
    if (animatingRef.current) {
      intentTimer.current = window.setTimeout(() => chaseHoverRef.current?.(), 120);
      return;
    }
    goTo(target);
  }, [goTo]);

  useEffect(() => { chaseHoverRef.current = chaseHover; }, [chaseHover]);

  const leavePointer = () => {
    hoverTarget.current = null;
    lastHoverPos.current = null;
    window.clearTimeout(intentTimer.current);
    resumeAfter("pointer", 600);
  };

  return (
    <section
      ref={sectionRef}
      id="expertise-capabilities"
      className="relative isolate overflow-hidden bg-[#05070d] py-8 text-white sm:py-10 lg:py-12"
      onFocus={(e) => { if (e.target.matches?.(":focus-visible")) pause("focus"); }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) resumeAfter("focus", 600); }}
    >
      {/* scoped geometry: card size follows the viewport like the reference */}
      <style>{`
        .cap-stage{--cw:min(76vw,420px);--ch:500px;height:calc(var(--ch) + 2.5rem);perspective:2200px;perspective-origin:50% 50%}
        @media (min-width:640px){.cap-stage{--cw:min(52vw,520px);--ch:max(calc(var(--cw) * .95),460px)}}
        @media (min-width:1100px){.cap-stage{--cw:min(37vw,708px);--ch:max(calc(var(--cw) * .905),440px)}}
        .cap-card{width:var(--cw);height:var(--ch)}
        .cap-title{font-size:clamp(1.05rem,1.4vw,1.65rem)}
        .cap-desc{font-size:clamp(.85rem,1.08vw,1.2rem)}
      `}</style>

      <div aria-hidden="true" className="pointer-events-none absolute -top-8 left-1/2 -z-10 h-[42rem] w-[min(1000px,100vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(28,91,174,.16),transparent_68%)]" />

      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl text-left">
          <p className="mb-4 text-[.68rem] font-semibold uppercase tracking-[.3em] text-blue-300/70">
            E X P E R T I S E &nbsp; &amp; &nbsp; C A P A B I L I T I E S
          </p>
          <h2 className="text-3xl font-medium leading-[1.12] tracking-tight sm:text-4xl lg:text-[42px]">
            Our Expertise &amp; <span className="relative inline-block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:bg-gradient-to-r after:from-blue-400 after:to-cyan-400 after:content-['']">Core Capabilities</span>
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            With marketing know-how, technical chops and creative execution, we help our clients compete in the digital world.
          </p>
        </header>

        {/* arrows – top right, right-aligned with the outer edge of the cards */}
        <div className="mt-5 flex justify-end gap-3" onPointerEnter={() => pause("pointer")} onPointerLeave={leavePointer}>
          <button type="button" aria-label="Previous" className={arrowClasses} onClick={prev}>
            <span className="grid size-full place-items-center rounded-full bg-slate-950/85 backdrop-blur-xl transition-colors duration-200 group-hover:bg-gradient-to-br group-hover:from-blue-500/30 group-hover:to-cyan-400/30">
              <svg className="size-[21px] transition-transform duration-200 group-hover:-translate-x-1" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M19 12H5M11 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
          <button type="button" aria-label="Next" className={arrowClasses} onClick={next}>
            <span className="grid size-full place-items-center rounded-full bg-slate-950/85 backdrop-blur-xl transition-colors duration-200 group-hover:bg-gradient-to-br group-hover:from-blue-500/30 group-hover:to-cyan-400/30">
              <svg className="size-[21px] transition-transform duration-200 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
        </div>
      </div>

      {/* STAGE – full width (not inside the max-width box) so side cards are not clipped */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Expertise and core capabilities"
        tabIndex={0}
        className="cap-stage relative mt-2 w-full outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cyan-300"
        onPointerEnter={() => pause("pointer")}
        onPointerLeave={leavePointer}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
          if (e.key === "ArrowRight") { e.preventDefault(); next(); }
        }}
        onTouchStart={(e) => {
          pause("touch");
          const t = e.changedTouches[0];
          touchStart.current = { x: t.clientX, y: t.clientY };
        }}
        onTouchEnd={(e) => {
          if (touchStart.current) {
            const t = e.changedTouches[0];
            const dx = t.clientX - touchStart.current.x;
            const dy = t.clientY - touchStart.current.y;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next() : prev());
          }
          touchStart.current = null;
          resumeAfter("touch", 3000);
        }}
      >
        {capabilities.map((card, index) => {
          const offset = offsetFor(index);
          const dist = Math.min(Math.abs(offset), 3);
          const sign = offset < 0 ? -1 : 1;
          const slot = SLOTS[dist];
          const isCenter = offset === 0;

          const x = sign * slot.x;
          const rot = reducedMotion ? 0 : sign * slot.rot;
          const scale = reducedMotion ? 1 : slot.scale;
          const opacity = reducedMotion ? (isCenter ? 1 : 0) : slot.opacity;
          const transform = reducedMotion
            ? "translate(-50%, -50%)"
            : `translate(-50%, -50%) translateX(${x}%) rotateY(${rot}deg) scale(${scale})`;

          return (
            <article
              key={card.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${total}: ${card.title}`}
              aria-hidden={!isCenter}
              tabIndex={isCenter ? 0 : -1}
              className={`cap-card absolute left-1/2 top-1/2 flex flex-col overflow-hidden rounded-[20px] border bg-[#0b0e17] [backface-visibility:hidden] [will-change:transform,opacity] ${isCenter ? "border-white/[.14] shadow-[0_24px_70px_rgba(0,0,0,.5)]" : "border-white/[.08] shadow-[0_18px_50px_rgba(0,0,0,.4)]"}`}
              style={{
                transform,
                opacity,
                zIndex: slot.z,
                pointerEvents: dist >= 2 ? "none" : "auto",
                transition: reducedMotion ? "opacity 200ms" : `transform ${DURATION}ms ${EASE}, opacity ${DURATION}ms ${EASE}`,
              }}
              onPointerEnter={() => pause("pointer")}
              onPointerMove={(e) => {
                // only react to REAL mouse movement – when a card slides under a
                // resting cursor the coordinates stay the same, so it is ignored
                if (isCenter) { hoverTarget.current = null; return; }
                const last = lastHoverPos.current;
                if (last && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 10) return;
                lastHoverPos.current = { x: e.clientX, y: e.clientY };
                hoverTarget.current = index;
                window.clearTimeout(intentTimer.current);
                intentTimer.current = window.setTimeout(chaseHover, 120);
              }}
            >
              {/* image area */}
              <div className={`relative flex-[0_0_53%] overflow-hidden bg-gradient-to-br ${card.art}`}>
                <img
                  src={cardImages[index]}
                  alt={card.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-[1] h-2/5 bg-gradient-to-b from-transparent to-[#0b0e17]" />
              </div>

              {/* text area */}
              <div className="relative z-[2] flex-1 px-[clamp(1.25rem,2.5vw,3rem)] pb-5 pt-1">
                <h3 className="cap-title mb-[.6em] font-semibold leading-snug tracking-tight text-white">{card.title}</h3>
                <p className="cap-desc leading-[1.8] text-slate-200">{card.description}</p>
              </div>

              {/* dim overlay – darkens side cards (image + text) like the reference */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 bg-[#05070d]"
                style={{
                  opacity: reducedMotion ? 0 : slot.dim,
                  transition: reducedMotion ? "none" : `opacity ${DURATION}ms ${EASE}`,
                }}
              />
            </article>
          );
        })}
      </div>

      <span className="sr-only" aria-live="polite">{isPaused ? "Carousel paused" : "Carousel playing"}{isAnimating ? ", transitioning" : ""}</span>
    </section>
  );
}
