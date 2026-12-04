import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    role: "Enterprise Client, Logistics Sector",
    quote:
      "“Reachmest helped us turn fragmented marketing and manual ops into a scalable digital engine with clear, measurable ROI.”",
  },
  {
    id: 2,
    role: "CTO, SaaS Company",
    quote:
      "“Their engineering and growth team understood our data challenges and delivered a solution that actually performs in production.”",
  },
  {
    id: 3,
    role: "Product Head, FinTech Firm",
    quote:
      "“From strategy to deployment, Reachmest guided us at every step of our AI search and custom software transformation.”",
  },
  {
    id: 4,
    role: "VP of Growth, Healthcare Brand",
    quote:
      "“Switching to Reachmest unified our SEO, paid media, and web engineering—cutting wasted spend while doubling qualified leads.”",
  },
  {
    id: 5,
    role: "Founder, E-Commerce Platform",
    quote:
      "“Their dedicated developers integrated seamlessly with our team, shipping high-converting features faster than we thought possible.”",
  },
];

const SLOTS = {
  0: { x: 0, rot: 0, scale: 1, opacity: 1, z: 10, dim: 0 },
  1: { x: 89, rot: 32, scale: 0.913, opacity: 1, z: 5, dim: 0.5 },
  2: { x: 170, rot: 50, scale: 0.8, opacity: 0, z: 1, dim: 0.75 },
  3: { x: 240, rot: 60, scale: 0.7, opacity: 0, z: 0, dim: 0.8 },
};

const DURATION = 1000;
const AUTOPLAY_DELAY = 3500;
const EASE = "cubic-bezier(.65,0,.35,1)";

const arrowClasses =
  "group grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 p-px text-slate-100 shadow-[0_0_0_1px_rgba(60,180,240,.16)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(31,143,226,.42)] active:scale-[.94] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300";

export default function ClientsTestimonialsSection() {
  const total = testimonials.length;
  const [activeIndex, setActiveIndex] = useState(1);
  const [isPaused, setIsPaused] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const activeRef = useRef(1);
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
    if (
      reducedRef.current ||
      pausedReasons.current.size > 0 ||
      document.hidden
    ) {
      return;
    }
    autoplayTimer.current = window.setTimeout(() => {
      goToRef.current?.(activeRef.current + 1);
    }, AUTOPLAY_DELAY);
  }, [stopAutoplay]);

  const pause = useCallback(
    (reason) => {
      pausedReasons.current.add(reason);
      syncPaused();
      stopAutoplay();
      const t = resumeTimers.current.get(reason);
      if (t) window.clearTimeout(t);
      resumeTimers.current.delete(reason);
    },
    [stopAutoplay]
  );

  const resumeAfter = useCallback(
    (reason, delay = 600) => {
      const t = resumeTimers.current.get(reason);
      if (t) window.clearTimeout(t);
      resumeTimers.current.set(
        reason,
        window.setTimeout(() => {
          pausedReasons.current.delete(reason);
          resumeTimers.current.delete(reason);
          syncPaused();
          startAutoplay();
        }, delay)
      );
    },
    [startAutoplay]
  );

  const goTo = useCallback(
    (index) => {
      if (animatingRef.current) return;
      const target = ((index % total) + total) % total;
      if (target === activeRef.current) return;

      animatingRef.current = true;
      setIsAnimating(true);
      stopAutoplay();
      activeRef.current = target;
      setActiveIndex(target);

      window.clearTimeout(unlockTimer.current);
      unlockTimer.current = window.setTimeout(
        () => {
          animatingRef.current = false;
          setIsAnimating(false);
          startAutoplay();
        },
        reducedRef.current ? 200 : DURATION + 40
      );
    },
    [startAutoplay, stopAutoplay, total]
  );

  useEffect(() => {
    goToRef.current = goTo;
  }, [goTo]);

  const next = () => goTo(activeRef.current + 1);
  const prev = () => goTo(activeRef.current - 1);

  useEffect(() => {
    const timers = resumeTimers.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => {
      reducedRef.current = mq.matches;
      setReducedMotion(mq.matches);
      if (mq.matches) stopAutoplay();
      else startAutoplay();
    };
    onMotion();
    mq.addEventListener?.("change", onMotion);

    const onVisibility = () => {
      if (document.hidden) pause("hidden");
      else {
        pausedReasons.current.delete("hidden");
        syncPaused();
        startAutoplay();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          pausedReasons.current.delete("offscreen");
          syncPaused();
          startAutoplay();
        } else {
          pause("offscreen");
        }
      },
      { threshold: 0.15 }
    );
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

  const chaseHover = useCallback(() => {
    const target = hoverTarget.current;
    if (target === null || target === activeRef.current) return;
    if (animatingRef.current) {
      intentTimer.current = window.setTimeout(
        () => chaseHoverRef.current?.(),
        120
      );
      return;
    }
    goTo(target);
  }, [goTo]);

  useEffect(() => {
    chaseHoverRef.current = chaseHover;
  }, [chaseHover]);

  const leavePointer = () => {
    hoverTarget.current = null;
    lastHoverPos.current = null;
    window.clearTimeout(intentTimer.current);
    resumeAfter("pointer", 600);
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative isolate overflow-hidden bg-[#02040a] py-20 text-white sm:py-24 lg:py-28"
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
      }}
      onFocus={(e) => {
        if (e.target.matches?.(":focus-visible")) pause("focus");
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          resumeAfter("focus", 600);
        }
      }}
    >
      <style>{`
        .testi-stage{--tw:min(82vw,420px);--th:230px;height:calc(var(--th) + 2.5rem);perspective:2200px;perspective-origin:50% 50%}
        @media (min-width:640px){.testi-stage{--tw:min(54vw,520px);--th:235px}}
        @media (min-width:1100px){.testi-stage{--tw:min(38vw,560px);--th:240px}}
        .testi-card{width:var(--tw);height:var(--th)}
      `}</style>

      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-80 w-[min(90vw,780px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(28,91,174,.16),transparent_68%)]"
      />

      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
        {/* Top Header + Engaging Arrow Controls */}
        <div className="mb-4 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="inline-block text-3xl font-semibold tracking-tight text-[#4b8bf5] sm:text-4xl lg:text-[42px]">
              Clients Testimonials
              <svg
                aria-hidden="true"
                viewBox="0 0 320 14"
                fill="none"
                className="mt-1.5 h-3 w-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9.5C82 3.5 198 11.5 318 4.5"
                  stroke="#3b82f6"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </h2>
          </div>

          <div
            className="flex items-center gap-3 self-end sm:self-auto"
            onPointerEnter={() => pause("pointer")}
            onPointerLeave={leavePointer}
          >
            <button
              type="button"
              aria-label="Previous testimonial"
              className={arrowClasses}
              onClick={prev}
            >
              <span className="grid size-full place-items-center rounded-full bg-slate-950/85 backdrop-blur-xl transition-colors duration-200 group-hover:bg-gradient-to-br group-hover:from-blue-500/30 group-hover:to-cyan-400/30">
                <ArrowLeft
                  className="size-[20px] transition-transform duration-200 group-hover:-translate-x-1"
                  strokeWidth={1.8}
                />
              </span>
            </button>

            <button
              type="button"
              aria-label="Next testimonial"
              className={arrowClasses}
              onClick={next}
            >
              <span className="grid size-full place-items-center rounded-full bg-slate-950/85 backdrop-blur-xl transition-colors duration-200 group-hover:bg-gradient-to-br group-hover:from-blue-500/30 group-hover:to-cyan-400/30">
                <ArrowRight
                  className="size-[20px] transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.8}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width 3D Coverflow Stage */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Clients testimonials"
        tabIndex={0}
        className="testi-stage relative mt-4 w-full outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cyan-300"
        onPointerEnter={() => pause("pointer")}
        onPointerLeave={leavePointer}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            prev();
          }
          if (e.key === "ArrowRight") {
            e.preventDefault();
            next();
          }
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
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
              if (dx < 0) next();
              else prev();
            }
          }
          touchStart.current = null;
          resumeAfter("touch", 3000);
        }}
      >
        {testimonials.map((item, index) => {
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
              key={item.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${total}: ${item.role}`}
              aria-hidden={!isCenter}
              tabIndex={isCenter ? 0 : -1}
              onClick={!isCenter ? () => goTo(index) : undefined}
              className={`testi-card absolute left-1/2 top-1/2 flex flex-col justify-center overflow-hidden rounded-[20px] border bg-[#0b0e17] px-6 py-6 [backface-visibility:hidden] [will-change:transform,opacity] sm:px-9 sm:py-8 ${
                isCenter
                  ? "border-white/[.16] shadow-[0_24px_70px_rgba(0,0,0,.55)]"
                  : "cursor-pointer border-white/[.08] shadow-[0_18px_50px_rgba(0,0,0,.4)]"
              }`}
              style={{
                transform,
                opacity,
                zIndex: slot.z,
                pointerEvents: dist >= 2 ? "none" : "auto",
                transition: reducedMotion
                  ? "opacity 200ms"
                  : `transform ${DURATION}ms ${EASE}, opacity ${DURATION}ms ${EASE}`,
              }}
              onPointerEnter={() => pause("pointer")}
              onPointerMove={(e) => {
                if (isCenter) {
                  hoverTarget.current = null;
                  return;
                }
                const last = lastHoverPos.current;
                if (
                  last &&
                  Math.hypot(e.clientX - last.x, e.clientY - last.y) < 10
                ) {
                  return;
                }
                lastHoverPos.current = { x: e.clientX, y: e.clientY };
                hoverTarget.current = index;
                window.clearTimeout(intentTimer.current);
                intentTimer.current = window.setTimeout(chaseHover, 120);
              }}
            >
              <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                {item.role}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                {item.quote}
              </p>

              {/* Dim overlay matching ExpertiseCapabilities */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 bg-[#02040a]"
                style={{
                  opacity: reducedMotion ? 0 : slot.dim,
                  transition: reducedMotion
                    ? "none"
                    : `opacity ${DURATION}ms ${EASE}`,
                }}
              />
            </article>
          );
        })}
      </div>

      <span className="sr-only" aria-live="polite">
        {isPaused ? "Carousel paused" : "Carousel playing"}
        {isAnimating ? ", transitioning" : ""}
      </span>
    </section>
  );
}
