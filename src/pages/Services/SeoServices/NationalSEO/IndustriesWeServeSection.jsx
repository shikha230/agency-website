import { memo, useCallback, useEffect, useRef, useState } from "react";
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

/* How long to wait before collapsing an expanded card after the pointer leaves.
   This lets the pointer travel from one card to another without the layout
   snapping back and forth (the cause of the flicker). */
const COLLAPSE_DELAY_MS = 140;

const IndustryCard = memo(function IndustryCard({
  item,
  isActive,
  isExpanded,
  isHidden,
  onExpand,
  onCollapse,
  onToggle,
  className = "",
}) {
  /* IMPORTANT: the card (and its <img>) is ALWAYS rendered with the same DOM
     structure. Previously a hidden card returned a different, empty <article>,
     which removed the <img> from the DOM. When it came back the browser had to
     re-create and re-decode the image (and `loading="lazy"` delayed it), which
     showed up as a flash. Now a hidden card just collapses with CSS. The
     negative bottom margin cancels the flex gap so the column keeps exactly
     the same height and nothing jumps vertically. */
  let sizeClass = className;
  if (isHidden) {
    sizeClass =
      "h-0 w-full -mb-4 sm:-mb-5 opacity-0 pointer-events-none";
  } else if (isExpanded) {
    sizeClass = "h-[340px] w-[300px] sm:h-[420px] sm:w-[430px]";
  }

  const stateClass = isHidden
    ? "z-0 scale-100 ring-0"
    : isActive
    ? "z-20 scale-[1.05] ring-2 ring-blue-500/75 shadow-[0_22px_48px_rgba(37,99,235,0.28)]"
    : "z-0 scale-100 ring-1 ring-slate-900/10";

  return (
    <article
      aria-hidden={isHidden || undefined}
      onMouseEnter={() => {
        if (window.matchMedia("(hover: hover)").matches) onExpand(item.name);
      }}
      onMouseLeave={onCollapse}
      onClick={() => onToggle(item.name)}
      className={`group relative isolate flex-none transform-gpu cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 transition-[width,height,margin,transform,box-shadow,opacity] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${stateClass} ${sizeClass}`}
    >
      <div
        aria-hidden="true"
        className="industry-card-glow pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_50%_35%,rgba(37,99,235,.28),transparent_68%)]"
      />
      <img
        src={item.image}
        alt={item.name}
        decoding="async"
        draggable={false}
        className={`relative z-0 h-full w-full transform-gpu [backface-visibility:hidden] ${
          item.name === featuredIndustry.name ? "object-contain" : "object-cover"
        }`}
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
});

export default function IndustriesWeServeSection() {
  const trackRef = useRef(null);
  const scrollTimerRef = useRef(null);
  const collapseTimerRef = useRef(null);
  const [activeName, setActiveName] = useState(featuredIndustry.name);
  const [hoveredName, setHoveredName] = useState(null);
  const [selectedName, setSelectedName] = useState(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const expandedName = selectedName ?? hoveredName;

  const clearCollapseTimer = useCallback(() => {
    if (collapseTimerRef.current !== null) {
      window.clearTimeout(collapseTimerRef.current);
      collapseTimerRef.current = null;
    }
  }, []);

  const handleExpand = useCallback(
    (name) => {
      // Entering a card cancels any pending collapse, so moving the pointer
      // from one card to another never passes through a "collapsed" layout.
      clearCollapseTimer();
      setHoveredName(name);
      setActiveName(name);
    },
    [clearCollapseTimer]
  );

  const handleCollapse = useCallback(() => {
    clearCollapseTimer();
    collapseTimerRef.current = window.setTimeout(() => {
      collapseTimerRef.current = null;
      setHoveredName(null);
    }, COLLAPSE_DELAY_MS);
  }, [clearCollapseTimer]);

  const handleToggle = useCallback((name) => {
    setActiveName(name);
    setSelectedName((current) => (current === name ? null : name));
  }, []);

  const handleTrackScroll = useCallback(() => {
    setIsScrolling(true);
    window.clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = window.setTimeout(() => {
      scrollTimerRef.current = null;
      setIsScrolling(false);
    }, 1000);
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(scrollTimerRef.current);
      window.clearTimeout(collapseTimerRef.current);
    },
    []
  );

  useEffect(() => {
    if (expandedName || isScrolling) return undefined;

    const timer = window.setInterval(() => {
      setActiveName((currentName) => {
        const currentIndex = allIndustries.findIndex((item) => item.name === currentName);
        return allIndustries[(currentIndex + 1) % allIndustries.length].name;
      });
    }, 1400);
    return () => window.clearInterval(timer);
  }, [expandedName, isScrolling]);

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    handleTrackScroll();
    el.scrollBy({
      left: direction * 300,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="industries"
      className="relative overflow-x-clip border-t border-white/[.08] px-5 py-12 text-white sm:px-8 sm:py-14 lg:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header with Left Title & Right Navigation Arrows */}
        <header className="mb-6 flex items-center justify-between gap-4 sm:mb-7">
          <h2 className="text-3xl font-medium leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Industries We Serve
          </h2>

          <div className="flex items-center gap-2.5">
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

        {/* Horizontal Bento Track */}
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          onMouseLeave={handleCollapse}
          className="-mx-2 flex gap-4 overflow-x-auto px-2 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5 sm:py-3"
        >
          {/* Featured Large Box (Healthcare) */}
          <IndustryCard
            item={featuredIndustry}
            isActive={activeName === featuredIndustry.name}
            isExpanded={expandedName === featuredIndustry.name}
            onExpand={handleExpand}
            onCollapse={handleCollapse}
            onToggle={handleToggle}
            className="h-[340px] w-[300px] shrink-0 sm:h-[420px] sm:w-[400px] lg:w-[430px]"
          />

          {/* 2-Row Columns for Remaining Industries */}
          {industryColumns.map((column, colIdx) => {
            const columnHasExpanded = column.some(
              (item) => item.name === expandedName
            );

            return (
              <div
                key={colIdx}
                className={`flex shrink-0 flex-col gap-4 transition-[width,transform,margin] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-5 ${
                  columnHasExpanded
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
                    isHidden={columnHasExpanded && expandedName !== item.name}
                    onExpand={handleExpand}
                    onCollapse={handleCollapse}
                    onToggle={handleToggle}
                    className="h-[162px] w-full sm:h-[200px]"
                  />
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}