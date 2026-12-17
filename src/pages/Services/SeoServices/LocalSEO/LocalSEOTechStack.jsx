import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const categories = [
  {
    id: "local-search",
    label: "Google Business & Local Search Tools",
    tools: [
      { name: "Google Business Profile", logo: "https://www.google.com/s2/favicons?domain=business.google.com&sz=128", color: "#4285F4", mark: "G" },
      { name: "Google Search Console", logo: "https://cdn.simpleicons.org/googlesearchconsole/458CF5", color: "#458CF5", mark: "G" },
      { name: "BrightLocal", logo: "https://www.brightlocal.com/favicon.ico", color: "#24A47F", mark: "b" },
    ],
  },
  {
    id: "keyword-research",
    label: "SEO & Keyword Research Tools",
    tools: [
      { name: "Ahrefs", logo: "https://ahrefs.com/favicon.ico", color: "#3A57FB", mark: "a" },
      { name: "Semrush", logo: "https://cdn.simpleicons.org/semrush/FF642D", color: "#FF642D", mark: "S" },
      { name: "Moz", logo: "https://moz.com/favicon.ico", color: "#1D75BD", mark: "M" },
      { name: "Google Keyword Planner", logo: "https://ads.google.com/favicon.ico", color: "#4285F4", mark: "G" },
    ],
  },
  {
    id: "analytics",
    label: "Website Analytics & Performance Tracking",
    tools: [
      { name: "Google Analytics", logo: "https://cdn.simpleicons.org/googleanalytics/E37400", color: "#E37400", mark: "A" },
      { name: "Google PageSpeed Insights", logo: "https://cdn.simpleicons.org/pagespeedinsights/4285F4", color: "#4285F4", mark: "P" },
      { name: "Google Search Console", logo: "https://cdn.simpleicons.org/googlesearchconsole/458CF5", color: "#458CF5", mark: "G" },
    ],
  },
  {
    id: "technical",
    label: "Technical SEO & Website Auditing",
    tools: [
      { name: "Screaming Frog", logo: "https://www.screamingfrog.co.uk/favicon.ico", color: "#6ABD45", mark: "SF" },
      { name: "Google Rich Results Test", logo: "https://search.google.com/favicon.ico", color: "#4285F4", mark: "G" },
      { name: "Google PageSpeed Insights", logo: "https://cdn.simpleicons.org/pagespeedinsights/4285F4", color: "#4285F4", mark: "P" },
    ],
  },
  {
    id: "rank-analysis",
    label: "Local Rank & Competitor Analysis",
    tools: [
      { name: "BrightLocal", logo: "https://www.brightlocal.com/favicon.ico", color: "#24A47F", mark: "b" },
      { name: "Ahrefs", logo: "https://ahrefs.com/favicon.ico", color: "#3A57FB", mark: "a" },
      { name: "Semrush", logo: "https://cdn.simpleicons.org/semrush/FF642D", color: "#FF642D", mark: "S" },
      { name: "Moz", logo: "https://moz.com/favicon.ico", color: "#1D75BD", mark: "M" },
    ],
  },
];

const CATEGORY_INTRO_MS = 700;
const TOOL_HIGHLIGHT_MS = 1050;

function BrandLogo({ tool }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span aria-hidden="true" className="grid size-12 place-items-center rounded-lg text-2xl font-bold" style={{ color: tool.color }}>
        {tool.mark}
      </span>
    );
  }
  return <img src={tool.logo} alt="" loading="lazy" onError={() => setFailed(true)} className="size-12 object-contain" />;
}

export default function LocalSEOTechStack() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [activeTool, setActiveTool] = useState(-1);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reducedMotion = useReducedMotion();
  const navRef = useRef(null);
  const tabRefs = useRef([]);
  const timerRef = useRef(null);
  const remainingRef = useRef(null);
  const resetStageRef = useRef(false);
  const paused = hovered || focused;
  const category = categories[activeCategory];

  useEffect(() => {
    if (paused) return undefined;

    if (resetStageRef.current) {
      remainingRef.current = null;
      resetStageRef.current = false;
    }
    const delay = remainingRef.current ?? (reducedMotion ? 450 : activeTool === -1 ? CATEGORY_INTRO_MS : TOOL_HIGHLIGHT_MS);
    const startedAt = performance.now();
    let completed = false;

    timerRef.current = window.setTimeout(() => {
      completed = true;
      remainingRef.current = null;
      if (activeTool === -1) {
        setActiveTool(0);
      } else if (activeTool < category.tools.length - 1) {
        setActiveTool((current) => current + 1);
      } else {
        setActiveCategory((current) => (current + 1) % categories.length);
        setActiveTool(-1);
      }
    }, delay);

    return () => {
      window.clearTimeout(timerRef.current);
      if (resetStageRef.current) {
        remainingRef.current = null;
        resetStageRef.current = false;
      } else if (!completed) {
        remainingRef.current = Math.max(0, delay - (performance.now() - startedAt));
      }
    };
  }, [activeCategory, activeTool, category.tools.length, paused, reducedMotion]);

  useEffect(() => {
    const nav = navRef.current;
    const tab = tabRefs.current[activeCategory];
    if (!nav || !tab || window.innerWidth >= 768) return;
    nav.scrollTo({ left: tab.offsetLeft - (nav.clientWidth - tab.clientWidth) / 2, behavior: "smooth" });
  }, [activeCategory]);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  function selectCategory(index) {
    if (index === activeCategory) return;
    resetStageRef.current = true;
    remainingRef.current = null;
    setActiveCategory(index);
    setActiveTool(-1);
  }

  function handlePointerEnter(event) {
    if (event.pointerType === "mouse") setHovered(true);
  }

  function handlePointerLeave(event) {
    if (event.pointerType === "mouse") setHovered(false);
  }

  return (
    <section className="relative isolate overflow-hidden border-y border-white/[0.08] bg-[#02040a] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10 lg:py-24" aria-labelledby="local-seo-tech-stack-title">
      <div aria-hidden="true" className="pointer-events-none absolute -left-36 top-0 size-[30rem] rounded-full bg-blue-700/10 blur-[130px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-36 bottom-0 size-[30rem] rounded-full bg-cyan-500/[0.07] blur-[130px]" />

      <div className="relative mx-auto max-w-6xl">
        <motion.header
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-10 max-w-3xl text-center md:mb-14"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300">T E C H&nbsp; S T A C K</p>
          <h2 id="local-seo-tech-stack-title" className="text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Technologies and Tools We Use for <span className="text-blue-400">Local SEO</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            For local SEO to be successful, there needs to be an efficient means to conduct research on keywords, assess competition and analyze results. At Reachmest, we utilize tried-and-tested SEO and analytics technologies.
          </p>
        </motion.header>

        <div
          className="relative flex flex-col gap-6 border border-blue-400/20 bg-[#040914] p-4 sm:p-6 md:flex-row md:gap-0 md:p-8"
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          onFocusCapture={(event) => { if (event.target.matches(":focus-visible")) setFocused(true); }}
          onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
        >
          <nav
            ref={navRef}
            role="tablist"
            aria-label="Local SEO technology categories"
            className="-mx-1 flex shrink-0 gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none] md:mx-0 md:w-[310px] md:flex-col md:gap-3 md:overflow-visible md:border-r md:border-blue-400/20 md:px-0 md:pb-0 md:pr-6 [&::-webkit-scrollbar]:hidden"
          >
            {categories.map((item, index) => {
              const isActive = activeCategory === index;
              return (
                <button
                  key={item.id}
                  id={`local-seo-tools-tab-${item.id}`}
                  ref={(node) => { tabRefs.current[index] = node; }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`local-seo-tools-panel-${item.id}`}
                  onClick={() => selectCategory(index)}
                  className="group relative flex min-h-12 min-w-[215px] shrink-0 items-center gap-3 px-2 py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 md:min-w-0 md:py-4"
                >
                  <span aria-hidden="true" className={`grid size-7 shrink-0 place-items-center text-lg text-white transition-all duration-500 ${isActive ? "translate-x-0 scale-100 opacity-100" : "-translate-x-2 scale-50 opacity-0"}`}>→</span>
                  <span className={`text-sm font-semibold leading-snug transition-colors duration-500 ${isActive ? "text-cyan-200" : "text-slate-400 group-hover:text-white"}`}>{item.label}</span>
                  <span aria-hidden="true" className={`absolute bottom-0 left-2 h-[2px] origin-left bg-gradient-to-r from-blue-500 to-cyan-300 transition-transform duration-500 md:left-12 md:right-5 ${isActive ? "scale-x-100" : "scale-x-0"}`} />
                </button>
              );
            })}
          </nav>

          <div id={`local-seo-tools-panel-${category.id}`} role="tabpanel" aria-labelledby={`local-seo-tools-tab-${category.id}`} className="min-h-[390px] min-w-0 flex-1 md:min-h-[420px] md:pl-8">
            <motion.h3
              key={`heading-${category.id}`}
              initial={reducedMotion ? false : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.4 }}
              className="min-h-14 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-xl font-semibold leading-snug text-transparent sm:text-2xl"
            >
              {category.label}
            </motion.h3>
            <div key={`tools-${category.id}`} className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {category.tools.map((tool, index) => {
                const isActive = activeTool === index;
                return (
                  <motion.div
                    key={tool.name}
                    initial={reducedMotion ? false : { opacity: 0, y: 14, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: isActive ? 1.045 : 1 }}
                    transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className={`group flex h-[145px] cursor-default flex-col items-center justify-center gap-4 border px-3 text-center transition-[border-color,box-shadow,background-color] duration-500 ${isActive ? "border-cyan-300/70 bg-[#0a1422] shadow-[0_0_26px_rgba(34,211,238,0.22)]" : "border-white/10 bg-[#070c15] hover:border-cyan-300/50 hover:bg-[#091221]"}`}
                  >
                    <span className={`grid size-16 place-items-center rounded-xl bg-white transition-transform duration-500 group-hover:scale-110 ${isActive ? "scale-110" : "scale-100"}`}>
                      <BrandLogo key={tool.logo} tool={tool} />
                    </span>
                    <span className={`min-h-10 text-xs font-semibold leading-snug transition-colors duration-300 sm:text-sm ${isActive ? "text-white" : "text-slate-300 group-hover:text-white"}`}>{tool.name}</span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
