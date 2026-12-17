import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import step1Discover from "../../../../assets/how-we-work/step-1-discover.jpg";
import step2Research from "../../../../assets/how-we-work/step-2-research.jpg";
import step3Plan from "../../../../assets/how-we-work/step-3-plan.jpg";
import step4Execute from "../../../../assets/how-we-work/step-4-execute.jpg";
import step5Monitor from "../../../../assets/how-we-work/step-5-monitor.jpg";
import step6Grow from "../../../../assets/how-we-work/step-6-grow.jpg";
import teamCollab from "../../../../assets/image (4).jpg";
import techMarketing from "../../../../assets/image (2).jpg";

const AUTOPLAY_MS = 4600;

const reasons = [
  {
    title: "Strategies Built Around Your Business",
    description: "Every business has certain goals, target audience and requirements for being visible in the local market. We create local SEO strategies for your company depending on your services, target customers, location and environment rather than using a general checklist.",
    image: step1Discover,
    alt: "Team planning a strategy around business goals",
  },
  {
    title: "Local SEO Professionals With Experience",
    description: "Efficient local SEO marketing starts from a properly developed local SEO strategy that connects your business with your potential customers looking for certain services in your chosen location. We apply such approaches as keyword research, website optimization, Google Business Profile management and local authority building to create the successful strategy.",
    image: teamCollab,
    alt: "Local SEO professionals working together",
  },
  {
    title: "Data-Driven Decisions",
    description: "The quality of your SEO decisions will greatly depend on the information you have about your business performance and potential. We analyze your performance and use SEO software to make proper decisions.",
    image: step2Research,
    alt: "SEO performance data and research on a laptop",
  },
  {
    title: "Focus on Relevant Customers",
    description: "Local SEO ensures that your business will reach people that actually need its products or services. Our team works with your business in order to attract relevant visitors through the processes of Local SEO.",
    image: step3Plan,
    alt: "Planning to reach relevant local customers",
  },
  {
    title: "Transparent Communication",
    description: "Good communication means that you always know what is going on in your local SEO campaign and understand how each step is linked to your business interests. You are provided with clear information regarding completed tasks, observed results, difficulties and next actions within your campaign.",
    image: techMarketing,
    alt: "Clear campaign communication and project planning",
  },
  {
    title: "Quality-Focused Optimization",
    description: "Optimization of relevance and credibility of your website is important for your successful local SEO efforts. We always focus on relevance, accuracy and quality when doing citations, link building and content optimisation for your business.",
    image: step4Execute,
    alt: "Careful website and local search optimization",
  },
  {
    title: "Flexible Strategies for Different Business Sizes",
    description: "Different businesses have different operational peculiarities and local search needs. No matter whether you run a business with one location, a business with a specific area of operation or a multi-branch company – our strategies can be adjusted according to your needs.",
    image: step6Grow,
    alt: "Business growth strategy adaptable to different locations",
  },
  {
    title: "Continuous Improvement",
    description: "Local search competition and customer behaviour changes over time, so we monitor performance of your strategy and improve it in accordance with your evolving opportunities.",
    image: step5Monitor,
    alt: "Monitoring local search performance over time",
  },
];

export default function WhyChooseReachmestLocalSEO() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [captionIndex, setCaptionIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ringRadius, setRingRadius] = useState(320);
  const reducedMotion = useReducedMotion();
  const remainingRef = useRef(AUTOPLAY_MS);
  const dragStartRef = useRef(null);
  const wheelLockedRef = useRef(false);
  const wheelTimerRef = useRef(null);
  const angle = 360 / reasons.length;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 639px)");
    const updateRadius = () => setRingRadius(mediaQuery.matches ? 210 : 320);
    updateRadius();
    mediaQuery.addEventListener("change", updateRadius);
    return () => mediaQuery.removeEventListener("change", updateRadius);
  }, []);

  useEffect(() => () => window.clearTimeout(wheelTimerRef.current), []);

  useEffect(() => {
    if (reducedMotion || paused) return undefined;

    const duration = remainingRef.current;
    const startedAt = performance.now();
    let elapsed = 0;
    let frameId;
    let completed = false;
    setProgress(1 - duration / AUTOPLAY_MS);

    const tick = (now) => {
      elapsed = now - startedAt;
      const remaining = Math.max(0, duration - elapsed);
      setProgress(1 - remaining / AUTOPLAY_MS);
      if (remaining <= 0) {
        completed = true;
        remainingRef.current = AUTOPLAY_MS;
        setProgress(0);
        setActiveIndex((current) => (current + 1) % reasons.length);
        return;
      }
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frameId);
      if (!completed) remainingRef.current = Math.max(0, duration - elapsed);
    };
  }, [activeIndex, paused, reducedMotion]);

  function selectSlide(index) {
    remainingRef.current = AUTOPLAY_MS;
    setProgress(0);
    setActiveIndex((index + reasons.length) % reasons.length);
  }

  function handlePointerDown(event) {
    if (event.target.closest("button")) return;
    dragStartRef.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerUp(event) {
    if (!dragStartRef.current) return;
    const deltaX = event.clientX - dragStartRef.current.x;
    dragStartRef.current = null;
    if (Math.abs(deltaX) > 45) {
      selectSlide(activeIndex + (deltaX < 0 ? 1 : -1));
    }
  }

  function handleWheel(event) {
    if (Math.abs(event.deltaX) < 24) return;
    if (wheelLockedRef.current) return;
    wheelLockedRef.current = true;
    wheelTimerRef.current = window.setTimeout(() => { wheelLockedRef.current = false; }, 500);
    selectSlide(activeIndex + (event.deltaX > 0 ? 1 : -1));
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      selectSlide(activeIndex + 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      selectSlide(activeIndex - 1);
    }
  }

  return (
    <section
      className="relative isolate overflow-hidden border-y border-white/[0.08] bg-[#02040a] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10 lg:py-24"
      aria-labelledby="local-seo-why-choose-title"
      onPointerEnter={(event) => { if (event.pointerType !== "touch") setPaused(true); }}
      onPointerLeave={(event) => { if (event.pointerType !== "touch") setPaused(false); }}
      onKeyDown={handleKeyDown}
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/4 size-[30rem] rounded-full bg-blue-700/15 blur-[140px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 size-[30rem] rounded-full bg-cyan-500/[0.08] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.header
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-7 max-w-3xl text-center sm:mb-9"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">W H Y&nbsp; C H O O S E&nbsp; R E A C H M E S T</p>
          <h2 id="local-seo-why-choose-title" className="text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Why Choose Reachmest as Your <span className="text-blue-400">Local SEO Partner?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            It is crucial when choosing the right local SEO firm to work with the company that considers your business goals and makes actual improvements rather than just vanity metrics.
          </p>
        </motion.header>

        <div
          className="relative mx-auto w-full max-w-[1000px] touch-pan-y select-none"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => { dragStartRef.current = null; }}
          onWheel={handleWheel}
        >
          <button
            type="button"
            aria-label="Previous reason"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={() => selectSlide(activeIndex - 1)}
            className="absolute left-0 top-[175px] z-50 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-cyan-300/40 bg-[#08111e] text-cyan-100 shadow-[0_0_20px_rgba(34,211,238,0.2)] transition hover:border-cyan-200 hover:bg-blue-950 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300 sm:left-2 sm:top-[215px] sm:size-11"
          >
            <ArrowLeft className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Next reason"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={() => selectSlide(activeIndex + 1)}
            className="absolute right-0 top-[175px] z-50 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-cyan-300/40 bg-[#08111e] text-cyan-100 shadow-[0_0_20px_rgba(34,211,238,0.2)] transition hover:border-cyan-200 hover:bg-blue-950 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300 sm:right-2 sm:top-[215px] sm:size-11"
          >
            <ArrowRight className="size-5" />
          </button>
          <div className="relative h-[350px] w-full sm:h-[430px] lg:h-[440px]" style={{ perspective: "1700px", transformStyle: "preserve-3d" }}>
            <motion.div
              className="absolute inset-0"
              style={{ transformStyle: "preserve-3d" }}
              animate={{ rotateY: -activeIndex * angle }}
              onAnimationComplete={() => setCaptionIndex(activeIndex)}
              transition={{ type: "spring", stiffness: 72, damping: 18, mass: 0.9, duration: reducedMotion ? 0 : undefined }}
            >
              {reasons.map((reason, index) => {
                const distance = Math.min((index - activeIndex + reasons.length) % reasons.length, (activeIndex - index + reasons.length) % reasons.length);
                const opacity = distance === 0 ? 1 : distance === 1 ? 0.9 : distance === 2 ? 0.65 : 0.3;
                return (
                  <div
                    key={reason.title}
                    className="absolute inset-0 flex items-center justify-center"
                    style={{
                      transform: `rotateY(${index * angle}deg) translateZ(${ringRadius}px)`,
                      transformStyle: "preserve-3d",
                      backfaceVisibility: "hidden",
                    }}
                  >
                    <motion.article
                      onClick={() => selectSlide(index)}
                      animate={{ opacity, scale: distance === 0 ? 1 : 0.97, filter: `blur(${distance === 0 ? 0 : Math.min(distance * 0.45, 1.8)}px)` }}
                      transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className={`w-[min(70vw,330px)] cursor-pointer overflow-hidden rounded-2xl border bg-[#08111e] shadow-[0_28px_90px_rgba(0,0,0,0.55)] sm:w-[min(42vw,440px)] ${index === activeIndex ? "border-cyan-200/35 shadow-[0_25px_90px_rgba(8,145,178,0.2)]" : "border-white/10"}`}
                      aria-current={index === activeIndex ? "true" : undefined}
                    >
                      <div className="relative h-[230px] overflow-hidden sm:h-[270px] lg:h-[300px]">
                        <img src={reason.image} alt={reason.alt} loading={distance > 1 ? "lazy" : "eager"} draggable="false" className="h-full w-full object-cover" />
                        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#02040a]/65 via-transparent to-[#02040a]/15" />
                      </div>
                    </motion.article>
                  </div>
                );
              })}
            </motion.div>
          </div>

          <motion.div
            key={captionIndex}
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            aria-live="polite"
            className="mx-auto mt-2 min-h-[150px] max-w-3xl rounded-2xl border border-white/10 bg-[#08111e]/90 px-5 py-4 text-center shadow-[0_16px_50px_rgba(0,0,0,0.28)] sm:min-h-[130px] sm:px-7"
          >
            <h3 className="mt-2 text-xl font-medium leading-snug text-white sm:text-2xl">{reasons[captionIndex].title}</h3>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">{reasons[captionIndex].description}</p>
            <div
              role="progressbar"
              aria-label="Time until next reason"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress * 100)}
              className="mx-auto mt-4 h-1 w-full max-w-xl overflow-hidden rounded-full bg-white/10"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-blue-500"
                style={{ width: `${Math.max(0, Math.min(progress, 1)) * 100}%` }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
