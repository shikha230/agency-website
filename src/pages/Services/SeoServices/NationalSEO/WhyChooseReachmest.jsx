"use client";

import { useEffect, useRef, useState } from "react";

// Timing (milliseconds)
const OPEN_MS = 4500; // reading time for each box
const GAP_MS = 800; // all boxes closed, before the next one opens
const SHIFT = 36; // how far the rows move on scroll (px)

// Add an image URL to "image" to show a photo on a card.
const reasons = [
  {
    title: "SEO Strategies Based on the Business Objectives",
    text: "We create customized SEO strategies depending on the industry, the target audience, competitors and goals of development rather than applying one and the same plan to all businesses.",
    icon: "M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 12l9-9M16 3h5v5",
    image: "",
  },
  {
    title: "Data-Based Decisions",
    text: "Research of keywords, competitive analysis and statistical information helps us determine which points should be optimized and where the company can develop.",
    icon: "M4 20V10M10 20V4M16 20v-7M22 20H2",
    image: "",
  },
  {
    title: "Focus on Relevant Search Visibility and Leads",
    text: "Our approach includes optimization for the audiences and keywords which are appropriate and related to your products or services.",
    icon: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5",
    image: "",
  },
  {
    title: "Transparency",
    text: "Regular updates about the campaign performance, accomplished and unfinished work are included in the transparent communication.",
    icon: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
    image: "",
  },
  {
    title: "Quality SEO Optimization Practices",
    text: "The content and technical aspects of the website are the basis of the strategy and we aim to build the authority to achieve organic results.",
    icon: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4",
    image: "",
  },
  {
    title: "Constant Strategy Adjustments",
    text: "We evaluate campaign performance and optimize the strategy according to the changes in search behavior, competition and business needs.",
    icon: "M20 11a8 8 0 0 0-14-5L4 8M4 3v5h5M4 13a8 8 0 0 0 14 5l2-2M20 21v-5h-5",
    image: "",
  },
];

export default function WhyChooseReachmest() {
  const [index, setIndex] = useState(-1); // start with headings only
  const [open, setOpen] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const sectionRef = useRef(null);
  const rowRefs = useRef([]);
  const paused = hovering || focused;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Infinite loop: open, close, then open the next box.
  useEffect(() => {
    if (paused || reduced) return;
    const timer = setTimeout(
      () => {
        if (open) {
          setOpen(false);
        } else {
          setIndex((i) => (i + 1) % reasons.length);
          setOpen(true);
        }
      },
      open ? OPEN_MS : GAP_MS
    );
    return () => clearTimeout(timer);
  }, [index, open, paused, reduced]);

  // The two rows move in opposite directions while the page scrolls (large screens).
  useEffect(() => {
    let frame = 0;
    const move = () => {
      frame = 0;
      const section = sectionRef.current;
      if (!section) return;
      const box = section.getBoundingClientRect();
      const progress = (window.innerHeight - box.top) / (window.innerHeight + box.height);
      const offset = (Math.min(1, Math.max(0, progress)) - 0.5) * 2 * SHIFT;
      const active = !reduced && window.innerWidth >= 1024;
      rowRefs.current.forEach((row, n) => {
        if (row) row.style.transform = active ? `translateX(${n === 0 ? offset : -offset}px)` : "";
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(move);
    };
    move();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  const show = (i) => {
    setIndex(i);
    setOpen(true);
  };

  const card = (item, i) => {
    const isOpen = open && index === i;
    const accent = i % 2 === 0 ? "border-l-[#22d3ee]" : "border-l-[#2563eb]";

    return (
      <button
        key={item.title}
        type="button"
        aria-expanded={isOpen}
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          setHovering(true);
          show(i);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType !== "mouse") return;
          setHovering(false);
          setOpen(false); // hide the description, then continue from this box
        }}
        onClick={() => show(i)}
        onFocus={(e) => {
          if (!e.target.matches(":focus-visible")) return;
          setFocused(true);
          show(i);
        }}
        onBlur={() => setFocused(false)}
        className={`relative h-[360px] w-full sm:h-[340px] overflow-hidden rounded-3xl border border-l-2 bg-[#080f20] text-left transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#22d3ee] motion-reduce:transition-none ${accent} ${
          isOpen
            ? "-translate-y-1 border-y-[#22d3ee]/60 border-r-[#22d3ee]/60 shadow-[0_0_35px_rgba(37,99,235,0.45)]"
            : "border-y-[#3b82f6]/25 border-r-[#3b82f6]/25"
        }`}
      >
        {/* Image area */}
        <span
          className={`absolute inset-0 block transition-transform duration-700 motion-reduce:transition-none ${
            isOpen ? "scale-110" : "scale-100"
          }`}
        >
          {item.image ? (
            <img src={item.image} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="block h-full w-full bg-[radial-gradient(circle_at_70%_20%,rgba(34,211,238,0.3),rgba(37,99,235,0.18)_40%,transparent_70%)]">
              <span className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.12)_1px,transparent_1px)] [background-size:32px_32px]" />
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                fill="none"
                stroke="#22d3ee"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="absolute right-6 top-6 h-9 w-9 sm:right-8 sm:top-8 sm:h-20 sm:w-20 [filter:drop-shadow(0_0_10px_rgba(34,211,238,0.7))]"
              >
                <path d={item.icon} />
              </svg>
            </span>
          )}
        </span>
        <span className="absolute inset-0 bg-gradient-to-t from-[#040814] via-[#080f20]/85 to-transparent" />

        {/* Heading stays at the bottom; the description opens below it */}
        <span className="absolute inset-x-0 bottom-0 block p-6">
          <span className="mb-2 block text-xs font-semibold tracking-[0.25em] text-[#22d3ee]">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="block text-xl font-bold leading-snug text-white">{item.title}</span>
          <span
            className={`grid transition-all duration-700 ease-in-out motion-reduce:transition-none ${
              isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <span className="overflow-hidden">
              <span className="block pt-3 text-sm leading-relaxed text-[#cbd5e1]">{item.text}</span>
            </span>
          </span>
        </span>
      </button>
    );
  };

  return (
    <section ref={sectionRef} className="relative w-full overflow-hidden bg-[#040814] px-4 py-16 sm:px-6 lg:px-16 lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[#2563eb]/20 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        <header className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
            What Makes Reachmest the{" "}
            <span className="bg-gradient-to-r from-[#3b82f6] to-[#22d3ee] bg-clip-text text-transparent">
              Right National SEO Partner?
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#cbd5e1]">
            Selecting a proper National SEO agency is crucial for any company seeking to expand its activity into
            other regions than local ones. Reachmest concentrates on the pragmatic approach, open communication and
            improvement of the campaign.
          </p>
        </header>

        <div className="mx-auto max-w-md space-y-5 lg:max-w-none">
          {[0, 1].map((row) => (
            <div key={row} ref={(el) => (rowRefs.current[row] = el)} className="grid gap-5 lg:grid-cols-3">
              {reasons.slice(row * 3, row * 3 + 3).map((item, n) => card(item, row * 3 + n))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}