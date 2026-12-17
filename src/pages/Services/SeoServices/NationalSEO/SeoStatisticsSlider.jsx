"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Settings
const STRIPS = 8; // number of vertical slices
const DURATION = 750; // movement time of one slice (ms)
const STAGGER = 55; // wait between slices (ms)
const AUTOPLAY_MS = 6000; // time each slide stays (ms)

// Add an image URL to "image" if you want a photo on a slide.
const stats = [
  {
    value: "5T+",
    caption: "queries each year",
    title: "Google's Global Search Volume",
    before: "Google handles more than ",
    linkText: "5 trillion queries each year",
    href: "https://business.google.com/us/think/search-and-video/search-trends-marketing-takeaways/",
    after:
      ", which highlights the massive volume of search traffic, and the potential for businesses to engage with audiences via organic search.",
    image: "",
  },
  {
    value: "90.59%",
    caption: "of UK search referrals",
    title: "Google Search Market Share in the UK",
    before: "Google accounted for ",
    linkText: "90.59% of search engine referrals in the UK",
    href: "https://gs.statcounter.com/search-engine-market-share/all/united-kingdom",
    after:
      " in October 2026, demonstrating the importance of building strong visibility on Google when targeting a nationwide audience.",
    image: "",
  },
  {
    value: "82%",
    caption: "of UK internet-using adults",
    title: "National Search Audience Reach",
    before: "In May 2025, Google search accessed ",
    linkText: "82% of UK internet-using adults",
    href: "https://www.ofcom.org.uk/media-use-and-attitudes/online-habits/from-apps-to-ai-search-how-the-uk-goes-online-in-2025",
    after:
      ", demonstrating the hidden power of search visibility for businesses looking to build a wide reach via connecting with a broad audience through search visibility.",
    image: "",
  },
  {
    value: "344,956",
    caption: "websites studied",
    title: "Organic Traffic Benchmark Research",
    before: "A study of ",
    linkText: "344,956 websites",
    href: "https://ahrefs.com/blog/average-organic-traffic-benchmarks/",
    after:
      " showed that the Google monthly average unpaid clicks fluctuates substantially, spanning from 9 for websites and domains with a Domain Rating (DR) of 0–10 to 831 for those within the range of 40–50, reflecting the correlation between domain authority, and organic search traffic.",
    image: "",
  },
  {
    value: "1.74%",
    caption: "of new webpages",
    title: "Google Ranking Competition",
    before: "Data reveals that just ",
    linkText: "1.74% of new webpages",
    href: "https://ahrefs.com/blog/how-long-does-it-take-to-rank-in-google-and-how-old-are-top-ranking-pages/",
    after:
      " can successfully secure a position in Google's top 10 search engine results within a year that demonstrates the critical role of consistent SEO and competitive content optimization.",
    image: "",
  },
  {
    value: "45.7%",
    caption: "of Google search volume",
    title: "Branded Search Demand",
    before: "A report of roughly 150 million US keywords revealed that ",
    linkText: "45.7% of Google search volume",
    href: "https://ahrefs.com/blog/almost-half-of-google-searches-are-branded-study/",
    after:
      " was linked to branded queries, reinforcing the significance of establishing brand awareness paired with non-branded keyword reach.",
    image: "",
  },
  {
    value: "3B",
    caption: "UK Google searches a month",
    title: "Monthly Google Search Activity in the UK",
    before: "The UK has recorded approximately ",
    linkText: "3 billion Google searches every month",
    href: "https://www.ofcom.org.uk/media-use-and-attitudes/online-habits/from-apps-to-ai-search-how-the-uk-goes-online-in-2025",
    after:
      " which shows both the massive search volume and the hidden power for businesses to capture perspectives nationwide.",
    image: "",
  },
];

const css = `
@keyframes stat-in-next { from { transform: translateY(100%); } to { transform: translateY(0); } }
@keyframes stat-out-next { from { transform: translateY(0); } to { transform: translateY(-100%); } }
@keyframes stat-in-prev { from { transform: translateY(-100%); } to { transform: translateY(0); } }
@keyframes stat-out-prev { from { transform: translateY(0); } to { transform: translateY(100%); } }
@keyframes stat-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes stat-text { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
`;

// The picture part of a slide (this is what gets sliced).
function Artwork({ item, number }) {
  return (
    <div className="absolute inset-0 bg-[#080f20]">
      {item.image && (
        <img src={item.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
      )}
      {/* Dotted globe and orbit line */}
      <div className="absolute left-1/2 top-10 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_70%_25%,rgba(34,211,238,0.35),rgba(37,99,235,0.18)_40%,transparent_70%)] shadow-[inset_-18px_18px_50px_rgba(59,130,246,0.35),0_0_60px_rgba(37,99,235,0.25)]">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(rgba(34,211,238,0.45)_1px,transparent_1.5px)] [background-size:11px_11px] [mask-image:radial-gradient(circle_at_65%_35%,black,transparent_70%)] [-webkit-mask-image:radial-gradient(circle_at_65%_35%,black,transparent_70%)]" />
      </div>
      <div className="absolute -left-1/4 top-48 h-40 w-[150%] -rotate-[20deg] rounded-[50%] border-b-2 border-[#22d3ee]/60 [filter:drop-shadow(0_0_8px_#22d3ee)]" />

      <span className="absolute left-6 top-6 text-sm font-semibold tracking-widest text-[#22d3ee]">
        {String(number + 1).padStart(2, "0")} / {String(stats.length).padStart(2, "0")}
      </span>

      <div className="absolute inset-x-0 top-24 px-4 text-center">
        <p className="bg-gradient-to-r from-white via-[#3b82f6] to-[#22d3ee] bg-clip-text text-6xl font-black tracking-tight text-transparent sm:text-7xl">
          {item.value}
        </p>
        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#cbd5e1]">{item.caption}</p>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-[#040814] from-35% via-[#040814]/80 via-55% to-transparent to-75%" />
    </div>
  );
}

export default function SeoStatisticsSlider() {
  const [slide, setSlide] = useState({ index: 0, previous: null, direction: "next", run: 0 });
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touchX = useRef(null);
  const { index, previous, direction, run } = slide;
  const moving = previous !== null;
  const item = stats[index];

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const go = useCallback(
    (step) => {
      setSlide((s) => {
        if (s.previous !== null && !reduced) return s; // wait for the current transition
        return {
          index: (s.index + step + stats.length) % stats.length,
          previous: reduced ? null : s.index,
          direction: step > 0 ? "next" : "prev",
          run: s.run + 1,
        };
      });
    },
    [reduced]
  );

  // Each slice shows one column of the slide, then slides up (or down).
  const slices = (slideIndex, type) =>
    Array.from({ length: STRIPS }, (_, n) => {
      const width = 100 / STRIPS;
      const isLast = type === "in" && n === STRIPS - 1;
      return (
        <div
          key={`${run}-${type}-${n}`}
          className="absolute inset-0"
          style={{
            clipPath: `inset(0 calc(${100 - (n + 1) * width}% - 0.5px) 0 ${n * width}%)`,
            animation: `stat-${type}-${direction} ${DURATION}ms cubic-bezier(0.76, 0, 0.24, 1) ${n * STAGGER}ms both`,
          }}
          onAnimationEnd={isLast ? () => setSlide((s) => ({ ...s, previous: null })) : undefined}
        >
          <Artwork item={stats[slideIndex]} number={slideIndex} />
        </div>
      );
    });

  const arrow = `absolute top-[38%] z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#3b82f6]/40 bg-[#040814]/60 text-xl text-white backdrop-blur transition-all duration-300 hover:border-[#22d3ee] hover:bg-gradient-to-r hover:from-[#2563eb] hover:to-[#22d3ee] hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] focus-visible:opacity-100 lg:opacity-0 lg:group-hover:opacity-100`;

  return (
    <section className="relative w-full overflow-hidden bg-[#040814] px-4 py-16 sm:px-6 lg:py-24">
      <style>{css}</style>
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-[#2563eb]/20 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#22d3ee]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        <header className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.4em] text-[#22d3ee]">
            Statistics &amp; Insights
          </p>
          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
            National SEO Statistics &amp;{" "}
            <span className="bg-gradient-to-r from-[#3b82f6] to-[#22d3ee] bg-clip-text text-transparent">
              Search Market Insights
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#cbd5e1]">
            National SEO helps businesses reach audiences across the entire country, compete in wider search
            markets and build visibility beyond local boundaries. From search engine market share and nationwide
            search behaviour to organic traffic benchmarks and website optimization, these statistics highlight
            the importance of a strong national search presence.
          </p>
        </header>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="National SEO statistics"
          className="group relative mx-auto h-[660px] w-full max-w-[440px] overflow-hidden rounded-3xl border border-[#3b82f6]/30 bg-[#080f20] shadow-[0_0_45px_rgba(37,99,235,0.3)] transition-colors duration-500 hover:border-[#22d3ee]/60"
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
          onBlur={() => setFocused(false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const distance = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(distance) > 50) go(distance < 0 ? 1 : -1);
          }}
        >
          {moving ? (
            <>
              {slices(previous, "out")}
              {slices(index, "in")}
            </>
          ) : (
            <Artwork item={item} number={index} />
          )}

          {/* Autoplay progress line: the next slide starts when it fills */}
          {!moving && !reduced && (
            <div
              key={`progress-${index}`}
              aria-hidden="true"
              onAnimationEnd={() => go(1)}
              className="absolute inset-x-0 top-0 z-10 h-1 origin-left bg-gradient-to-r from-[#2563eb] to-[#22d3ee] shadow-[0_0_12px_#22d3ee]"
              style={{
                animation: `stat-progress ${AUTOPLAY_MS}ms linear forwards`,
                animationPlayState: hovered || focused ? "paused" : "running",
              }}
            />
          )}

          {/* Text: fades up after the slices start moving */}
          <div
            key={index}
            className="absolute inset-x-0 bottom-0 p-6 motion-reduce:!animate-none sm:p-8"
            style={{ animation: run ? "stat-text 600ms ease-out 550ms both" : "none" }}
          >
            <h3 className="text-2xl font-bold leading-tight text-white sm:text-3xl">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#cbd5e1]">
              {item.before}
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#22d3ee] underline decoration-[#22d3ee]/40 underline-offset-2 transition-colors hover:text-white"
              >
                {item.linkText}
              </a>
              {item.after}
            </p>
          </div>

          <button type="button" aria-label="Previous statistic" onClick={() => go(-1)} className={`${arrow} left-4`}>
            ‹
          </button>
          <button type="button" aria-label="Next statistic" onClick={() => go(1)} className={`${arrow} right-4`}>
            ›
          </button>
        </div>
      </div>
    </section>
  );
}