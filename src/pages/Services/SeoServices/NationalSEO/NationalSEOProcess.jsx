"use client";

import { useEffect, useState } from "react";

// Time each step stays open (milliseconds)
const STEP_MS = 5000;

// "image" is optional. Add a photo URL to replace the drawn illustration.
const steps = [
  {
    title: "Discovery & Goal Setting",
    text: "Prior to defining the priorities for the campaign, we will evaluate the way you run your business, the kind of services you offer and what your goals are.",
    search: "your business goals",
    rows: ["Business model", "Services offered", "Target goals", "Priorities"],
    image: "",
  },
  {
    title: "Website Audit & Performance Evaluation",
    text: "In order to define the optimization gaps, we will perform the technical check, check the ranking position, the organic traffic, the indexability, the content and the backlinks.",
    search: "website audit",
    rows: ["Technical check", "Rankings & traffic", "Indexability", "Content & backlinks"],
    image: "",
  },
  {
    title: "Keyword & Competitor Analysis",
    text: "The analysis of search intent, keywords competition and competitors' strategies is used to reveal the opportunities in terms of national search.",
    search: "national keywords",
    rows: ["Search intent", "Keyword competition", "Competitor strategies", "Opportunities"],
    image: "",
  },
  {
    title: "Strategy Development & Planning",
    text: "Based on the conducted research, we will define the strategy and plan of the work on the National SEO.",
    search: "SEO strategy",
    rows: ["Research findings", "Strategy", "Work plan", "Priorities"],
    image: "",
  },
  {
    title: "Execution & Optimization",
    text: "We will focus on website improvements, while we will optimize the selected pages, technical aspects, content and internal linking.",
    search: "optimize website",
    rows: ["Selected pages", "Technical aspects", "Content", "Internal linking"],
    image: "",
  },
  {
    title: "Content & Authority Building",
    text: "In order to build topical authority, we will create helpful content and build links.",
    search: "topical authority",
    rows: ["Helpful content", "Topic coverage", "Link building", "Authority"],
    image: "",
  },
];

const ease = "motion-reduce:transition-none";

export default function NationalSEOProcess() {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const paused = hovering || focused;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Infinite loop. After hovering, it continues from the hovered step.
  useEffect(() => {
    if (paused || reduced) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % steps.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [active, paused, reduced]);

  return (
    <section className="relative w-full overflow-hidden bg-[#040814] px-4 py-16 sm:px-6 lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-[#2563eb]/20 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        <header className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
            Our{" "}
            <span className="bg-gradient-to-r from-[#3b82f6] to-[#22d3ee] bg-clip-text text-transparent">
              National SEO Process
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#cbd5e1]">
            The national SEO process ensures that companies will be able to increase their search presence, fill
            the optimization gaps and provide themselves with the possibilities to expand across the country.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[5fr_6fr] lg:gap-8">
          {/* Left: picture that changes with the active step */}
          <div className="relative h-[360px] overflow-hidden rounded-2xl border border-[#3b82f6]/40 bg-[#0b152b] sm:h-[420px] lg:h-auto">
            {steps.map((step, i) => {
              const shown = active === i;
              return (
                <div
                  key={step.title}
                  aria-hidden="true"
                  className={`absolute inset-0 transition-all duration-700 ${ease} ${
                    shown ? "scale-100 opacity-100" : "scale-95 opacity-0"
                  }`}
                >
                  {step.image ? (
                    <img src={step.image} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center p-5 sm:p-10">
                      <div className="w-full max-w-sm rounded-2xl bg-[#080f20] p-5 shadow-[0_0_40px_rgba(37,99,235,0.3)] sm:p-7">
                        <div className="flex items-center gap-3 rounded-full bg-gradient-to-r from-[#2563eb]/50 to-[#22d3ee]/30 px-4 py-3">
                          <span className="h-5 w-5 shrink-0 rounded-full border-2 border-white" />
                          <span className="truncate text-sm font-medium text-white">{step.search}</span>
                        </div>
                        <div className="mt-5 space-y-3">
                          {step.rows.map((row, n) => (
                            <div
                              key={row}
                              className={`rounded-lg border border-[#3b82f6]/30 bg-[#2563eb]/20 px-4 py-3 text-xs font-medium text-[#cbd5e1] transition-all duration-500 ${ease} ${
                                shown ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"
                              }`}
                              style={{ width: `${100 - n * 5}%`, transitionDelay: shown ? `${200 + n * 120}ms` : "0ms" }}
                            >
                              {row}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: process boxes (fixed height so the page does not jump) */}
          <ol className="min-h-[640px] space-y-2.5 sm:min-h-[524px]" onPointerLeave={() => setHovering(false)}>
            {steps.map((step, i) => {
              const isOpen = active === i;
              return (
                <li key={step.title}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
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
                    className={`w-full rounded-xl border-2 px-4 py-4 text-left transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:px-6 ${ease} ${
                      isOpen
                        ? "border-[#22d3ee] bg-[#0f2147] shadow-[0_0_28px_rgba(34,211,238,0.3)]"
                        : "border-[#3b82f6]/25 bg-[#080f20] hover:border-[#22d3ee]/60"
                    }`}
                  >
                    <span className="flex items-center gap-4 sm:gap-6">
                      <span className="text-lg font-medium text-[#22d3ee]">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-base font-semibold leading-snug text-white sm:text-lg">{step.title}</span>
                    </span>
                    <span
                      className={`grid transition-all duration-500 ease-in-out ${ease} ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <span className="overflow-hidden">
                        <span className="block pt-4 text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
                          {step.text}
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}