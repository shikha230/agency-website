import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import UnderlineText from "../../../../components/UnderlineText";
import { useAccordionAutoplay } from "../../../../hooks/useAccordionAutoplay";
import FaqInquiryForm from "../../../Home/sections/FaqInquiryForm";

const defaultFaqs = [
  {
    question:
      "What strategies do you use to help my business compete with established national brands on Google?",
    answer:
      "We begin with detailed competitor analysis, national keyword research and website audits to identify realistic opportunities. We then focus on relevant keyword targeting, technical improvements, useful content, internal linking and quality authority-building activities. Our strategy aims to strengthen your website’s relevance and competitiveness over time.",
  },
  {
    question: "How can a business rank nationally for competitive keywords?",
    answer:
      "Ranking nationally for competitive keywords requires a consistent strategy covering search intent, content quality, technical SEO, website authority and user experience. We identify relevant keyword opportunities, optimize important landing pages, develop supporting content and monitor performance to improve your website’s competitiveness.",
  },
  {
    question:
      "What approach do you use to identify high-value national SEO keywords for my business?",
    answer:
      "We consider search intent, business relevance, keyword difficulty (KD), search demand, and potential conversion value. We also analyze competitor rankings and related search queries to identify keywords that can attract relevant audiences and support your business goals.",
  },
  {
    question:
      "Can my small business compete with the large companies in national search results?",
    answer:
      "Yes. Small businesses can compete for relevant national search opportunities by focusing on specific services, specialized topics, underserved keyword groups and valuable content. Rather than targeting every highly competitive keyword immediately, we prioritize realistic opportunities and build organic authority progressively.",
  },
  {
    question:
      "How do you build national SEO strategies for businesses targeting customers across the country?",
    answer:
      "Firstly, we understand your business offerings, audience and nationwide market coverage. We then conduct keyword research, competitor analysis and website audits before developing a strategy covering technical SEO, on-page optimization, content, link building and performance monitoring.",
  },
  {
    question:
      "How will you help my business expand from regional to nationwide organic visibility?",
    answer:
      "We assess your existing regional visibility and identify opportunities to target relevant searches across additional markets. Our approach includes broader keyword targeting, improved service pages, supporting content, technical optimization and authority building to help expand your organic presence beyond your current region.",
  },
  {
    question: "How long does it take to rank for competitive national keywords?",
    answer:
      "National SEO is a long-term process, and the timeline depends on competition, website authority, technical condition, content quality and the keywords being targeted. Some improvements may become visible within 3-6 months, while highly competitive national keywords can take 6-12 months or longer. Results vary by website and market.",
  },
  {
    question:
      "What performance indicators do you use to measure nationwide organic visibility, leads, and revenue?",
    answer:
      "We monitor organic traffic, keyword visibility, Google Search Console impressions and clicks, click-through rate (CTR), landing-page performance, conversions, qualified enquiries and relevant revenue data where tracking is available. These indicators help evaluate campaign progress and understand how organic search contributes to business growth.",
  },
];

const ringSizes = [180, 290, 400, 510];

export default function FaqSection({
  items = defaultFaqs,
  showInquiryForm = false,
}) {
  const sectionRef = useRef(null);
  const {
    activeIndex,
    progress,
    activateItem,
    hoverProps,
  } = useAccordionAutoplay(items.length, sectionRef);

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#02040a] px-5 pt-10 pb-20 text-white sm:px-8 sm:pt-12 sm:pb-24 lg:px-10 lg:pt-14 lg:pb-28"
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      {/* Subtle ambient corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-indigo-600/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.header
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 text-center sm:mb-12"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.42em] text-blue-400">
            F A Q
          </p>
          <h2 className="text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[44px]">
            Frequently Asked{" "}
            <UnderlineText className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Questions
            </UnderlineText>
          </h2>
        </motion.header>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          {/* Left Column: Glowing CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0"
          >
            {showInquiryForm ? (
              <FaqInquiryForm />
            ) : (
              <div
                id="contact"
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#091224] via-[#060913] to-[#081021] px-6 py-8 text-center shadow-[0_24px_60px_rgba(2,6,23,0.8)] sm:px-8 sm:py-10"
              >
                {/* Subtle ambient radial glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/15 blur-[90px]"
                />

                {/* Concentric neon-blue circular rings */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                  {ringSizes.map((size, idx) => (
                    <motion.span
                      key={size}
                      animate={{
                        opacity: [
                          0.14 - idx * 0.015,
                          0.24 - idx * 0.02,
                          0.14 - idx * 0.015,
                        ],
                        scale: [1, 1.015, 1],
                      }}
                      transition={{
                        duration: 6 + idx * 0.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      style={{ width: size, height: size }}
                      className="absolute rounded-full border border-blue-400/20 shadow-[0_0_18px_rgba(59,130,246,0.08)]"
                    />
                  ))}
                </div>

                <div className="relative z-10 mx-auto max-w-md">
                  <h3 className="text-xl font-semibold leading-[1.2] tracking-tight sm:text-2xl">
                    <span className="text-[#4b8bf5]">
                      Talk to National SEO Experts
                    </span>
                  </h3>

                  <p className="mt-3.5 text-sm leading-relaxed text-slate-300/90">
                    Ready to make national SEO as your growth engine for your
                    business? Speak to our National SEO consultants to explore
                    more use cases, define strategy, and build National SEO
                    solutions, tailored to your business.
                  </p>

                  <div className="mt-6 flex justify-center">
                    <motion.a
                      href="/#contact"
                      whileHover={{ y: -2, scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-flex items-center justify-center rounded-full bg-[#3b82f6] px-7 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(59,130,246,0.55),0_10px_25px_rgba(37,99,235,0.45)] transition-colors duration-300 hover:bg-[#4f8ff7] hover:shadow-[0_0_40px_rgba(59,130,246,0.75),0_14px_32px_rgba(37,99,235,0.55)]"
                    >
                      Talk to National SEO Experts
                    </motion.a>
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          {/* Right Column: Vertically Scrollable Accordion List (auto-plays) */}
          <div
            data-lenis-prevent
            {...hoverProps}
            className="max-h-[480px] space-y-3 overflow-y-auto pr-2 sm:max-h-[520px] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/15 hover:[&::-webkit-scrollbar-thumb]:bg-blue-400/50 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar]:w-1.5"
          >
            {items.map((faq, index) => {
              const isOpen = activeIndex === index;
              const panelId = `faq-panel-${index}`;

              return (
                <article
                  key={faq.question}
                  className={`rounded-xl border transition-colors duration-300 ${
                    isOpen
                      ? "border-blue-500/45 bg-[#0a1020] shadow-[0_8px_28px_rgba(37,99,235,0.12)]"
                      : "border-white/10 bg-[#070a13] hover:border-white/20 hover:bg-[#090d19]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => activateItem(index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-[18px]"
                  >
                    <span
                      className={`text-sm font-medium leading-snug transition-opacity duration-300 sm:text-[15px] ${
                        isOpen ? "text-white opacity-100" : "text-white opacity-50"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-cyan-300" : ""
                      }`}
                    />
                  </button>

                  <div
                    id={panelId}
                    aria-hidden={!isOpen}
                    className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <div
                        className="px-5 pb-4 transition-[opacity,transform] delay-100 duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] sm:px-6 sm:pb-5 motion-reduce:delay-0 motion-reduce:transition-none"
                        style={{
                          opacity: isOpen ? 1 : 0,
                          transform: isOpen ? "translateY(0)" : "translateY(8px)",
                        }}
                      >
                        <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                          {faq.answer}
                        </p>
                        {isOpen && (
                          <span
                            aria-hidden="true"
                            className="mt-3 block h-[1.5px] origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-transparent"
                            style={{
                              transform: `scaleX(${progress})`,
                              transition: "none",
                            }}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}