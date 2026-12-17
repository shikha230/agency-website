"use client";

import { useState } from "react";

// Add an image URL to "image" if you want a photo behind a panel.
const trends = [
  {
    label: "Search Intent",
    title: "Search Intent-Focused Optimization",
    text: "In order to help consumers find pertinent information and take meaningful action, we link website pages and content with the real demands behind customer queries.",
    image: "",
  },
  {
    label: "AI Search",
    title: "AI Search and Search Experience Optimization",
    text: "We structure useful, trustworthy and well-organized content to improve its accessibility across traditional search engines and emerging AI-powered search experiences.",
    image: "",
  },
  {
    label: "Helpful Content",
    title: "Helpful, Experience-Led Content",
    text: "Instead of just repeating keywords, we give priority to educational content that shows pertinent expertise, answers consumer inquiries, and offers true value.",
    image: "",
  },
  {
    label: "E-E-A-T",
    title: "E-E-A-T and Brand Trust",
    text: "Through lucid business knowledge, reliable content, author details, and pertinent brand references, we bolster Experience, Expertise, Authoritativeness, and Trustworthiness (E-E-A-T).",
    image: "",
  },
  {
    label: "Technical SEO",
    title: "Technical SEO and Website Performance",
    text: "To assist search engines in accessing and comprehending key website pages, we concentrate on crawlability, indexability, mobile usability, site structure, and page experience.",
    image: "",
  },
  {
    label: "Topical Authority",
    title: "Entity and Topical Authority",
    text: "We build connected content around relevant topics, services and industry expertise to help search engines understand your business and its areas of relevance.",
    image: "",
  },
];

// Time each panel stays open during autoplay (milliseconds).
const AUTOPLAY_MS = 4000;

const spring = "ease-[cubic-bezier(0.22,1.12,0.36,1)]";

export default function SeoTrendsAccordion() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = hovered || focused;

  // Staggered text reveal: each line waits a little longer than the one before.
  const reveal = (isOpen) =>
    `transition-all duration-500 motion-reduce:transition-none ${
      isOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
    }`;
  const delay = (isOpen, ms) => ({ transitionDelay: isOpen ? `${ms}ms` : "0ms" });

  return (
    <section className="w-full relative overflow-hidden bg-[#040814] px-4 py-16 sm:px-6 lg:py-24">
      {/* Soft background glow */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#2563eb]/20 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#22d3ee]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        <header className="mb-10 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.4em] text-[#22d3ee]">
            Trends
          </p>
          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
            National SEO Trends We Follow to{" "}
            <span className="bg-gradient-to-r from-[#3b82f6] to-[#22d3ee] bg-clip-text text-transparent">
              Improve Rankings
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#cbd5e1]">
            Search engine algorithms, user behaviour and search experiences continue to evolve. Our
            national SEO strategies consider these developments to help businesses maintain relevant
            search visibility and adapt to changing competition.
          </p>
        </header>

        <style>{`@keyframes seo-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }`}</style>

        <div
          className="flex flex-col gap-2 lg:h-[520px] lg:flex-row"
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
          onBlur={() => setFocused(false)}
        >
          {trends.map((item, i) => {
            const isOpen = active === i;
            const number = String(i + 1).padStart(2, "0");

            return (
              <article
                key={item.title}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                className={`group relative min-w-0 flex-none overflow-hidden rounded-2xl border bg-[#080f20] text-white transition-[flex-grow,height,border-color,box-shadow] duration-700 motion-reduce:transition-none lg:h-full lg:basis-0 ${spring} ${
                  isOpen
                    ? "h-[380px] border-[#22d3ee]/60 shadow-[0_0_35px_rgba(37,99,235,0.45)] lg:grow-[7]"
                    : "h-16 border-[#3b82f6]/25 hover:border-[#22d3ee]/60 hover:shadow-[0_0_24px_rgba(34,211,238,0.25)] lg:grow"
                }`}
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt=""
                    className={`absolute inset-0 h-full w-full object-cover transition duration-700 ${
                      isOpen ? "scale-100 opacity-100" : "scale-110 opacity-40"
                    }`}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#040814] via-[#080f20]/70 to-transparent" />
                <div
                  className={`absolute inset-0 bg-gradient-to-br from-[#2563eb]/40 via-[#3b82f6]/10 to-[#22d3ee]/20 transition-opacity duration-700 ${
                    isOpen ? "opacity-100" : "opacity-30 group-hover:opacity-70"
                  }`}
                />
                {/* Autoplay progress line: moves to the next panel when it fills */}
                {isOpen && (
                  <div
                    aria-hidden="true"
                    onAnimationEnd={() => setActive((i + 1) % trends.length)}
                    className="absolute inset-x-0 top-0 z-[1] h-1 origin-left bg-gradient-to-r from-[#2563eb] to-[#22d3ee] shadow-[0_0_12px_#22d3ee] motion-reduce:hidden"
                    style={{
                      animation: `seo-progress ${AUTOPLAY_MS}ms linear forwards`,
                      animationPlayState: paused ? "paused" : "running",
                    }}
                  />
                )}

                {/* Large background number */}
                <span
                  aria-hidden="true"
                  className={`absolute right-4 top-2 text-8xl font-black text-[#22d3ee]/15 transition-opacity duration-500 ${
                    isOpen ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {number}
                </span>

                {/* Closed state label */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 flex items-center gap-3 px-5 transition-opacity duration-300 lg:flex-col lg:justify-between lg:px-0 lg:py-6 ${
                    isOpen ? "opacity-0" : "opacity-100 delay-200"
                  }`}
                >
                  <span className="text-sm font-semibold text-[#22d3ee]">{number}</span>
                  <span className="whitespace-nowrap text-sm font-semibold uppercase tracking-widest lg:rotate-180 lg:[writing-mode:vertical-rl]">
                    {item.label}
                  </span>
                </div>

                {/* Open state content (fixed width on desktop so text does not jump) */}
                <div className="absolute bottom-0 left-0 w-full p-6 lg:w-[440px] lg:p-8">
                  <span
                    className={`mb-3 inline-block rounded-full border border-[#22d3ee]/40 bg-[#2563eb]/20 px-3 text-[#22d3ee] py-1 text-xs font-medium ${reveal(isOpen)}`}
                    style={delay(isOpen, 150)}
                  >
                    {item.label}
                  </span>
                  <h3
                    className={`text-xl font-bold leading-snug lg:text-3xl ${reveal(isOpen)}`}
                    style={delay(isOpen, 230)}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed text-[#cbd5e1] lg:text-base ${reveal(isOpen)}`}
                    style={delay(isOpen, 310)}
                  >
                    {item.text}
                  </p>
                </div>

                {/* Handles tap and keyboard */}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-label={item.title}
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="absolute inset-0 z-10 cursor-pointer rounded-2xl focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#22d3ee]"
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}