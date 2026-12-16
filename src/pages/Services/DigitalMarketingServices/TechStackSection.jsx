import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Pause, Play } from "lucide-react";
import UnderlineText from "../../../components/UnderlineText";
import { TechBrandLogo } from "./TechBrandLogos";

const TOOL_DURATION_MS = 2200;

const techCategories = [
  {
    id: "seo-keyword-research",
    title: "SEO & Keyword Research",
    tools: [
      { name: "Ahrefs", tint: "bg-[#ff8800]/10" },
      { name: "SEMrush", tint: "bg-[#ff642d]/10" },
      { name: "Moz", tint: "bg-[#0077cc]/10" },
      { name: "Screaming Frog", tint: "bg-[#2eb82e]/10" },
      { name: "Google Search Console", tint: "bg-[#4285f4]/10" },
    ],
  },
  {
    id: "analytics-performance-tracking",
    title: "Analytics & Performance Tracking",
    tools: [
      { name: "Google Analytics", tint: "bg-[#f9ab00]/10" },
      { name: "Google Tag Manager", tint: "bg-[#4285f4]/10" },
      { name: "Looker Studio", tint: "bg-[#669df6]/10" },
      { name: "Microsoft Clarity", tint: "bg-[#0078d4]/10" },
    ],
  },
  {
    id: "digital-advertising",
    title: "Digital Advertising",
    tools: [
      { name: "Google Ads", tint: "bg-[#4285f4]/10" },
      { name: "Meta Ads Manager", tint: "bg-[#0081fb]/10" },
      { name: "LinkedIn Campaign Manager", tint: "bg-[#0a66c2]/10" },
      { name: "Microsoft Advertising", tint: "bg-[#7fba00]/10" },
    ],
  },
  {
    id: "social-media-management",
    title: "Social Media Management",
    tools: [
      { name: "Hootsuite", tint: "bg-[#ff4c29]/10" },
      { name: "Buffer", tint: "bg-[#38bdf8]/10" },
      { name: "Meta Business Suite", tint: "bg-[#0081fb]/10" },
      { name: "Canva", tint: "bg-[#00c4cc]/10" },
    ],
  },
  {
    id: "content-ai-marketing",
    title: "Content & AI Marketing",
    tools: [
      { name: "ChatGPT", tint: "bg-[#10a37f]/10" },
      { name: "Gemini", tint: "bg-[#9b72cb]/10" },
      { name: "Jasper", tint: "bg-[#ff5733]/10" },
      { name: "Grammarly", tint: "bg-[#15c39a]/10" },
      { name: "Surfer SEO", tint: "bg-[#ff5a36]/10" },
    ],
  },
  {
    id: "marketing-automation-crm",
    title: "Marketing Automation & CRM",
    tools: [
      { name: "HubSpot", tint: "bg-[#ff7a59]/10" },
      { name: "Mailchimp", tint: "bg-[#ffe01b]/10" },
      { name: "ActiveCampaign", tint: "bg-[#356ae6]/10" },
      { name: "Zoho CRM", tint: "bg-[#226db4]/10" },
    ],
  },
  {
    id: "conversion-ux-optimization",
    title: "Conversion & User Experience Optimization",
    tools: [
      { name: "Hotjar", tint: "bg-[#fd3a5c]/10" },
      { name: "Microsoft Clarity", tint: "bg-[#0078d4]/10" },
      { name: "Optimizely", tint: "bg-[#0037ff]/10" },
      { name: "VWO", tint: "bg-[#7c3aed]/10" },
    ],
  },
];

export default function TechStackSection() {
  const containerRef = useRef(null);
  const elapsedRef = useRef(0);
  const lastTickRef = useRef(null);

  const [activeCatIndex, setActiveCatIndex] = useState(0);
  const [activeToolIndex, setActiveToolIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isManualPaused, setIsManualPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);

  const activeCategory = techCategories[activeCatIndex];
  const isPaused = isHovered || isManualPaused || !isInView;

  useEffect(() => {
    const node = containerRef.current;
    if (!node || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isPaused) {
      lastTickRef.current = null;
      return undefined;
    }

    let rafId;
    const step = (now) => {
      if (lastTickRef.current === null) {
        lastTickRef.current = now;
      }
      const delta = now - lastTickRef.current;
      lastTickRef.current = now;
      elapsedRef.current += delta;

      if (elapsedRef.current >= TOOL_DURATION_MS) {
        elapsedRef.current = 0;
        setProgress(0);

        const toolCount = techCategories[activeCatIndex].tools.length;
        if (activeToolIndex + 1 < toolCount) {
          setActiveToolIndex((prev) => prev + 1);
        } else {
          setActiveToolIndex(0);
          setActiveCatIndex((prev) => (prev + 1) % techCategories.length);
        }
      } else {
        setProgress(elapsedRef.current / TOOL_DURATION_MS);
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, activeCatIndex, activeToolIndex]);

  const handleSelectCategory = (index) => {
    elapsedRef.current = 0;
    lastTickRef.current = null;
    setProgress(0);
    setActiveCatIndex(index);
    setActiveToolIndex(0);
  };

  return (
    <section
      id="tech-stack"
      className="relative overflow-hidden px-5 pt-20 pb-8 text-white sm:px-8 sm:pt-24 sm:pb-10 lg:px-10 lg:pt-28 lg:pb-12"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Main Section Heading & Description Above the Structure */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 max-w-4xl sm:mb-12"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-blue-400">
            Tech Stack
          </p>
          <h2 className="text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
            Technology Stack Driving Our{" "}
            <UnderlineText className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Digital Marketing Solutions
            </UnderlineText>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            In Reachmest, we utilize a suite of sophisticated digital marketing
            platforms, analytics and automation tools to develop and deliver
            marketing strategies. Through services ranging from search engine
            optimization and paid online advertising to social media management
            and performance analysis, our technology stack enables companies to
            drive better marketing performance through data and insights.
          </p>
        </motion.header>

        {/* Reference 2-Column Dark Showcase Box (No Glass Effects) */}
        <div
          ref={containerRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="rounded-3xl border border-white/10 bg-[#0b0e14] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[290px_1fr] lg:gap-10">
            {/* Left Side: Technology Categories Vertically */}
            <div className="lg:border-r lg:border-white/10 lg:pr-8">
              <div className="mb-6 inline-block border border-white/15 bg-[#10141e] px-4 py-2 text-sm font-semibold tracking-tight text-white">
                Technology Stack
              </div>

              <ul className="space-y-1">
                {techCategories.map((category, index) => {
                  const isActive = index === activeCatIndex;
                  return (
                    <li key={category.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectCategory(index)}
                        className="group relative flex w-full cursor-pointer items-center gap-3 py-2.5 text-left transition-colors duration-300"
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                            isActive
                              ? "scale-100 bg-[#6366f1] text-white opacity-100"
                              : "scale-75 bg-transparent text-slate-500 opacity-0 group-hover:scale-90 group-hover:opacity-60"
                          }`}
                        >
                          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                        </span>

                        <div className="relative flex-1 pb-1.5">
                          <span
                            className={`block text-sm font-medium leading-snug transition-colors duration-300 sm:text-[15px] ${
                              isActive
                                ? "text-white"
                                : "text-slate-400 group-hover:text-slate-200"
                            }`}
                          >
                            {category.title}
                          </span>
                          {isActive && (
                            <motion.span
                              layoutId="tech-category-underline"
                              transition={{
                                duration: 0.35,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                              className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-[#6366f1] to-[#818cf8]"
                            />
                          )}
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Right Side: Selected Category Heading + Uniform Tool Boxes */}
            <div className="flex flex-col justify-between">
              <div>
                <AnimatePresence mode="wait">
                  <motion.h3
                    key={activeCategory.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-6 text-xl font-medium tracking-tight text-white sm:text-2xl"
                  >
                    {activeCategory.title}
                  </motion.h3>
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4"
                  >
                    {activeCategory.tools.map((tool, toolIdx) => {
                      const isToolActive = toolIdx === activeToolIndex;

                      return (
                        <motion.div
                          key={tool.name}
                          initial={{ opacity: 0, y: 14 }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            scale: isToolActive ? 1.03 : 1,
                          }}
                          transition={{
                            opacity: {
                              duration: 0.3,
                              delay: toolIdx * 0.06,
                            },
                            y: {
                              duration: 0.35,
                              delay: toolIdx * 0.06,
                              ease: [0.16, 1, 0.3, 1],
                            },
                            scale: {
                              duration: 0.35,
                              ease: [0.16, 1, 0.3, 1],
                            },
                          }}
                          className={`group relative flex min-h-[168px] flex-col items-center justify-center overflow-hidden rounded-2xl border px-4 py-6 text-center transition-[background-color,border-color,transform,box-shadow] duration-300 hover:scale-[1.03] hover:border-[#6366f1]/70 hover:bg-[#161a29] ${
                            isToolActive
                              ? "border-[#6366f1] bg-[#171b2d] shadow-[0_10px_30px_rgba(99,102,241,0.16)]"
                              : "border-white/10 bg-[#141720]"
                          }`}
                        >
                          <div
                            className={`flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 transition-transform duration-300 group-hover:scale-110 ${
                              tool.tint
                            } ${isToolActive ? "scale-110" : "scale-100"}`}
                          >
                            <TechBrandLogo
                              name={tool.name}
                              className="h-7 w-7"
                            />
                          </div>

                          <p className="mt-4 text-sm font-medium leading-snug text-slate-100">
                            {tool.name}
                          </p>

                          {isToolActive && (
                            <span
                              aria-hidden="true"
                              className="absolute bottom-0 left-0 right-0 h-[3px] origin-left bg-[#6366f1]"
                              style={{
                                transform: `scaleX(${progress})`,
                                transition: "none",
                              }}
                            />
                          )}
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Bottom Auto-Play Status Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <div className="flex items-center gap-2.5 text-xs text-slate-400">
              <span
                className={`h-2 w-2 rounded-full ${
                  isPaused ? "bg-amber-400" : "bg-[#6366f1]"
                }`}
              />
              <span>
                {isPaused
                  ? isManualPaused
                    ? "Paused"
                    : "Paused on hover"
                  : "Auto-playing · Hover to pause"}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsManualPaused((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-[#141824] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#6366f1]/60 hover:bg-[#1a1f30] hover:text-white"
            >
              {isManualPaused ? (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Resume
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  Pause
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
