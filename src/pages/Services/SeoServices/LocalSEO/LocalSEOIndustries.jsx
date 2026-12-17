import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const featuredIndustry = {
  name: "Healthcare",
  image:
    "https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg?auto=compress&cs=tinysrgb&w=1000",
};

const industryColumns = [
  [
    {
      name: "Finance",
      image:
        "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      name: "Real Estate",
      image:
        "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ],
  [
    {
      name: "Retail",
      image:
        "https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      name: "Education",
      image:
        "https://images.pexels.com/photos/4145153/pexels-photo-4145153.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ],
  [
    {
      name: "Sports",
      image:
        "https://images.pexels.com/photos/2803158/pexels-photo-2803158.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      name: "Travel",
      image:
        "https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ],
];

const allIndustries = [featuredIndustry, ...industryColumns.flat()];

function IndustryCard({
  item,
  isActive,
  isExpanded,
  isHidden,
  onExpand,
  onCollapse,
  onToggle,
  className = "",
}) {
  if (isHidden) {
    return (
      <article
        aria-hidden="true"
        className="h-0 w-full opacity-0 transition-[height,opacity] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      />
    );
  }

  const sizeClass = isExpanded
    ? "h-[340px] w-[300px] sm:h-[420px] sm:w-[430px]"
    : className;

  return (
    <article
      onMouseEnter={() => {
        if (window.matchMedia("(hover: hover)").matches) onExpand(item.name);
      }}
      onMouseLeave={onCollapse}
      onClick={onToggle}
      className={`group relative isolate cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 transition-[width,height,transform,box-shadow,opacity] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isActive
          ? "z-20 scale-[1.05] ring-2 ring-blue-500/75 shadow-[0_22px_48px_rgba(37,99,235,0.28)]"
          : "z-0 scale-100 ring-1 ring-slate-900/10"
      } ${sizeClass}`}
    >
      <div
        aria-hidden="true"
        className="local-industry-card-glow pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_50%_35%,rgba(37,99,235,.28),transparent_68%)]"
      />
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        className="local-industry-card-image relative z-0 h-full w-full object-cover transition-transform duration-[280ms] ease-out"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[2] transition-opacity duration-[280ms] ${
          isActive
            ? "bg-gradient-to-t from-black/85 via-black/25 to-blue-950/15"
            : "bg-gradient-to-t from-black/80 via-black/20 to-transparent"
        }`}
      />
      <h3 className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-5 text-center text-lg font-semibold tracking-tight text-white sm:text-xl">
        {item.name}
      </h3>
    </article>
  );
}

export default function LocalSEOIndustries() {
  const trackRef = useRef(null);
  const [activeName, setActiveName] = useState(featuredIndustry.name);
  const [expandedName, setExpandedName] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveName((currentName) => {
        const currentIndex = allIndustries.findIndex(
          (item) => item.name === currentName
        );
        return allIndustries[(currentIndex + 1) % allIndustries.length].name;
      });
    }, 1400);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const scrollTrack = (direction) => {
    trackRef.current?.scrollBy({ left: direction * 300, behavior: "smooth" });
  };

  const toggleIndustry = (name) => {
    setActiveName(name);
    setExpandedName((current) => (current === name ? null : name));
  };

  return (
    <section
      id="local-seo-industries"
      className="relative overflow-x-clip border-t border-white/[.08] bg-[#02040a] px-5 py-12 text-white sm:px-8 sm:py-14 lg:px-10 lg:py-16"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        setExpandedName(null);
      }}
    >
      <style>{`
        @keyframes local-industry-card-glow { 0%, 100% { opacity: .42; } 50% { opacity: .9; } }
        @keyframes local-industry-image-pulse { 0%, 100% { filter: brightness(1); } 50% { filter: brightness(1.08); } }
        .local-industry-card-glow { animation: local-industry-card-glow 1.5s ease-in-out infinite; }
        .local-industry-card-image { animation: local-industry-image-pulse 1.8s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .local-industry-card-glow, .local-industry-card-image { animation: none; }
        }
      `}</style>
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 text-xs font-semibold tracking-[0.35em] text-blue-300 sm:text-sm">
          I N D U S T R I E S
        </p>
        <header className="mb-6 flex items-center justify-between gap-4 sm:mb-7">
          <h2 className="text-3xl font-medium leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Industries We Serve
          </h2>
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll industries left"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-[#0b0e17] text-slate-300 transition-colors hover:border-blue-400/50 hover:bg-[#0b1220] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll industries right"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-[#0b0e17] text-slate-300 transition-colors hover:border-blue-400/50 hover:bg-[#0b1220] hover:text-white"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>
        </header>

        <div
          ref={trackRef}
          className="-mx-2 flex gap-4 overflow-x-auto px-2 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5 sm:py-3"
        >
          <IndustryCard
            item={featuredIndustry}
            isActive={activeName === featuredIndustry.name}
            isExpanded={expandedName === featuredIndustry.name}
            onExpand={(name) => {
              setExpandedName(name);
              setActiveName(name);
            }}
            onCollapse={() => setExpandedName(null)}
            onToggle={() => toggleIndustry(featuredIndustry.name)}
            className="h-[340px] w-[300px] shrink-0 sm:h-[420px] sm:w-[400px] lg:w-[430px]"
          />

          {industryColumns.map((column, colIdx) => (
            <div
              key={colIdx}
              className={`flex shrink-0 flex-col gap-4 transition-[width,transform,margin] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-5 ${
                column.some((item) => item.name === expandedName)
                  ? "w-[300px] origin-left sm:w-[430px]"
                  : "w-[240px] origin-left sm:w-[270px] lg:w-[290px]"
              }`}
            >
              {column.map((item) => (
                <IndustryCard
                  key={item.name}
                  item={item}
                  isActive={activeName === item.name}
                  isExpanded={expandedName === item.name}
                  isHidden={
                    column.some((columnItem) => columnItem.name === expandedName) &&
                    expandedName !== item.name
                  }
                  onExpand={(name) => {
                    setExpandedName(name);
                    setActiveName(name);
                  }}
                  onCollapse={() => setExpandedName(null)}
                  onToggle={() => toggleIndustry(item.name)}
                  className="h-[162px] w-full sm:h-[200px]"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
