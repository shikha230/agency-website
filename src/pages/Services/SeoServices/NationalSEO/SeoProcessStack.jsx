"use client";

import { useEffect, useState } from "react";

// Timing (milliseconds)
const STEP_MS = 3500; // how long each box stays open
const CLOSE_MS = 600; // pause while a box closes after the mouse leaves

const steps = [
  {
    title: "Understand Your Business and Target Markets",
    text: "We can help you meet the national growth targets by understanding what products, services, customers and industries make up your business.",
  },
  {
    title: "Identify High-Value Search Opportunities",
    text: "Identify the most useful national keywords and examine what users are searching for. Our priority is to find appropriate ways to drive targeted visitors to your site and help grow your company.",
  },
  {
    title: "Analyze Competitors and Search Results",
    text: "We review competitors' sites, content plans, link building activities, and search rankings to determine what areas can be improved upon.",
  },
  {
    title: "Strengthen Website Relevance and Performance",
    text: "On-page elements, technical SEO, content structure and internal linking have been updated so that there will be better organic search performance.",
  },
  {
    title: "Build Content and Brand Authority",
    text: "Create quality content to improve your topical focus, as we look for suitable avenues to establish your online authority.",
  },
  {
    title: "Measure, Refine and Improve",
    text: "We evaluate our outcomes, analyze the results of our efforts, and modify the plan to address changes in search trends, competitor activity, and organizational goals.",
  },
];

// Isometric box size (SVG units)
const W = 80; // half width
const H = 40; // half height of the top face
const D = 56; // side height
const GAP = 62; // distance between boxes
const LIFT = 40; // how far the boxes above move to open one

const TOP = `M-8 ${-H + 4} Q0 ${-H} 8 ${-H + 4} L${W - 8} -4 Q${W} 0 ${W - 8} 4 L8 ${H - 4} Q0 ${H} -8 ${H - 4} L${-W + 8} 4 Q${-W} 0 ${-W + 8} -4 Z`;
const LEFT = `M${-W} 4 Q${-W} 0 ${-W + 8} 4 L0 ${H} V${H + D} L${-W + 8} ${D + 4} Q${-W} ${D} ${-W} ${D - 8} Z`;
const RIGHT = `M${W} 4 Q${W} 0 ${W - 8} 4 L0 ${H} V${H + D} L${W - 8} ${D + 4} Q${W} ${D} ${W} ${D - 8} Z`;

const move = (x, y) => ({
  transform: `translate(${x}px, ${y}px)`,
  transition: "transform 700ms cubic-bezier(0.65, 0, 0.35, 1), opacity 500ms ease",
});

// Dashed vertical lines on a side face. side: -1 = left, 1 = right
function Lines({ side, color }) {
  return [0.2, 0.4, 0.6, 0.8].map((t) => {
    const x = side * W * (1 - t);
    const y = H * t;
    return <line key={t} x1={x} y1={y + 8} x2={x} y2={y + D - 6} stroke={color} strokeDasharray="4 4" />;
  });
}

function Box({ index, open, onHover, onSelect }) {
  const isOpen = open === index;
  const side = index % 2 === 1 ? -1 : 1;
  const above = open !== null && index < open;
  const isTop = index === 0;

  return (
    <g
      style={move(0, index * GAP - (above ? LIFT : 0))}
      className="cursor-pointer motion-reduce:!transition-none"
      onPointerMove={(e) => e.pointerType === "mouse" && onHover(index)}
      onClick={() => onSelect(index)}
    >
      <path d={LEFT} fill="#080f20" stroke="#3b82f6" strokeOpacity="0.3" />
      <path d={RIGHT} fill="#0b152b" stroke="#3b82f6" strokeOpacity="0.3" />
      <g opacity="0.35">
        <Lines side={-1} color="#3b82f6" />
        <Lines side={1} color="#3b82f6" />
      </g>
      <path d={TOP} fill="#0d1a35" stroke="#3b82f6" strokeOpacity="0.35" />
      <path d={TOP} fill="#040814" transform="scale(0.55)" />

      {/* First box: the lid lifts up. Other boxes: a side panel slides out. */}
      {isTop ? (
        <g style={move(0, isOpen ? -LIFT : 0)} opacity={isOpen ? 1 : 0} className="motion-reduce:!transition-none">
          <path d={TOP} fill="#080f20" stroke="url(#neon)" strokeWidth="2" filter="url(#glow)" />
          <path d={TOP} fill="#040814" stroke="#22d3ee" strokeWidth="1.5" transform="scale(0.6)" />
        </g>
      ) : (
        <g
          style={move(isOpen ? side * 30 : 0, isOpen ? 15 : 0)}
          opacity={isOpen ? 1 : 0}
          className="motion-reduce:!transition-none"
        >
          <path d={side < 0 ? LEFT : RIGHT} fill="#2563eb" fillOpacity="0.18" stroke="#22d3ee" strokeWidth="2" filter="url(#glow)" />
          <Lines side={side} color="#22d3ee" />
        </g>
      )}
    </g>
  );
}

export default function SeoProcessStack() {
  const [step, setStep] = useState(0); // current position in the loop
  const [closed, setClosed] = useState(false); // true for a moment after the mouse leaves
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const paused = hovering || focused;
  const open = closed ? null : step;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Infinite loop. After a hover it continues from the step that was hovered.
  useEffect(() => {
    if (paused) return;
    if (!closed && reduced) return;
    const timer = setTimeout(
      () => {
        setStep((s) => (s + 1) % steps.length);
        setClosed(false);
      },
      closed ? CLOSE_MS : STEP_MS
    );
    return () => clearTimeout(timer);
  }, [step, closed, paused, reduced]);

  const select = (index) => {
    setStep(index);
    setClosed(false);
  };

  const hover = (index) => {
    setHovering(true);
    select(index);
  };

  const leave = (e) => {
    if (e.pointerType !== "mouse" || !hovering) return;
    setHovering(false);
    if (!reduced) setClosed(true); // close first, then carry on
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#040814] px-4 py-16 sm:px-6 lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-[#2563eb]/20 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        <header className="mb-10 max-w-3xl">
          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
            How We Improve Your{" "}
            <span className="bg-gradient-to-r from-[#3b82f6] to-[#22d3ee] bg-clip-text text-transparent">
              Nationwide Search Visibility
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#cbd5e1]">
            Building nationwide organic visibility requires a connected strategy across technical SEO, content,
            keyword targeting and website authority. Reachmest brings these elements together to create a
            structured approach that supports your business objectives.
          </p>
        </header>

        <div className="grid items-center gap-10 lg:grid-cols-2">
          {/* Step list */}
          <ol
            className="order-2 min-h-[580px] space-y-2 sm:min-h-[500px] lg:order-1"
            onPointerLeave={leave}
          >
            {steps.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={item.title} onPointerMove={(e) => e.pointerType === "mouse" && hover(i)}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => select(i)}
                    onFocus={(e) => {
                      if (!e.target.matches(":focus-visible")) return;
                      setFocused(true);
                      select(i);
                    }}
                    onBlur={() => setFocused(false)}
                    className={`w-full rounded-2xl border px-5 py-4 text-left transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#22d3ee] ${
                      isOpen
                        ? "border-[#22d3ee]/50 bg-[#080f20] shadow-[0_0_30px_rgba(37,99,235,0.35)]"
                        : "border-transparent hover:bg-[#080f20]/60"
                    }`}
                  >
                    <span
                      className={`block text-base font-semibold transition-colors duration-500 ${
                        isOpen ? "text-white" : "text-[#cbd5e1]/60"
                      }`}
                    >
                      <span className="mr-3 text-[#22d3ee]">{String(i + 1).padStart(2, "0")}</span>
                      {item.title}
                    </span>
                    <span
                      className={`grid transition-all duration-500 ease-in-out motion-reduce:transition-none ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <span className="overflow-hidden">
                        <span className="block pt-3 text-sm leading-relaxed text-[#cbd5e1]">{item.text}</span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Isometric box stack */}
          <svg
            viewBox="-120 -90 240 510"
            aria-hidden="true"
            className="order-1 mx-auto w-full max-w-[200px] overflow-visible sm:max-w-[240px] lg:order-2 lg:max-w-[280px]"
            onPointerLeave={leave}
          >
            <defs>
              <linearGradient id="neon" x1="0" x2="1">
                <stop offset="0" stopColor="#2563eb" />
                <stop offset="1" stopColor="#22d3ee" />
              </linearGradient>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#22d3ee" floodOpacity="0.7" />
              </filter>
            </defs>
            {/* Drawn from bottom to top so upper boxes sit in front */}
            {steps
              .map((item, i) => (
                <Box key={item.title} index={i} open={open} onHover={hover} onSelect={select} />
              ))
              .reverse()}
          </svg>
        </div>
      </div>
    </section>
  );
}