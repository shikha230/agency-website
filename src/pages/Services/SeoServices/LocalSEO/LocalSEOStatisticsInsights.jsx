import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Clock3,
  ListChecks,
  MapPin,
  Search,
  Store,
  Timer,
  UsersRound,
} from "lucide-react";

const AUTOPLAY_MS = 5000;
const sourceUrl = "https://www.brightlocal.com/research/consumer-search-behavior-speed/";

const statistics = [
  {
    value: "84%",
    badge: "LOCAL SEARCH ACTIVITY",
    title: "Consumers are searching locally",
    description: "of consumers have searched online for a local business in the last three months.",
    icon: Search,
  },
  {
    value: "75%",
    badge: "FAST DECISIONS",
    title: "Local decisions happen quickly",
    description: "of consumers take less than 30 minutes to decide which business they want to use.",
    icon: Clock3,
  },
  {
    value: "28%",
    badge: "UNDER FIVE MINUTES",
    title: "Some decisions take minutes",
    description: "of consumers make that decision in under five minutes.",
    icon: Timer,
  },
  {
    value: "72%",
    badge: "SHORTLIST SIZE",
    title: "Customers compare few businesses",
    description: "of consumers look at three or fewer businesses before making a decision.",
    icon: ListChecks,
  },
  {
    value: "1%",
    badge: "EXTENDED COMPARISON",
    title: "Few search beyond ten options",
    description: "of consumers look at more than ten businesses before making a decision.",
    icon: UsersRound,
  },
  {
    value: "91%",
    badge: "READY TO ACT",
    title: "High-intent customers move fast",
    description: "of consumers ready to contact or visit a business decide in less than an hour.",
    icon: Store,
  },
  {
    value: "87%",
    badge: "BUSINESS DETAILS",
    title: "Searchers quickly check key details",
    description: "of consumers checking details of a specific business decide in less than an hour.",
    icon: MapPin,
  },
];

function ResultCard({ item, index, direction, reducedMotion }) {
  const Icon = item.icon;

  return (
    <motion.article
      key={item.value}
      initial={reducedMotion ? false : { opacity: 0, x: direction * 56 }}
      animate={{ opacity: 1, x: 0 }}
      exit={reducedMotion ? undefined : { opacity: 0, x: direction * -56 }}
      transition={{ duration: reducedMotion ? 0 : 0.58, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 grid overflow-hidden rounded-[26px] border border-blue-100/15 bg-[#080e19] shadow-[0_28px_90px_rgba(0,0,0,0.42)] sm:grid-cols-[0.82fr_1.18fr]"
      aria-label={`Statistic ${index + 1} of ${statistics.length}: ${item.value}`}
    >
      <div className="relative flex min-h-[145px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#102746] via-[#0a1729] to-[#070d18] sm:min-h-0">
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,.07)_1px,transparent_1px)] bg-[size:32px_32px]" />
        <div aria-hidden="true" className="absolute size-48 rounded-full border border-cyan-200/10" />
        <div aria-hidden="true" className="absolute size-36 rounded-full border border-cyan-200/[0.12]" />
        <div aria-hidden="true" className="absolute size-24 rounded-full bg-cyan-400/[0.12] blur-3xl" />
        <span className="relative grid size-20 place-items-center rounded-[24px] border border-cyan-100/20 bg-[#071321]/80 text-cyan-100 shadow-[0_0_55px_rgba(34,211,238,0.17)] sm:size-24">
          <Icon aria-hidden="true" className="size-10 sm:size-12" strokeWidth={1.4} />
        </span>
        <span className="absolute bottom-4 left-5 font-mono text-[10px] tracking-[0.22em] text-cyan-100/65">
          LOCAL INSIGHT {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="relative flex min-w-0 flex-col justify-center p-6 sm:p-8 lg:p-10">
        <span className="mb-5 w-fit rounded-full border border-cyan-200/20 bg-cyan-200/[0.06] px-3 py-1.5 text-[9px] font-semibold tracking-[0.19em] text-cyan-100/85">
          {item.badge}
        </span>
        <p className="text-[clamp(3.5rem,8vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.075em] text-white">
          {item.value}
        </p>
        <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">
          {item.title}
        </h3>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
          {item.description}
        </p>
        <a
          href={sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex w-fit items-center gap-2 text-[11px] font-medium text-cyan-200/80 underline decoration-cyan-200/30 underline-offset-4 transition-colors hover:text-white"
        >
          Source: BrightLocal <span aria-hidden="true">?</span>
        </a>
      </div>
    </motion.article>
  );
}

export default function LocalSEOStatisticsInsights() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const timerRef = useRef(null);
  const startedAtRef = useRef(0);
  const remainingRef = useRef(AUTOPLAY_MS);
  const activeItem = statistics[activeIndex];

  useEffect(() => {
    if (paused || reducedMotion) return undefined;

    const delay = remainingRef.current;
    startedAtRef.current = Date.now();
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      remainingRef.current = AUTOPLAY_MS;
      setDirection(1);
      setActiveIndex((current) => (current + 1) % statistics.length);
    }, delay);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        remainingRef.current = Math.max(0, delay - (Date.now() - startedAtRef.current));
        timerRef.current = null;
      }
    };
  }, [activeIndex, paused, reducedMotion]);

  const goTo = (nextIndex, nextDirection) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    remainingRef.current = AUTOPLAY_MS;
    setDirection(nextDirection);
    setActiveIndex((nextIndex + statistics.length) % statistics.length);
  };

  const resumeIfFocusLeaves = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
  };

  return (
    <section
      className="relative isolate overflow-hidden border-y border-white/[0.08] bg-[#02040a] py-16 text-white sm:py-20 lg:py-24"
      aria-labelledby="local-seo-statistics-title"
    >
      <style>{`
        @keyframes localSeoStatisticsProgress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-0 size-[28rem] rounded-full bg-blue-600/[0.08] blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <header className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">LOCAL SEO INSIGHTS</p>
          <h2 id="local-seo-statistics-title" className="text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Local SEO Statistics &amp; Insights
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            BrightLocal research shows how quickly consumers search for, compare and choose local businesses. These findings underline the value of being visible when nearby customers are ready to act.
          </p>
        </header>

        <div
          className="mx-auto max-w-5xl"
          role="region"
          aria-roledescription="carousel"
          aria-label="BrightLocal local search statistics"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={resumeIfFocusLeaves}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") goTo(activeIndex + 1, 1);
            if (event.key === "ArrowLeft") goTo(activeIndex - 1, -1);
          }}
        >
          <div className="relative h-[510px] sm:h-[420px] lg:h-[400px]">
            <AnimatePresence mode="sync" initial={false}>
              <ResultCard
                key={activeItem.value}
                item={activeItem}
                index={activeIndex}
                direction={direction}
                reducedMotion={reducedMotion}
              />
            </AnimatePresence>
          </div>

          <div className="mt-5 h-1 overflow-hidden rounded-full bg-white/[0.1]" aria-hidden="true">
            <div
              key={`progress-${activeIndex}`}
              className="h-full origin-left rounded-full bg-gradient-to-r from-blue-400 to-cyan-300"
              style={{
                animation: reducedMotion ? "none" : `localSeoStatisticsProgress ${AUTOPLAY_MS}ms linear forwards`,
                animationPlayState: paused ? "paused" : "running",
              }}
            />
          </div>

          <div className="mt-5 flex items-center justify-between gap-4">
            <p className="font-mono text-xs tracking-[0.16em] text-slate-400" aria-live="polite">
              {String(activeIndex + 1).padStart(2, "0")} <span className="text-slate-600">/ {String(statistics.length).padStart(2, "0")}</span>
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous statistic"
                onClick={() => goTo(activeIndex - 1, -1)}
                className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white transition hover:border-cyan-200/40 hover:bg-cyan-200/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <span aria-hidden="true">?</span>
              </button>
              <button
                type="button"
                aria-label="Next statistic"
                onClick={() => goTo(activeIndex + 1, 1)}
                className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white transition hover:border-cyan-200/40 hover:bg-cyan-200/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <span aria-hidden="true">?</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}