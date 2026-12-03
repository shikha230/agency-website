import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  BarChart3,
  Compass,
  FileSearch,
  Map,
  Rocket,
  TrendingUp,
} from "lucide-react";
import step1Image from "../../../assets/how-we-work/step-1-discover.jpg";
import step2Image from "../../../assets/how-we-work/step-2-research.jpg";
import step3Image from "../../../assets/how-we-work/step-3-plan.jpg";
import step4Image from "../../../assets/how-we-work/step-4-execute.jpg";
import step5Image from "../../../assets/how-we-work/step-5-monitor.jpg";
import step6Image from "../../../assets/how-we-work/step-6-grow.jpg";

const steps = [
  {
    number: "01",
    label: "Step 1",
    title: "Discover & Understand",
    description:
      "In this step we get to know your business, including your competition, services, audience and business priorities.",
    image: step1Image,
    icon: Compass,
  },
  {
    number: "02",
    label: "Step 2",
    title: "Research & Analyze",
    description:
      "We look at the market, your competitors, search engine demand and your existing digital performance.",
    image: step2Image,
    icon: FileSearch,
  },
  {
    number: "03",
    label: "Step 3",
    title: "Plan & Strategies",
    description:
      "With your priorities in mind, we create a detailed, time-based plan outlining recommended activities and goals.",
    image: step3Image,
    icon: Map,
  },
  {
    number: "04",
    label: "Step 4",
    title: "Execute & Implement",
    description:
      "We do what’s agreed upon, whether that’s building and customizing software, improving your existing site, or doing marketing activities.",
    image: step4Image,
    icon: Rocket,
  },
  {
    number: "05",
    label: "Step 5",
    title: "Monitor & Optimize",
    description:
      "We look at the data and evaluate the impact of our work.",
    image: step5Image,
    icon: BarChart3,
  },
  {
    number: "06",
    label: "Step 6",
    title: "Report & Grow",
    description:
      "We explain our findings and plan the next steps to ensure continual progress.",
    image: step6Image,
    icon: TrendingUp,
  },
];

export default function HowWeWorkSection() {
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMerged, setIsMerged] = useState(false);

  const { scrollY } = useScroll();
  const rawProgress = useMotionValue(0);

  const smoothProgress = useSpring(rawProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  // Compute exact 0..1 progress directly from each card's position relative to its sticky target
  // so the image rotation, active card highlight, and neon lines stay 100% in sync.
  const syncWithCards = useCallback(() => {
    const cards = cardRefs.current;
    if (!cards.length) return;

    const totalTransitions = steps.length - 1;
    let total = 0;

    for (let i = 1; i < steps.length; i += 1) {
      const el = cards[i];
      if (!el) continue;

      const stickyTop = 104 + i * 12;
      const startLine = Math.max(stickyTop + 260, window.innerHeight * 0.62);
      const rectTop = el.getBoundingClientRect().top;

      // 0 while card is below startLine, 1 once card reaches its sticky position
      const cardProgress = Math.min(
        1,
        Math.max(0, (startLine - rectTop) / (startLine - stickyTop))
      );
      total += cardProgress;
    }

    rawProgress.set(total / totalTransitions);
  }, [rawProgress]);

  useEffect(() => {
    syncWithCards();
    window.addEventListener("resize", syncWithCards);
    return () => window.removeEventListener("resize", syncWithCards);
  }, [syncWithCards]);

  useMotionValueEvent(scrollY, "change", syncWithCards);

  // Complete 90°-per-step clockwise rotation of the outer frame (0° -> 90° -> 180° -> 270° -> 360° -> 450°)
  // while the inner images counter-rotate identically so the image itself stays upright and stable.
  const boxRotate = useTransform(
    smoothProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    [0, 90, 180, 270, 360, 450]
  );
  const innerCounterRotate = useTransform(
    smoothProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    [0, -90, -180, -270, -360, -450]
  );
  const boxScale = useTransform(
    smoothProgress,
    [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
    [1, 0.76, 1, 0.76, 1, 0.76, 1, 0.76, 1, 0.76, 1]
  );

  // Top neon line grows downward (0% -> 50%), Bottom neon line grows upward (0% -> 50%)
  const halfScale = useTransform(smoothProgress, [0, 0.96], [0, 1]);
  const topTipY = useTransform(smoothProgress, [0, 0.96], ["0%", "100%"]);
  const bottomTipY = useTransform(smoothProgress, [0, 0.96], ["0%", "100%"]);

  // Drive activeIndex from smoothProgress so the image crossfade aligns with the 45° midpoint
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const clamped = Math.min(1, Math.max(0, latest));
    const nextIdx = Math.min(
      steps.length - 1,
      Math.max(0, Math.round(clamped * (steps.length - 1)))
    );
    setActiveIndex(nextIdx);
    setIsMerged(clamped >= 0.95);
  });

  const activeStep = steps[activeIndex];

  return (
    <section
      id="how-we-work"
      className="relative overflow-x-clip bg-[#02040a] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-10 lg:py-28"
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-80 w-[min(90vw,780px)] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.header
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-16 max-w-3xl text-center lg:mb-20"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.42em] text-blue-400">
            H O W &nbsp; W E &nbsp; W O R K
          </p>
          <h2 className="text-3xl font-medium leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Our Approach &amp;{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Working Process
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            To achieve your goals, we align marketing efforts and software
            development with your overall business strategies.
          </p>
        </motion.header>

        {/* Main 3-Column Layout */}
        <div className="relative grid grid-cols-[24px_minmax(0,1fr)] gap-4 sm:gap-6 lg:grid-cols-[minmax(0,0.8fr)_56px_minmax(0,1.2fr)] lg:gap-8">
          {/* Left Column (Desktop): Sticky Rotating Box with Stable Inner Images */}
          <div className="hidden lg:block">
            <div className="sticky top-28 flex flex-col items-center justify-center py-4">
              <motion.div
                style={{ rotate: boxRotate, scale: boxScale }}
                className="relative aspect-square w-full max-w-[330px] overflow-hidden rounded-2xl border border-white/15 bg-[#071124] shadow-[0_24px_60px_rgba(2,6,23,0.85)]"
              >
                <motion.div
                  style={{ rotate: innerCounterRotate }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  {steps.map((step, idx) => (
                    <img
                      key={step.number}
                      src={step.image}
                      alt={step.title}
                      className={`absolute h-[145%] w-[145%] max-w-none object-cover transition-opacity duration-500 ${
                        activeIndex === idx ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))}
                </motion.div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#02040a]/60 via-transparent to-transparent"
                />
              </motion.div>

              <div className="mt-6 flex items-center gap-3 rounded-full border border-blue-500/30 bg-blue-950/40 px-4 py-2 backdrop-blur-md">
                <span className="text-xs font-bold tracking-wider text-cyan-300">
                  {activeStep.label.toUpperCase()}
                </span>
                <span className="h-3 w-px bg-white/20" />
                <span className="text-xs font-medium text-slate-200">
                  {activeStep.title}
                </span>
              </div>
            </div>
          </div>

          {/* Center Column: Sticky Dual Scroll-Synced Neon Light Track */}
          <div aria-hidden="true" className="pointer-events-none relative">
            <div className="sticky top-28 mx-auto flex h-[420px] w-full justify-center sm:h-[460px]">
              <div className="relative h-full w-[2px] bg-white/10">
                {/* Top Half Track (Top -> Center) */}
                <div className="absolute left-0 right-0 top-0 h-1/2 overflow-visible">
                  <motion.div
                    style={{ scaleY: halfScale }}
                    className="h-full w-full origin-top rounded-full bg-gradient-to-b from-blue-600 via-blue-400 to-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.85),0_0_28px_rgba(37,99,235,0.65)]"
                  />
                  {/* Leading Tip Dot moving downward */}
                  <motion.span
                    style={{ top: topTipY, opacity: isMerged ? 0 : 1 }}
                    className="absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_14px_#22d3ee,0_0_28px_#3b82f6] transition-opacity duration-300"
                  />
                </div>

                {/* Bottom Half Track (Bottom -> Center) */}
                <div className="absolute bottom-0 left-0 right-0 h-1/2 overflow-visible">
                  <motion.div
                    style={{ scaleY: halfScale }}
                    className="h-full w-full origin-bottom rounded-full bg-gradient-to-t from-blue-600 via-blue-400 to-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.85),0_0_28px_rgba(37,99,235,0.65)]"
                  />
                  {/* Leading Tip Dot moving upward */}
                  <motion.span
                    style={{ bottom: bottomTipY, opacity: isMerged ? 0 : 1 }}
                    className="absolute left-1/2 h-3 w-3 -translate-x-1/2 translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_14px_#22d3ee,0_0_28px_#3b82f6] transition-opacity duration-300"
                  />
                </div>

                {/* Unified Continuous Neon Light Overlay when both lines merge at Step 6 */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: isMerged ? 1 : 0,
                    scaleX: isMerged ? 1.5 : 1,
                  }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 rounded-full bg-gradient-to-b from-blue-500 via-cyan-300 to-blue-500 shadow-[0_0_22px_rgba(34,211,238,0.95),0_0_48px_rgba(59,130,246,0.85)]"
                />

                {/* Center Merge Flash Node */}
                <motion.span
                  initial={false}
                  animate={{
                    scale: isMerged ? [1, 1.8, 1.15] : 0,
                    opacity: isMerged ? 1 : 0,
                  }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                  className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_20px_#22d3ee,0_0_42px_#3b82f6]"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Serviots-Style Sticky Stacking Cards */}
          <div className="space-y-14 pb-20 sm:space-y-16">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = activeIndex === index;
              const isFinalMerged = index === steps.length - 1 && isMerged;

              return (
                <article
                  key={step.number}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  style={{
                    position: "sticky",
                    top: `${104 + index * 12}px`,
                    zIndex: index + 1,
                  }}
                  className={`min-h-[190px] rounded-2xl border p-6 shadow-[0_-16px_40px_rgba(2,4,10,0.92)] transition-colors duration-300 sm:min-h-[210px] sm:p-8 ${
                    isFinalMerged
                      ? "border-cyan-400/75 bg-gradient-to-br from-[#081736] via-[#061128] to-[#082032] shadow-[0_-12px_40px_rgba(2,4,10,0.92),0_0_36px_rgba(34,211,238,0.18)]"
                      : isActive
                        ? "border-blue-500/55 bg-[#060f22]"
                        : "border-white/12 bg-[#040914]"
                  }`}
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-7">
                    {/* Left Number & Step Label (Serviots Style) */}
                    <div className="flex shrink-0 items-center justify-between sm:flex-col sm:items-start sm:gap-2">
                      <span
                        className={`text-3xl font-light tracking-tight sm:text-4xl ${
                          isFinalMerged
                            ? "text-cyan-300"
                            : isActive
                              ? "text-blue-400"
                              : "text-blue-400/80"
                        }`}
                      >
                        {step.number}
                      </span>
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                          isFinalMerged
                            ? "bg-cyan-400/20 text-cyan-300 ring-1 ring-cyan-400/50"
                            : isActive
                              ? "bg-blue-500/20 text-blue-300 ring-1 ring-blue-400/40"
                              : "bg-white/5 text-slate-400"
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-xl font-medium tracking-tight text-white sm:text-2xl">
                          {step.number}.{step.title}
                        </h3>
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                            isFinalMerged
                              ? "bg-cyan-400/20 text-cyan-300"
                              : isActive
                                ? "bg-blue-600/25 text-blue-300"
                                : "bg-white/5 text-slate-400"
                          }`}
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.7} />
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
