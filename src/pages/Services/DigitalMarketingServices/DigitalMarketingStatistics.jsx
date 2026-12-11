import { useEffect, useMemo, useRef, useState } from "react";

const statistics = [
  {
    number: "AI",
    unit: "ADOPTION",
    title: "AI Adoption in Marketing",
    description:
      "Marketers are increasingly bringing artificial intelligence into their daily activities, using it for content creation, advertising optimization, and more efficient marketing workflows.",
    theme: "from-violet-500/30 via-indigo-500/10 to-slate-950",
    accent: "#a99bff",
    visual: "ai",
  },
  {
    number: "1:1",
    unit: "EXPERIENCES",
    title: "Personalized Marketing Statistics",
    description:
      "Personalized and segmented experiences help marketers generate leads and purchases progressively, highlighting the value of relevant, audience-focused marketing.",
    theme: "from-fuchsia-500/25 via-purple-500/10 to-slate-950",
    accent: "#e4a2ff",
    visual: "personal",
  },
  {
    number: "$294.6B",
    unit: "US INTERNET AD REVENUE · 2025",
    title: "Digital Advertising Growth",
    description:
      "US internet advertising revenue reached $294.6 billion in 2025, an increase of 13.9% year-on-year, reflecting continued investment in digital advertising.",
    highlight: "+13.9%",
    highlightLabel: "year-on-year growth",
    theme: "from-cyan-400/25 via-blue-500/10 to-slate-950",
    accent: "#7dd3fc",
    visual: "growth",
  },
  {
    number: "47.38%",
    unit: "MARKETING PROFESSIONALS",
    title: "Marketing Automation Trends",
    description:
      "47.38% of marketing professionals identified leveraging automation as a leading marketing trend, demonstrating the growing importance of streamlined workflows and efficient campaign management.",
    source: {
      label: "HubSpot – Marketing Trends",
      href: "https://blog.hubspot.com/marketing/hubspot-blog-marketing-industry-trends-report",
    },
    theme: "from-amber-400/25 via-orange-500/10 to-slate-950",
    accent: "#fbbf73",
    visual: "automation",
  },
  {
    number: "91%",
    unit: "OF BUSINESSES",
    title: "Video Marketing Statistics",
    description:
      "91% of businesses use video as a marketing tool, while 93% of video marketers consider it an important part of their overall marketing strategy.",
    highlight: "93%",
    highlightLabel: "say video is important",
    source: {
      label: "Wyzowl – Video Marketing Statistics",
      href: "https://wyzowl.com/video-marketing-statistics/",
    },
    theme: "from-rose-400/25 via-pink-500/10 to-slate-950",
    accent: "#fda4af",
    visual: "video",
  },
  {
    number: "63%",
    unit: "OF VIDEO CREATORS",
    title: "AI-Powered Video Marketing",
    description:
      "63% of video creators have adopted AI tools in their daily operations to create or edit marketing videos, up from 51% in 2025, showing how AI is influencing modern content production.",
    source: {
      label: "Wyzowl – Video Marketing Statistics",
      href: "https://wyzowl.com/video-marketing-statistics/",
    },
    theme: "from-emerald-400/25 via-teal-500/10 to-slate-950",
    accent: "#6ee7b7",
    visual: "video-ai",
  },
  {
    number: "40.60%",
    unit: "MARKETING PROFESSIONALS",
    title: "SEO and AI Search Trends",
    description:
      "40.60% of marketing professionals identified updating SEO strategies to adapt to changing search behaviour as a leading marketing trend, highlighting the importance of evolving search optimization practices.",
    source: {
      label: "HubSpot – Marketing Trends",
      href: "https://blog.hubspot.com/marketing/hubspot-blog-marketing-industry-trends-report",
    },
    theme: "from-sky-400/25 via-indigo-500/10 to-slate-950",
    accent: "#93c5fd",
    visual: "search",
  },
  {
    number: "93.8%",
    unit: "MARKETING PROFESSIONALS",
    title: "Lead Generation and Quality",
    description:
      "93.8% of marketing professionals said their lead quality improved over the previous year, emphasizing the importance of targeted campaigns and customer-focused marketing strategies.",
    source: {
      label: "HubSpot – Marketing Trends",
      href: "https://blog.hubspot.com/marketing/hubspot-blog-marketing-industry-trends-report",
    },
    theme: "from-lime-400/25 via-green-500/10 to-slate-950",
    accent: "#bef264",
    visual: "leads",
  },
];

function getOffset(index, activeIndex, total) {
  let offset = index - activeIndex;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

function CardArtwork({ type, accent }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute -right-12 -top-16 h-56 w-56 rounded-full blur-3xl opacity-20"
        style={{ backgroundColor: accent }}
      />
      <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.18)_1px,transparent_1px)] [background-size:32px_32px]" />

      {type === "growth" && (
        <svg viewBox="0 0 320 180" className="absolute inset-x-0 bottom-0 h-44 w-full opacity-70" fill="none">
          <path d="M0 150 45 132 88 140 130 92 172 105 215 55 260 66 320 12" stroke={accent} strokeWidth="3" />
          <path d="M0 150 45 132 88 140 130 92 172 105 215 55 260 66 320 12V180H0Z" fill={accent} fillOpacity=".12" />
          {[45, 88, 130, 172, 215, 260].map((x, i) => (
            <circle key={x} cx={x} cy={[132, 140, 92, 105, 55, 66][i]} r="4" fill={accent} />
          ))}
        </svg>
      )}

      {type === "ai" && (
        <div className="absolute right-8 top-12 grid h-40 w-40 place-items-center rounded-full border border-white/15">
          <div className="grid h-28 w-28 place-items-center rounded-full border border-white/20">
            <div className="grid h-16 w-16 place-items-center rounded-2xl border border-white/30 text-3xl font-semibold" style={{ color: accent }}>AI</div>
          </div>
        </div>
      )}

      {type === "personal" && (
        <div className="absolute right-8 top-14 flex -space-x-5">
          {[0, 1, 2].map((n) => (
            <div key={n} className="grid h-16 w-16 place-items-center rounded-full border border-white/25 bg-white/10 text-xl text-white/80" style={{ transform: `translateY(${n % 2 ? 18 : 0}px)` }}>
              {["A", "B", "C"][n]}
            </div>
          ))}
        </div>
      )}

      {type === "automation" && (
        <div className="absolute right-8 top-12 flex items-center gap-2 opacity-70">
          {[0, 1, 2].map((n) => <span key={n} className="h-12 w-12 rounded-xl border border-white/30 bg-white/10" />)}
        </div>
      )}

      {type === "video" && (
        <div className="absolute right-9 top-12 grid h-28 w-40 place-items-center rounded-2xl border border-white/25 bg-white/10">
          <span className="ml-2 h-0 w-0 border-y-[18px] border-y-transparent border-l-[27px]" style={{ borderLeftColor: accent }} />
        </div>
      )}

      {type === "video-ai" && (
        <div className="absolute right-8 top-12 flex h-28 items-center gap-2">
          <span className="h-14 w-2 rounded-full" style={{ backgroundColor: accent, opacity: .35 }} />
          <span className="h-24 w-2 rounded-full" style={{ backgroundColor: accent, opacity: .7 }} />
          <span className="h-10 w-2 rounded-full" style={{ backgroundColor: accent, opacity: .5 }} />
          <span className="h-20 w-2 rounded-full" style={{ backgroundColor: accent, opacity: .8 }} />
          <span className="h-12 w-2 rounded-full" style={{ backgroundColor: accent, opacity: .4 }} />
        </div>
      )}

      {type === "search" && (
        <div className="absolute right-10 top-12 h-28 w-28 rounded-full border-2 border-white/20">
          <div className="absolute left-5 top-5 h-16 w-16 rounded-full border-2" style={{ borderColor: accent }} />
          <div className="absolute -bottom-3 -right-4 h-10 w-2 rotate-[-45deg] rounded-full" style={{ backgroundColor: accent }} />
        </div>
      )}

      {type === "leads" && (
        <div className="absolute right-8 top-12 flex items-end gap-2">
          {[35, 58, 78, 100].map((height, i) => (
            <span key={height} className="w-7 rounded-t-md" style={{ height, backgroundColor: accent, opacity: .25 + i * .16 }} />
          ))}
        </div>
      )}
    </div>
  );
}

/*
  Layout (reference image jaisa):
  - Center card sabse bada (scale 1)
  - Side cards step by step chhote hote hain: 0.75 -> 0.6 -> 0.5
  - X_STEPS = center se doori (card width ke multiple me)
  - Last slot (index 4) hidden cards ke liye hai, wo last visible card ke peeche hi rehta hai
*/
const SCALES = [1, 0.75, 0.6, 0.5, 0.5];
const X_STEPS = [0, 0.75, 1.2, 1.5, 1.5];
const BRIGHTNESS = [1, 0.88, 0.76, 0.64, 0.64];

export default function DigitalMarketingStatistics() {
  const total = statistics.length;
  const [nav, setNav] = useState({ active: 0, prev: 0 });
  const [paused, setPaused] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window === "undefined" ? 1280 : window.innerWidth
  );
  const touchStartX = useRef(null);
  const activeIndex = nav.active;

  useEffect(() => {
    const touchMedia = window.matchMedia("(hover: none), (pointer: coarse)");
    const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateTouch = () => setIsTouch(touchMedia.matches);
    const updateMotion = () => setReducedMotion(motionMedia.matches);
    const updateViewport = () => setViewportWidth(window.innerWidth);

    updateTouch();
    updateMotion();
    updateViewport();
    touchMedia.addEventListener?.("change", updateTouch);
    motionMedia.addEventListener?.("change", updateMotion);
    window.addEventListener("resize", updateViewport, { passive: true });

    return () => {
      touchMedia.removeEventListener?.("change", updateTouch);
      motionMedia.removeEventListener?.("change", updateMotion);
      window.removeEventListener("resize", updateViewport);
    };
  }, []);

  // Arrows / dots / swipe sab yahi functions use karte hain
  const go = (direction) =>
    setNav((n) => ({
      prev: n.active,
      active: (n.active + direction + total) % total,
    }));

  const goTo = (index) =>
    setNav((n) => (n.active === index ? n : { prev: n.active, active: index }));

  // Autoplay (hover par pause, touch device par off)
  useEffect(() => {
    if (paused || reducedMotion || isTouch) return undefined;
    const interval = window.setInterval(() => {
      setNav((n) => ({ prev: n.active, active: (n.active + 1) % total }));
    }, 3600);
    return () => window.clearInterval(interval);
  }, [paused, reducedMotion, isTouch, total]);

  // Screen size ke hisaab se kitne cards dikhane hain
  const visibleRange = viewportWidth < 640 ? 1 : viewportWidth < 1024 ? 2 : 3;
  const cardWidth = viewportWidth < 640 ? 260 : viewportWidth < 1024 ? 300 : 310;
  const spread = Math.min(1, Math.max(0.55, viewportWidth / 1280));

  const cards = useMemo(
    () =>
      statistics.map((item, index) => ({
        ...item,
        index,
        offset: getOffset(index, activeIndex, total),
      })),
    [activeIndex, total]
  );

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") go(-1);
    if (event.key === "ArrowRight") go(1);
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const diff = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 45) go(diff < 0 ? 1 : -1);
    touchStartX.current = null;
  };

  const arrowClass =
    "absolute top-1/2 z-[60] grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-white/15 text-white shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 sm:h-14 sm:w-14";

  return (
    <section
      aria-labelledby="digital-marketing-statistics-title"
      className="w-full overflow-hidden bg-[#0b0d13] px-4 py-20 text-white sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px]">
        <header className="mx-auto mb-12 max-w-[900px] text-center lg:mb-16">
          <p className="mb-4 text-[11px] font-semibold tracking-[0.38em] text-violet-300">
            S T A T I S T I C S
          </p>
          <h2
            id="digital-marketing-statistics-title"
            className="text-balance text-[clamp(30px,4.2vw,52px)] font-semibold leading-[1.12] tracking-[-0.045em]"
          >
            Key Statistics Related to Digital Marketing
          </h2>
          <p className="mx-auto mt-5 max-w-[820px] text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
            Digital marketing is evolving rapidly as artificial intelligence,
            changing consumer behaviour and emerging technologies reshape how
            businesses connect with customers. From AI-powered campaigns and
            personalized experiences to video marketing and online advertising,
            these statistics highlight the latest industry developments, market
            growth and opportunities shaping the digital marketing landscape.
          </p>
        </header>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Digital marketing statistics"
          className="relative mx-auto h-[490px] w-full max-w-[1240px] sm:h-[540px] lg:h-[570px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Active card ke peeche glow */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[85px] transition-colors duration-700"
            style={{ backgroundColor: statistics[activeIndex].accent }}
          />

          {/* Left arrow */}
          <button
            type="button"
            aria-label="Previous statistic"
            onClick={() => go(-1)}
            className={`${arrowClass} left-0 sm:left-2`}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 5 8 12l7 7" />
            </svg>
          </button>

          {/* Right arrow */}
          <button
            type="button"
            aria-label="Next statistic"
            onClick={() => go(1)}
            className={`${arrowClass} right-0 sm:right-2`}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 5 7 7-7 7" />
            </svg>
          </button>

          {cards.map((card) => {
            const {
              offset, index, title, number, unit, description,
              accent, theme, highlight, highlightLabel, source, visual,
            } = card;

            const distance = Math.abs(offset);
            const isActive = offset === 0;
            const isVisible = distance <= visibleRange;
            const slot = Math.min(distance, visibleRange + 1);
            const side = offset < 0 ? -1 : 1;

            const x = side * X_STEPS[slot] * cardWidth * spread;
            const scale = SCALES[slot];
            const opacity = isVisible ? 1 : 0;
            const brightness = BRIGHTNESS[slot];

            // Loop wrap fix:
            // Jab card ek side ke end se doosri side par jaata hai, wo beech me
            // ud kar na jaye. Isliye wo pehle fade out hota hai, chupke se jump
            // karta hai, phir doosri side se fade in hota hai.
            const prevOffset = getOffset(index, nav.prev, total);
            const prevDistance = Math.abs(prevOffset);
            const wrapped = Math.abs(offset - prevOffset) > total / 2;
            const touchesHidden = prevDistance > visibleRange || distance > visibleRange;
            const teleport = wrapped && touchesHidden;

            let transition;
            if (teleport) {
              if (reducedMotion) {
                transition = "none";
              } else if (prevDistance > visibleRange && distance <= visibleRange) {
                // hidden -> visible (entering)
                transition =
                  "transform 0s linear 300ms, opacity 400ms ease 300ms, filter 400ms ease 300ms";
              } else if (prevDistance <= visibleRange && distance > visibleRange) {
                // visible -> hidden (leaving)
                transition =
                  "opacity 300ms ease, filter 300ms ease, transform 0s linear 300ms";
              } else {
                transition = "none";
              }
            }

            return (
              <div
                key={title}
                role="button"
                tabIndex={isVisible ? 0 : -1}
                aria-hidden={!isVisible}
                aria-label={`Show statistic: ${title}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => goTo(index)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    goTo(index);
                  }
                }}
                className={`absolute left-1/2 top-1/2 h-[390px] w-[260px] cursor-pointer overflow-hidden rounded-[22px] border text-left outline-none transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(.22,.7,.25,1)] focus-visible:ring-2 focus-visible:ring-violet-300 motion-reduce:transition-none sm:h-[430px] sm:w-[300px] lg:h-[450px] lg:w-[310px] ${
                  isActive
                    ? "border-white/50 shadow-[0_28px_80px_rgba(0,0,0,0.6)]"
                    : "border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.48)]"
                }`}
                style={{
                  zIndex: 50 - distance,
                  opacity,
                  filter: `brightness(${brightness})`,
                  transition,
                  transform: `translate(-50%, -50%) translateX(${x}px) scale(${scale})`,
                  pointerEvents: isVisible ? "auto" : "none",
                  background:
                    "linear-gradient(155deg, rgba(25,28,43,.96), rgba(10,12,19,.98))",
                }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${theme}`} />
                <CardArtwork type={visual} accent={accent} />

                <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-white/20 bg-black/20 px-3 py-1 text-[9px] font-semibold tracking-[0.22em] text-white/75 backdrop-blur-sm">
                      STATISTIC {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: accent, boxShadow: `0 0 16px ${accent}` }}
                    />
                  </div>

                  <div className="mt-auto">
                    <p className="mb-2 text-[10px] font-semibold tracking-[0.18em]" style={{ color: accent }}>
                      {unit}
                    </p>
                    <p className="break-words text-[clamp(32px,5vw,48px)] font-semibold leading-none tracking-[-0.055em] text-white">
                      {number}
                    </p>
                    {highlight && (
                      <p className="mt-2 text-sm font-semibold" style={{ color: accent }}>
                        {highlight}{" "}
                        <span className="font-normal text-white/60">{highlightLabel}</span>
                      </p>
                    )}
                    <h3 className="mt-4 text-lg font-semibold leading-snug text-white sm:text-xl">
                      {title}
                    </h3>
                    <p className="mt-3 line-clamp-4 text-xs leading-[1.7] text-slate-300 sm:text-[13px]">
                      {description}
                    </p>
                    {source && (
                      <a
                        href={source.href}
                        target="_blank"
                        rel="noreferrer"
                        tabIndex={isActive ? 0 : -1}
                        onClick={(event) => event.stopPropagation()}
                        className="mt-3 inline-flex text-[10px] font-medium text-white/65 underline decoration-white/30 underline-offset-4 transition hover:text-white"
                      >
                        Source: {source.label}
                      </a>
                    )}
                  </div>
                </div>

                {isActive && (
                  <span
                    className="pointer-events-none absolute inset-0 rounded-[22px] ring-1 ring-inset"
                    style={{ "--tw-ring-color": `${accent}88` }}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Dots */}
        <div className="mt-2 flex items-center justify-center gap-2" aria-label="Choose a statistic">
          {statistics.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Go to statistic ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === index ? "w-8 bg-violet-300" : "w-1.5 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
        <p className="mt-4 text-center text-[11px] text-slate-500">
          Arrows, swipe, ya card/dot par click karke statistics explore karein.
        </p>
      </div>
    </section>
  );
}