"use client";

import { useEffect, useRef, useState } from "react";

// Timing (milliseconds)
const DURATION = 5000; // how long each box stays active
const SCROLL_IDLE = 1500; // wait after manual scrolling stops

// Add your photo URL to "image" for each item (square photos work best).
const items = [
  {
    title: "Reach Clients All Over The Country",
    text: "Companies operating on a nationwide scale will be able to reach potential customers located all over the country through organic search.",
    icon: "M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 7.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z",
    image: "",
  },
  {
    title: "Expand Geographically Beyond Local Area",
    text: "Investing in national SEO, companies will have the opportunity to reach larger audiences, work in new geographical areas, and not depend on the local customer base.",
    icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
    image: "",
  },
  {
    title: "Compete Against Leading Brands In Your Industry",
    text: "By developing a correct SEO strategy, it will be possible to target competitive keywords in the industry and get higher positions in search results.",
    icon: "M8 4h8v5a4 4 0 0 1-8 0zM8 6H4c0 3 2 4 4 4M16 6h4c0 3-2 4-4 4M12 13v4M8 21h8M10 17h4v4h-4z",
    image: "",
  },
  {
    title: "Get Traffic Of High Search Intent",
    text: "By targeting the right national keywords, it will be possible to reach those users who are searching for specific products/services in your industry.",
    icon: "M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 12l9-9M16 3h5v5",
    image: "",
  },
  {
    title: "Increase Awareness About Your Brand",
    text: "National visibility will help your company increase its recognition in the industry.",
    icon: "M3 10v4h4l9 5V5l-9 5zM19 9a4 4 0 0 1 0 6M7 14l1 6h3l-1-5",
    image: "",
  },
  {
    title: "Generate Sustainable Organic Growth",
    text: "Improved search visibility and relevant website content can attract qualified organic traffic and create opportunities for enquiries, leads and sales over time.",
    icon: "M3 17l6-6 4 4 8-8M15 7h6v6M3 21h18",
    image: "",
  },
  {
    title: "Support Business Expansion",
    text: "Companies launching new services, entering additional markets or scaling operations can use national SEO to build online visibility and reach new customer segments.",
    icon: "M4 21V7l8-4v18M12 9l8 3v9M2 21h20M7 9h2M7 13h2M7 17h2M15 15h2M15 18h2",
    image: "",
  },
];

function Icon({ path, className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={path} />
    </svg>
  );
}

export default function WhyNationalSEO() {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const listRef = useRef(null);
  const itemRefs = useRef([]);
  const scrollTimer = useRef(null);
  const paused = hovering || focused || scrolling;

  // Keep the active box visible. Only the list scrolls, never the page.
  useEffect(() => {
    if (scrolling) return;
    const timer = setTimeout(() => {
      const list = listRef.current;
      const box = itemRefs.current[active];
      if (!list || !box) return;
      const top = box.offsetTop;
      const bottom = top + box.offsetHeight;
      const visible = top >= list.scrollTop && bottom <= list.scrollTop + list.clientHeight;
      if (hovering && visible) return; // don't move a box under the cursor
      list.scrollTo({ top: top - (list.clientHeight - box.offsetHeight) / 2, behavior: "smooth" });
    }, 520); // wait for the expand animation to finish
    return () => clearTimeout(timer);
  }, [active]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => clearTimeout(scrollTimer.current), []);

  // Manual scrolling pauses autoplay until it stops.
  const userScroll = () => {
    setScrolling(true);
    clearTimeout(scrollTimer.current);
    scrollTimer.current = setTimeout(() => setScrolling(false), SCROLL_IDLE);
  };

  return (
    <section className="w-full bg-[#040814] px-4 py-16 sm:px-6 lg:py-24">
      <style>{`@keyframes why-seo-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }`}</style>

      <div className="mx-auto max-w-6xl">
        <header className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
            Why Do Businesses Need To{" "}
            <span className="bg-gradient-to-r from-[#3b82f6] to-[#22d3ee] bg-clip-text text-transparent">
              Invest in National SEO?
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#cbd5e1]">
            National SEO is one of the best investments for businesses willing to grow and improve the visibility
            of their products/services at a national level. Here are several reasons why national SEO is so
            important for business development.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Square image that changes with the active box */}
          <div className="relative mx-auto aspect-square w-full max-w-[560px] self-start overflow-hidden rounded-2xl border border-[#3b82f6]/25 bg-[#080f20]">
            {items.map((item, i) => (
              <div
                key={item.title}
                aria-hidden={active !== i}
                className={`absolute inset-0 transition-all duration-700 motion-reduce:transition-none ${
                  active === i ? "scale-100 opacity-100" : "scale-110 opacity-0"
                }`}
              >
                {item.image ? (
                  <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_45%,rgba(34,211,238,0.28),rgba(37,99,235,0.18)_35%,transparent_70%)]">
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.12)_1px,transparent_1px)] [background-size:40px_40px]" />
                    <div className="absolute h-3/4 w-3/4 rounded-full border border-[#3b82f6]/25" />
                    <div className="absolute h-1/2 w-1/2 rounded-full border border-[#22d3ee]/35" />
                    <Icon
                      path={item.icon}
                      className="relative h-1/3 w-1/3 text-[#22d3ee] [filter:drop-shadow(0_0_18px_rgba(34,211,238,0.8))]"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Scrollable boxes: same height as the image on large screens */}
          <div className="relative mx-auto h-[440px] w-full max-w-[560px] lg:h-auto">
            <div
              ref={listRef}
              onWheel={userScroll}
              onTouchMove={userScroll}
              onPointerDown={userScroll}
              onScroll={() => scrolling && userScroll()}
              onPointerLeave={() => setHovering(false)}
              className="absolute inset-0 space-y-3 overflow-y-scroll py-4 pl-4 pr-4 supports-[-moz-appearance:none]:[scrollbar-color:#2563eb_#080f20] supports-[-moz-appearance:none]:[scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[#0f1b36] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#2563eb]"
            >
              {items.map((item, i) => {
                const isActive = active === i;
                return (
                  <button
                    key={item.title}
                    ref={(el) => (itemRefs.current[i] = el)}
                    type="button"
                    aria-expanded={isActive}
                    onPointerMove={(e) => {
                      if (e.pointerType !== "mouse") return;
                      setHovering(true);
                      setActive(i);
                    }}
                    onClick={() => setActive(i)}
                    onFocus={(e) => {
                      if (!e.target.matches(":focus-visible")) return;
                      setFocused(true);
                      setActive(i);
                    }}
                    onBlur={() => setFocused(false)}
                    className={`block w-full rounded-2xl border p-4 text-left transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white motion-reduce:transition-none ${
                      isActive
                        ? "border-[#22d3ee] bg-[#080f20] shadow-[0_0_6px_#22d3ee,0_0_16px_rgba(34,211,238,0.55),0_0_28px_rgba(37,99,235,0.45)]"
                        : "border-[#3b82f6]/25 bg-[#080f20] hover:border-[#22d3ee]/60"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#3b82f6]/40 bg-[#040814]">
                        <Icon path={item.icon} className={`h-6 w-6 ${isActive ? "text-[#22d3ee]" : "text-white"}`} />
                      </span>
                      <span className="text-base font-semibold leading-snug text-white">{item.title}</span>
                    </span>

                    <span
                      className={`grid transition-all duration-500 ease-in-out motion-reduce:transition-none ${
                        isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <span className="overflow-hidden">
                        <span className="block pt-3 text-sm leading-relaxed text-[#cbd5e1] sm:pl-[52px]">
                          {item.text}
                        </span>
                        <span className="mt-4 block h-1.5 overflow-hidden rounded-full bg-white/10 motion-reduce:hidden sm:ml-[52px]">
                          {isActive && (
                            <span
                              onAnimationEnd={() => setActive((i + 1) % items.length)}
                              className="block h-full origin-left rounded-full bg-gradient-to-r from-[#2563eb] to-[#22d3ee] shadow-[0_0_10px_#22d3ee]"
                              style={{
                                animation: `why-seo-progress ${DURATION}ms linear forwards`,
                                animationPlayState: paused ? "paused" : "running",
                              }}
                            />
                          )}
                        </span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}