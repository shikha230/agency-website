import { useEffect, useRef, useState } from "react";

/* -------------------------------------------------------------------------- */
/*  BRAND LOGOS (inline SVG, brand colours)                                   */
/*  Tip: to use the official artwork, replace any component below with        */
/*  <img src="/logos/ahrefs.svg" alt="Ahrefs" className="h-9 w-9 object-contain" /> */
/* -------------------------------------------------------------------------- */

const AhrefsLogo = () => (
  <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
    <rect width="40" height="40" rx="9" fill="#0B5FFF" />
    <path
      d="M20.4 12.2c-3.9 0-6.7 2.1-6.7 5 0 2.5 2 3.7 5.1 4.1l1.7.2c1.3.2 1.9.5 1.9 1.1 0 .8-.9 1.3-2.3 1.3-1.6 0-2.7-.6-3-1.7l-3.3.4c.5 2.5 2.9 4 6.3 4 4 0 6.5-1.9 6.5-4.8 0-2.5-1.8-3.8-5.1-4.2l-1.7-.2c-1.2-.2-1.8-.5-1.8-1.1 0-.7.8-1.2 2-1.2 1.3 0 2.2.5 2.5 1.4l3.2-.5c-.6-2.1-2.6-3.8-5.3-3.8Z"
      fill="#fff"
      opacity="0"
    />
    <path
      d="M12 27.5V15.3c0-1.6 1.3-2.9 2.9-2.9h10.2c1.6 0 2.9 1.3 2.9 2.9v12.2h-3.6v-3.2h-8.8v3.2H12Zm3.6-6.4h8.8v-5.4h-8.8v5.4Z"
      fill="#fff"
    />
    <circle cx="20" cy="18.4" r="1.9" fill="#FF8A00" />
  </svg>
);

const SemrushLogo = () => (
  <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
    <g stroke="#FF642D" strokeWidth="3.2" strokeLinecap="round">
      <line x1="20" y1="3.5" x2="20" y2="9" />
      <line x1="20" y1="31" x2="20" y2="36.5" />
      <line x1="3.5" y1="20" x2="9" y2="20" />
      <line x1="31" y1="20" x2="36.5" y2="20" />
      <line x1="8.3" y1="8.3" x2="12.2" y2="12.2" />
      <line x1="27.8" y1="27.8" x2="31.7" y2="31.7" />
      <line x1="31.7" y1="8.3" x2="27.8" y2="12.2" />
      <line x1="12.2" y1="27.8" x2="8.3" y2="31.7" />
    </g>
    <circle cx="20" cy="20" r="7.5" fill="#FF642D" />
  </svg>
);

const MozLogo = () => (
  <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
    <rect width="40" height="40" rx="9" fill="#1D75BD" />
    <path
      d="M8.5 27V13h3.6l3.9 6.3L19.9 13h3.6v14h-3.3v-8.5l-3.4 5.4h-1.6l-3.4-5.4V27H8.5Z"
      fill="#fff"
    />
    <circle cx="29.5" cy="24.5" r="3.2" fill="#4DC6F0" />
  </svg>
);

const GoogleAnalyticsLogo = () => (
  <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
    <rect x="25" y="4" width="10" height="32" rx="5" fill="#F9AB00" />
    <rect x="15" y="16" width="10" height="20" rx="5" fill="#E37400" />
    <circle cx="9" cy="31" r="5" fill="#E37400" />
  </svg>
);

const SearchConsoleLogo = () => (
  <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
    <g fill="none" strokeWidth="5" transform="rotate(-45 17 17)">
      <circle cx="17" cy="17" r="10" stroke="#4285F4" strokeDasharray="15.7 47.1" />
      <circle cx="17" cy="17" r="10" stroke="#34A853" strokeDasharray="15.7 47.1" strokeDashoffset="-15.7" />
      <circle cx="17" cy="17" r="10" stroke="#FBBC04" strokeDasharray="15.7 47.1" strokeDashoffset="-31.4" />
      <circle cx="17" cy="17" r="10" stroke="#EA4335" strokeDasharray="15.7 47.1" strokeDashoffset="-47.1" />
    </g>
    <path d="M25 25l10 10" stroke="#4285F4" strokeWidth="5.5" strokeLinecap="round" />
  </svg>
);

const ScreamingFrogLogo = () => (
  <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
    <circle cx="11.5" cy="12.5" r="6.5" fill="#6ABD45" />
    <circle cx="28.5" cy="12.5" r="6.5" fill="#6ABD45" />
    <ellipse cx="20" cy="24" rx="16" ry="12.5" fill="#6ABD45" />
    <circle cx="11.5" cy="12.5" r="3.4" fill="#fff" />
    <circle cx="28.5" cy="12.5" r="3.4" fill="#fff" />
    <circle cx="12.3" cy="12.8" r="1.7" fill="#1B2B12" />
    <circle cx="27.7" cy="12.8" r="1.7" fill="#1B2B12" />
    <path d="M10 25c3 5 17 5 20 0" fill="none" stroke="#1B2B12" strokeWidth="2.2" strokeLinecap="round" />
    <ellipse cx="20" cy="29" rx="5" ry="2.4" fill="#E0463C" />
  </svg>
);

const PageSpeedLogo = () => (
  <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
    <rect x="2" y="6" width="36" height="28" rx="5" fill="#4285F4" />
    <path d="M9 28a11 11 0 0 1 22 0" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M9 28a11 11 0 0 1 3.2-7.8" fill="none" stroke="#34A853" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M14 15.5a11 11 0 0 1 12 0" fill="none" stroke="#FBBC04" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M20 28l5.5-8" stroke="#EA4335" strokeWidth="3" strokeLinecap="round" />
    <circle cx="20" cy="28" r="2.6" fill="#fff" />
  </svg>
);

const RichResultsLogo = () => (
  <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
    <rect x="3" y="3" width="34" height="34" rx="8" fill="#fff" stroke="#DADCE0" strokeWidth="1.5" />
    <path d="M10 12h13" stroke="#4285F4" strokeWidth="3" strokeLinecap="round" />
    <path d="M10 19h8" stroke="#FBBC04" strokeWidth="3" strokeLinecap="round" />
    <circle cx="27" cy="26" r="8" fill="#34A853" />
    <path d="M23 26l3 3 5-6" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 26h6" stroke="#EA4335" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const GoogleTrendsLogo = () => (
  <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
    <path d="M4 28l10-10" stroke="#4285F4" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M14 18l7 7" stroke="#EA4335" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M21 25l13-14" stroke="#34A853" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M25 10.5h10v10" fill="none" stroke="#FBBC04" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const KeywordPlannerLogo = () => (
  <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
    <rect x="21" y="4" width="10" height="28" rx="5" fill="#4285F4" transform="rotate(30 26 18)" />
    <rect x="9" y="4" width="10" height="28" rx="5" fill="#FBBC04" transform="rotate(-30 14 18)" />
    <circle cx="10" cy="31" r="5.5" fill="#34A853" />
  </svg>
);

/* -------------------------------------------------------------------------- */
/*  CONTENT                                                                    */
/* -------------------------------------------------------------------------- */

const CATEGORIES = [
  {
    id: "keyword",
    label: "Keyword Research and Competitor Analysis",
    tools: [
      { name: "Ahrefs", Logo: AhrefsLogo },
      { name: "Semrush", Logo: SemrushLogo },
      { name: "Moz", Logo: MozLogo },
    ],
  },
  {
    id: "analytics",
    label: "Website Analytics and Search Performance",
    tools: [
      { name: "Google Analytics", Logo: GoogleAnalyticsLogo },
      { name: "Google Search Console", Logo: SearchConsoleLogo },
    ],
  },
  {
    id: "technical",
    label: "Technical SEO and Website Auditing",
    tools: [
      { name: "Screaming Frog SEO Spider", Logo: ScreamingFrogLogo },
      { name: "Google PageSpeed Insights", Logo: PageSpeedLogo },
      { name: "Google Rich Results Test", Logo: RichResultsLogo },
    ],
  },
  {
    id: "intent",
    label: "Content and Search Intent Research",
    tools: [
      { name: "Google Trends", Logo: GoogleTrendsLogo },
      { name: "Google Keyword Planner", Logo: KeywordPlannerLogo },
    ],
  },
];

/* Timing (ms) */
const ENTER_MS = 1000; // wait for the staggered entrance before the first box expands
const DWELL_MS = 1500; // how long each box stays expanded

/* -------------------------------------------------------------------------- */
/*  COMPONENT  —  Modern Dark Tech / Blue-Cyan theme                          */
/*  bg #040814 · card #080f20 · primary #2563eb · secondary #3b82f6 ·        */
/*  accent #22d3ee · headings #fff · paragraphs #cbd5e1                       */
/* -------------------------------------------------------------------------- */

export default function TechnologyStack() {
  const [activeCat, setActiveCat] = useState(0);
  const [activeTool, setActiveTool] = useState(-1); // -1 = entrance animation phase
  const [paused, setPaused] = useState(false);

  const navRef = useRef(null);
  const tabRefs = useRef([]);

  const category = CATEGORIES[activeCat];

  /* Sequencer: category -> each tool in turn -> next category -> loop */
  useEffect(() => {
    if (paused) return undefined;

    let timer;
    const toolCount = category.tools.length;

    if (activeTool === -1) {
      timer = setTimeout(() => setActiveTool(0), ENTER_MS);
    } else if (activeTool < toolCount - 1) {
      timer = setTimeout(() => setActiveTool((i) => i + 1), DWELL_MS);
    } else {
      timer = setTimeout(() => {
        setActiveCat((c) => (c + 1) % CATEGORIES.length);
        setActiveTool(-1);
      }, DWELL_MS);
    }

    return () => clearTimeout(timer);
  }, [paused, activeCat, activeTool, category.tools.length]);

  /* Keep the active tab visible in the horizontal mobile tab bar (no page scroll) */
  useEffect(() => {
    const nav = navRef.current;
    const tab = tabRefs.current[activeCat];
    if (!nav || !tab || window.innerWidth >= 768) return;
    nav.scrollTo({
      left: tab.offsetLeft - (nav.clientWidth - tab.clientWidth) / 2,
      behavior: "smooth",
    });
  }, [activeCat]);

  const selectCategory = (index) => {
    if (index === activeCat) return;
    setActiveCat(index);
    setActiveTool(-1);
  };

  /* Pause only for real mouse hover (touch taps shouldn't freeze the loop) */
  const handleEnter = (e) => {
    if (e.pointerType === "mouse") setPaused(true);
  };
  const handleLeave = (e) => {
    if (e.pointerType === "mouse") setPaused(false);
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#040814] px-4 py-16 text-white sm:px-6 md:py-24 lg:px-8">
      {/* Scoped keyframes */}
      <style>{`
        @keyframes tsBoxIn {
          from { opacity: 0; transform: translateY(16px) scale(0.96); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes tsTitleIn {
          from { opacity: 0; transform: translateX(-10px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes tsDot {
          0%, 100% { box-shadow: 0 0 0 0 rgba(34,211,238,0.55); }
          50%      { box-shadow: 0 0 0 6px rgba(34,211,238,0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .ts-anim, .ts-anim * { animation: none !important; transition-duration: 0.01ms !important; }
        }
      `}</style>

      {/* Soft blue / cyan ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#2563eb]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#22d3ee]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Section heading + description */}
        <header className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            Technologies and Platforms We Use for National SEO
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-[#2563eb] to-[#22d3ee] shadow-[0_0_16px_rgba(34,211,238,0.6)]"
          />
          <p className="mt-5 text-base leading-relaxed text-[#cbd5e1] sm:text-lg">
            Effective national SEO requires reliable tools to research keywords,
            understand competitors, monitor website health and measure campaign
            performance. We use relevant SEO platforms to support research,
            analysis and reporting.
          </p>
        </header>

        {/* Interactive structure */}
        <div
          className="ts-anim flex flex-col gap-6 rounded-2xl border border-[#3b82f6]/20 bg-[#040814] p-4 shadow-[0_0_60px_-20px_rgba(37,99,235,0.45)] sm:p-6 md:flex-row md:gap-0 md:p-8"
          onPointerEnter={handleEnter}
          onPointerLeave={handleLeave}
        >
          {/* LEFT: categories */}
          <nav
            ref={navRef}
            role="tablist"
            aria-label="Technology categories"
            className="relative -mx-1 flex shrink-0 gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] md:mx-0 md:w-[300px] md:flex-col md:gap-3 md:overflow-visible md:border-r md:border-[#3b82f6]/20 md:px-0 md:pb-0 md:pr-6 [&::-webkit-scrollbar]:hidden"
          >
            {CATEGORIES.map((cat, i) => {
              const isActive = i === activeCat;
              return (
                <button
                  key={cat.id}
                  ref={(el) => (tabRefs.current[i] = el)}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectCategory(i)}
                  className="group relative flex min-w-[190px] shrink-0 items-center gap-3 rounded-md px-1 py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee] md:min-w-0 md:py-3.5"
                >
                  {/* Animated arrow (desktop) */}
                  <span
                    aria-hidden="true"
                    className={`hidden h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2563eb] to-[#22d3ee] text-sm text-white shadow-[0_0_14px_rgba(34,211,238,0.5)] transition-all duration-500 ease-out md:flex ${
                      isActive
                        ? "translate-x-0 scale-100 opacity-100"
                        : "-translate-x-2 scale-50 opacity-0"
                    }`}
                  >
                    <span
                      className={`transition-transform duration-500 ${
                        isActive ? "translate-x-0" : "-translate-x-1"
                      }`}
                    >
                      →
                    </span>
                  </span>

                  <span
                    className={`text-[15px] font-semibold leading-snug transition-colors duration-500 ${
                      isActive
                        ? "text-white"
                        : "text-[#cbd5e1]/55 group-hover:text-[#cbd5e1]"
                    }`}
                  >
                    {cat.label}
                  </span>

                  {/* Animated underline */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-[2px] w-full origin-left rounded-full bg-gradient-to-r from-[#2563eb] to-[#22d3ee] shadow-[0_0_10px_rgba(34,211,238,0.6)] transition-transform duration-700 ease-out md:left-10 md:w-[calc(100%-2.5rem)] ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* RIGHT: heading + technology boxes */}
          <div
            role="tabpanel"
            className="flex min-h-[470px] flex-1 flex-col md:min-h-[400px] md:pl-8"
          >
            <h3
              key={`title-${category.id}`}
              className="ts-anim min-h-[3.5rem] bg-gradient-to-r from-[#3b82f6] to-[#22d3ee] bg-clip-text text-xl font-bold leading-snug text-transparent sm:text-2xl"
              style={{ animation: "tsTitleIn 600ms cubic-bezier(0.22,1,0.36,1) both" }}
            >
              {category.label}
            </h3>

            <div
              key={`grid-${category.id}`}
              className="ts-anim mt-4 grid grid-cols-2 gap-4 p-3 lg:grid-cols-3"
            >
              {category.tools.map(({ name, Logo }, i) => {
                const isActive = i === activeTool;
                return (
                  <div
                    key={name}
                    className="h-44"
                    style={{
                      animation: `tsBoxIn 650ms cubic-bezier(0.22,1,0.36,1) ${i * 150}ms backwards`,
                    }}
                  >
                    <div
                      tabIndex={0}
                      className={`group flex h-full w-full cursor-default flex-col items-center justify-center gap-4 rounded-xl border bg-[#080f20] px-3 text-center outline-none transition-all duration-700 ease-in-out hover:scale-[1.05] hover:border-[#22d3ee]/70 hover:shadow-[0_0_28px_-6px_rgba(34,211,238,0.45)] focus-visible:ring-2 focus-visible:ring-[#22d3ee] ${
                        isActive
                          ? "scale-[1.08] border-[#22d3ee]/70 shadow-[0_0_32px_-6px_rgba(37,99,235,0.7)]"
                          : "scale-100 border-[#3b82f6]/20 shadow-none"
                      }`}
                    >
                      <span
                        className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-white ring-1 ring-[#3b82f6]/30 transition-transform duration-700 ease-in-out group-hover:scale-110 ${
                          isActive ? "scale-110" : "scale-100"
                        }`}
                      >
                        <Logo />
                      </span>
                      <span
                        className={`text-sm font-semibold leading-snug transition-colors duration-500 ${
                          isActive ? "text-white" : "text-[#cbd5e1] group-hover:text-white"
                        }`}
                      >
                        {name}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Status bar */}
        <div className="mt-4 flex items-center justify-between text-xs text-[#cbd5e1]/70 sm:text-sm">
          <span className="flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${
                paused ? "bg-[#cbd5e1]/40" : "bg-[#22d3ee]"
              }`}
              style={paused ? undefined : { animation: "tsDot 1.8s ease-out infinite" }}
            />
            {paused ? "Paused" : "Auto-playing"}
            <span className="hidden sm:inline">· Hover to pause</span>
          </span>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="rounded-lg bg-gradient-to-r from-[#2563eb] to-[#22d3ee] px-4 py-1.5 font-semibold text-white shadow-[0_0_18px_-4px_rgba(37,99,235,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_24px_-2px_rgba(34,211,238,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee] focus-visible:ring-offset-2 focus-visible:ring-offset-[#040814]"
          >
            {paused ? "Play" : "Pause"}
          </button>
        </div>
      </div>
    </section>
  );
}