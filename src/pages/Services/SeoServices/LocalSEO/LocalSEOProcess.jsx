import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import step1Discover from "../../../../assets/how-we-work/step-1-discover.jpg";
import step2Research from "../../../../assets/how-we-work/step-2-research.jpg";
import step3Plan from "../../../../assets/how-we-work/step-3-plan.jpg";
import step4Execute from "../../../../assets/how-we-work/step-4-execute.jpg";
import step5Monitor from "../../../../assets/how-we-work/step-5-monitor.jpg";
import step6Grow from "../../../../assets/how-we-work/step-6-grow.jpg";
import image1 from "../../../../assets/image (1).jpg";

const steps = [
  {
    title: "Step 1: Discovery & Setting Goals",
    description: "Our first step involves learning about your business, services, target audience, geographical area, and business goals. It is important to set clear priorities for local SEO.",
    image: step1Discover,
    alt: "Team discussing business goals and local customers",
  },
  {
    title: "Step 2: Local SEO Audit & Market Research",
    description: "In order to know your strengths, weaknesses, and opportunities, we conduct an audit and research of your website, Google My Business account, business listings, and local search visibility.",
    image: step2Research,
    alt: "Local SEO market research and performance review",
  },
  {
    title: "Step 3: Keyword Research & Strategy Creation",
    description: "On the basis of consumer intent, services categories, geographical areas, and competitive conditions, we select the relevant local keywords. Then we formulate a strategy for optimization.",
    image: step3Plan,
    alt: "Planning local keyword and search strategy",
  },
  {
    title: "Step 4: Website & Google My Business Optimization",
    description: "In order to increase your local visibility, we will improve your website, geographic content, business information, Google My Business categories, services descriptions, and other elements.",
    image: image1,
    alt: "Website and Google Business Profile optimization",
  },
  {
    title: "Step 5: Citations, Content & Authority Building",
    description: "We focus on creating citations, content and developing authority by leveraging our expertise in business listing optimization, local content creation, link building opportunities and reputation management.",
    image: step4Execute,
    alt: "Building local citations and business authority",
  },
  {
    title: "Step 6: Performance Monitoring & Measurement",
    description: "In cases where performance metrics can be tracked, we monitor customers’ actions, conversion rates, Google Business Profile performance, web site performance and keyword rankings.",
    image: step5Monitor,
    alt: "Monitoring local search rankings and conversions",
  },
  {
    title: "Step 7: Optimization & Reporting",
    description: "We analyze campaign performance, look for additional opportunities and modify strategy in accordance with changes in customer behavior, competitive landscape and business objectives.",
    image: step6Grow,
    alt: "Reporting campaign performance and ongoing improvements",
  },
];

function buildThreadPath(points, width) {
  if (!points.length) return "";
  const first = points[0];
  let path = `M ${first.x} ${first.y}`;
  for (let index = 1; index < points.length; index += 1) {
    const previous = points[index - 1];
    const current = points[index];
    const direction = index % 2 === 0 ? -1 : 1;
    const swing = Math.min(width * 0.035, 34) * direction;
    const distanceY = current.y - previous.y;
    path += ` C ${previous.x + swing} ${previous.y + distanceY * 0.36}, ${current.x + swing} ${current.y - distanceY * 0.36}, ${current.x} ${current.y}`;
  }
  return path;
}

export default function LocalSEOProcess() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const nodeRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [threadProgress, setThreadProgress] = useState(0);
  const [thread, setThread] = useState({ width: 0, height: 0, path: "" });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let frameId = 0;
    const updateActiveStep = () => {
      frameId = 0;
      const section = sectionRef.current;
      if (!section || !nodeRefs.current.length) return;
      const sectionRect = section.getBoundingClientRect();
      if (sectionRect.top > window.innerHeight * 0.62) {
        setActiveIndex(0);
        setThreadProgress(0);
        return;
      }
      if (sectionRect.bottom <= window.innerHeight + 12) {
        setActiveIndex(steps.length - 1);
        setThreadProgress(1);
        return;
      }

      const guideY = window.innerHeight * 0.48;
      let closest = 0;
      let closestDistance = Number.POSITIVE_INFINITY;
      const markerYs = [];
      nodeRefs.current.forEach((node, index) => {
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const markerY = rect.top + rect.height / 2;
        markerYs[index] = markerY;
        const distance = Math.abs(markerY - guideY);
        if (distance < closestDistance) {
          closest = index;
          closestDistance = distance;
        }
      });
      setActiveIndex(closest);
      const firstY = markerYs[0];
      const lastY = markerYs[steps.length - 1];
      if (Number.isFinite(firstY) && Number.isFinite(lastY) && lastY > firstY) {
        setThreadProgress(Math.max(0, Math.min(1, (guideY - firstY) / (lastY - firstY))));
      }
    };
    const scheduleUpdate = () => {
      if (!frameId) frameId = window.requestAnimationFrame(updateActiveStep);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return undefined;

    const measureThread = () => {
      const bounds = timeline.getBoundingClientRect();
      const points = nodeRefs.current.filter(Boolean).map((node) => {
        const rect = node.getBoundingClientRect();
        return {
          x: rect.left + rect.width / 2 - bounds.left,
          y: rect.top + rect.height / 2 - bounds.top,
        };
      });
      setThread({
        width: timeline.clientWidth,
        height: timeline.clientHeight,
        path: buildThreadPath(points, timeline.clientWidth),
      });
    };

    measureThread();
    const observer = new ResizeObserver(measureThread);
    observer.observe(timeline);
    nodeRefs.current.forEach((node) => node && observer.observe(node));
    window.addEventListener("resize", measureThread);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measureThread);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-x-clip border-y border-white/[0.08] bg-[#02040a] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10 lg:py-24"
      aria-labelledby="local-seo-process-title"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-1/4 size-[30rem] rounded-full bg-blue-700/10 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl">
        <motion.header
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-10 max-w-3xl text-center sm:mb-14"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300">U R&nbsp; P R O C E S S</p>
          <h2 id="local-seo-process-title" className="text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Our Proven <span className="text-blue-400">Local SEO Process</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            We have a well-proven approach to get insights about your local market and optimize your online presence.
          </p>
        </motion.header>

        <div ref={timelineRef} className="relative mx-auto max-w-6xl">
          {thread.path && (
            <svg
              aria-hidden="true"
              viewBox={`0 0 ${thread.width} ${thread.height}`}
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
            >
              <path
                d={thread.path}
                fill="none"
                stroke="rgba(148,163,184,0.34)"
                strokeWidth="2"
                strokeDasharray="3 10"
                strokeLinecap="round"
              />
              <motion.path
                d={thread.path}
                pathLength="1"
                fill="none"
                stroke="#087cff"
                strokeWidth="10"
                strokeLinecap="round"
                className="opacity-35 blur-[5px]"
                animate={{ pathLength: reducedMotion ? 1 : threadProgress }}
                transition={{ duration: reducedMotion ? 0 : 0.2, ease: "linear" }}
              />
              <motion.path
                d={thread.path}
                pathLength="1"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="opacity-90"
                animate={{ pathLength: reducedMotion ? 1 : threadProgress }}
                transition={{ duration: reducedMotion ? 0 : 0.2, ease: "linear" }}
              />
            </svg>
          )}

          {steps.map((step, index) => {
            const isRight = index % 2 === 1;
            return (
              <article key={step.title} className="relative grid grid-cols-[34px_minmax(0,1fr)] items-center gap-x-4 py-6 md:min-h-[420px] md:grid-cols-[minmax(0,1fr)_136px_minmax(0,1fr)] md:gap-0 md:py-8">
                <motion.div
                  animate={{ opacity: activeIndex === index ? 1 : 0.38, scale: activeIndex === index ? 1 : 0.985, filter: activeIndex === index ? "grayscale(0)" : "grayscale(0.55)" }}
                  transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative z-10 col-start-2 row-start-1 overflow-hidden rounded-2xl border bg-[#080f20] shadow-[0_18px_55px_rgba(0,0,0,0.28)] transition-colors ${activeIndex === index ? "border-cyan-300/55 shadow-[0_0_28px_rgba(37,99,235,0.18)]" : "border-white/10"} ${isRight ? "md:col-start-3" : "md:col-start-1"}`}
                >
                  <div className="relative aspect-[2.2/1] overflow-hidden">
                    <img src={step.image} alt={step.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.025]" />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#02040a]/60 to-transparent" />
                    <span className="absolute bottom-3 left-4 text-xs font-semibold tracking-[0.2em] text-cyan-200">STEP {String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg font-semibold leading-snug text-white sm:text-xl">{step.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">{step.description}</p>
                  </div>
                </motion.div>

                <div
                  ref={(node) => { nodeRefs.current[index] = node; }}
                  aria-hidden="true"
                  className="relative z-20 col-start-1 row-start-1 flex h-10 w-[34px] items-center justify-center md:col-start-2 md:h-12 md:w-full"
                >
                  <span className={`relative grid size-4 place-items-center rounded-full border-2 transition-all duration-500 md:size-[18px] ${activeIndex === index ? "border-cyan-200 bg-blue-500 shadow-[0_0_18px_rgba(56,189,248,0.8)]" : index < activeIndex ? "border-blue-300/40 bg-blue-300/25" : "border-slate-500/60 bg-[#02040a]"}`}>
                    <span className={`size-1.5 rounded-full transition-colors ${activeIndex === index ? "bg-white" : index < activeIndex ? "bg-blue-200/50" : "bg-slate-600"}`} />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
