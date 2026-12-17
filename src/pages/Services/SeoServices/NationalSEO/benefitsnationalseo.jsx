
import { useRef } from "react";
import { motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import UnderlineText from "../../../../components/UnderlineText";
import { useAccordionAutoplay } from "../../../../hooks/useAccordionAutoplay";
import step2Research from "../../../../assets/how-we-work/step-2-research.jpg";
import step3Plan from "../../../../assets/how-we-work/step-3-plan.jpg";
import step4Execute from "../../../../assets/how-we-work/step-4-execute.jpg";
import step5Monitor from "../../../../assets/how-we-work/step-5-monitor.jpg";
import step6Grow from "../../../../assets/how-we-work/step-6-grow.jpg";
import teamCollab from "../../../../assets/image (4).jpg";

const switchReasons = [
  {
    number: "01",
    title: "Expand Nationwide Search Visibility",
    description:
      "Your company may expand its audience and increase brand awareness nationwide with the contribution of a well-thought-out national SEO campaign. Improve your website's visibility for relevant search queries across multiple cities, regions and markets, helping more potential customers discover your business.",
    image: step5Monitor,
  },
  {
    number: "02",
    title: "Reach a Wider Target Audience",
    description:
      "National SEO helps your business expand its reach and connect with potential customers across multiple cities, regions and markets. Connect with customers beyond your existing service area by targeting nationwide search demand and understanding the needs of different audience segments.",
    image: step6Grow,
  },
  {
    number: "03",
    title: "Compete for High-Value Keywords",
    description:
      "Your company can reach customers with strong commercial intent and target relevant search phrases across different locations with the aid of national SEO. Target competitive industry keywords that attract users actively researching products, comparing services or looking for business solutions.",
    image: step2Research,
  },
  {
    number: "04",
    title: "Generate Relevant Organic Traffic",
    description:
      "National SEO helps your website reach relevant audiences across different regions by improving visibility for location-independent and nationwide search terms. Attract visitors whose search intent aligns with your products, services and business offerings, creating more opportunities for enquiries and conversions.",
    image: teamCollab,
  },
  {
    number: "05",
    title: "Build Brand Awareness and Authority",
    description:
      "A strong national SEO strategy helps your business gain recognition, build credibility and establish trust among audiences across different regions. Develop a consistent online presence through quality content, relevant backlinks, digital PR and strong brand signals.",
    image: step4Execute,
  },
  {
    number: "06",
    title: "Support Sustainable Business Growth",
    description:
      "A well-planned national SEO strategy helps your business establish a consistent presence across multiple regions and reach a wider audience. Build long-term organic visibility that can support customer acquisition and reduce dependence on paid advertising as your only source of website traffic.",
    image: step3Plan,
  },
];

export default function WhySwitchToReachmestSection() {
  const sectionRef = useRef(null);

  const {
    activeIndex,
    progress,
    activateItem,
    hoverProps,
  } = useAccordionAutoplay(switchReasons.length, sectionRef);

  const activeItem = switchReasons[activeIndex];

  return (
    <section
      id="why-switch"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#02040a] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-10 lg:py-28"
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-blue-600/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-cyan-500/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Outer Glassmorphic Container */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="blue-backlight transition-[filter] duration-300 motion-reduce:transition-none grid grid-cols-1 items-start gap-6 rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.025] to-white/[0.01] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_40px_80px_-40px_rgba(0,0,0,0.75)] backdrop-blur-2xl sm:p-6 lg:grid-cols-2 lg:gap-8 lg:p-8"
        >
          {/* Left Column */}
          <div className="flex flex-col lg:sticky lg:top-24 lg:self-start">
            <header className="mb-5">
              <p className="mb-2.5 text-[.75rem] font-normal uppercase tracking-[.24em] text-[#92979f]">
                B E N E F I T S
              </p>

              <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[38px]">
                Why Are More Businesses Turning to{" "}
                <UnderlineText className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  National SEO Services?
                </UnderlineText>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                A well-planned national SEO strategy can help your business
                establish a wider digital presence and create new opportunities
                for customer acquisition. By targeting relevant search terms
                across different regions, businesses can reach broader
                audiences, strengthen brand recognition and generate
                consistent organic traffic nationwide.
              </p>
            </header>

            {/* Dynamic Image Card */}
            <div className="blue-backlight transition-[filter] duration-300 motion-reduce:transition-none relative h-[300px] w-full overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-[#070d1b] sm:h-[360px] lg:h-[380px]">
              {switchReasons.map((item, idx) => {
                const isSelected = activeIndex === idx;

                return (
                  <img
                    key={item.number}
                    src={item.image}
                    alt={item.title}
                    aria-hidden={!isSelected}
                    className={`absolute inset-0 h-full w-full object-cover blur-[0px] transition-[opacity,transform,filter] duration-[600ms] ease-out ${
                      isSelected
                        ? "scale-100 opacity-100 blur-0"
                        : "scale-[1.03] opacity-0 blur-[6px]"
                    }`}
                  />
                );
              })}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#02040a]/90 via-[#02040a]/25 to-[#02040a]/40"
              />

              {/* Bottom Live Index Counter */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-6">
                <div className="flex items-center gap-3 text-sm font-medium tabular-nums">
                  <span className="text-cyan-300">
                    {activeItem.number}
                  </span>
                  <span className="h-px w-10 bg-white/30" />
                  <span className="text-white/50">
                    {String(switchReasons.length).padStart(2, "0")}
                  </span>
                </div>

                <span className="max-w-[60%] truncate text-right text-xs font-medium text-slate-200/90">
                  {activeItem.title}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Benefits Accordion */}
          <div className="flex flex-col justify-center" {...hoverProps}>
            <ul className="border-t border-white/10">
              {switchReasons.map((item, index) => {
                const isOpen = activeIndex === index;
                const panelId = `why-switch-panel-${item.number}`;

                return (
                  <li
                    key={item.number}
                    className="relative border-b border-white/10"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => activateItem(index)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left transition-colors sm:py-4"
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`w-6 shrink-0 text-xs font-semibold tabular-nums transition-colors duration-300 ${
                            isOpen
                              ? "text-cyan-300"
                              : "text-white/35 group-hover:text-white/60"
                          }`}
                        >
                          {item.number}
                        </span>

                        <span
                          className={`text-sm font-medium transition-colors duration-300 sm:text-[15px] ${
                            isOpen
                              ? "text-white"
                              : "text-white/50 group-hover:text-white/90"
                          }`}
                        >
                          {item.title}
                        </span>
                      </div>

                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                          isOpen
                            ? "bg-cyan-400/15 text-cyan-300"
                            : "text-white/45 group-hover:text-white/80"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" strokeWidth={2} />
                        ) : (
                          <Plus className="h-4 w-4" strokeWidth={2} />
                        )}
                      </span>
                    </button>

                    <div
                      id={panelId}
                      aria-hidden={!isOpen}
                      className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none"
                      style={{
                        gridTemplateRows: isOpen ? "1fr" : "0fr",
                      }}
                    >
                      <div className="overflow-hidden">
                        <div
                          className="pb-4 pl-10 pr-8 transition-[opacity,transform] delay-100 duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:delay-0 motion-reduce:transition-none"
                          style={{
                            opacity: isOpen ? 1 : 0,
                            transform: isOpen
                              ? "translateY(0)"
                              : "translateY(8px)",
                          }}
                        >
                          <p className="text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                            {item.description}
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
                  </li>
                );
              })}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
