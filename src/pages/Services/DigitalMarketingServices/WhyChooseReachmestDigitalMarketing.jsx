import { useRef } from "react";
import { motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import UnderlineText from "../../../components/UnderlineText";
import { useAccordionAutoplay } from "../../../hooks/useAccordionAutoplay";
import step1Discover from "../../../assets/how-we-work/step-1-discover.jpg";
import step2Research from "../../../assets/how-we-work/step-2-research.jpg";
import step3Plan from "../../../assets/how-we-work/step-3-plan.jpg";
import step4Execute from "../../../assets/how-we-work/step-4-execute.jpg";
import step5Monitor from "../../../assets/how-we-work/step-5-monitor.jpg";
import step6Grow from "../../../assets/how-we-work/step-6-grow.jpg";
import teamCollab from "../../../assets/image (4).jpg";
import techMarketing from "../../../assets/image (2).jpg";

const digitalMarketingReasons = [
  {
    number: "01",
    title: "Business-Oriented Marketing",
    description:
      "We get familiar with your business needs, goals and growth opportunities prior to developing marketing strategy.",
    image: step1Discover,
  },
  {
    number: "02",
    title: "Marketing Powered by Technology",
    description:
      "Knowing about marketing and technology enables us to link digital experiences with your business needs and client expectations.",
    image: techMarketing,
  },
  {
    number: "03",
    title: "Marketing Strategies Tailored to Your Needs",
    description:
      "Our strategies are not based on a cookie-cutter formula and depend on many aspects such as industry, target audience, competition and others.",
    image: step3Plan,
  },
  {
    number: "04",
    title: "Data Driven Approach to Decision Making",
    description:
      "We leverage performance data and metrics in decision making and finding opportunities for improvement in marketing efficiency.",
    image: step2Research,
  },
  {
    number: "05",
    title: "Open Communication",
    description:
      "We value open communication, honest advice and feedback so that you will know where you stand in terms of marketing performance.",
    image: teamCollab,
  },
  {
    number: "06",
    title: "Long-Term Perspective on Development",
    description:
      "Sustainable digital growth is of utmost importance to us and we build the strategies for growth with long term results in mind.",
    image: step6Grow,
  },
  {
    number: "07",
    title: "Continuous Improvement Mentality",
    description:
      "We constantly review performance metrics, find out about gaps and adjust our strategy to stay ahead in the digital marketing environment.",
    image: step5Monitor,
  },
  {
    number: "08",
    title: "One Company for Marketing and Development",
    description:
      "Understanding both digital marketing and software development allows us to consider the whole digital environment rather than marketing alone.",
    image: step4Execute,
  },
];

export default function WhyChooseReachmestDigitalMarketing() {
  const sectionRef = useRef(null);
  const { activeIndex, progress, activateItem, hoverProps } =
    useAccordionAutoplay(digitalMarketingReasons.length, sectionRef);
  const activeItem = digitalMarketingReasons[activeIndex];

  return (
    <section
      id="why-choose-reachmest-digital-marketing"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#02040a] px-5 pt-20 pb-8 text-white sm:px-8 sm:pt-24 sm:pb-10 lg:px-10 lg:pt-28 lg:pb-12"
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
          className="blue-backlight transition-[filter] duration-300 motion-reduce:transition-none grid grid-cols-1 items-start gap-6 rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.025] to-white/[0.01] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_40px_80px_-40px_rgba(0,0,0,0.75)] backdrop-blur-2xl sm:p-6 lg:grid-cols-2 lg:items-stretch lg:gap-8 lg:p-8"
        >
          {/* Left Column: Sticky Heading + Description ABOVE Fixed-Size Dynamic Image */}
          <div className="flex flex-col lg:sticky lg:top-24 lg:self-start">
            <header className="mb-5">
              <p className="mb-2.5 text-[.75rem] font-normal uppercase tracking-[.24em] text-[#92979f]">
                Why Choose Us
              </p>
              <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[38px]">
                Why Choose Reachmest for{" "}
                <UnderlineText className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  Digital Marketing?
                </UnderlineText>
              </h2>
              <p className="mt-3 text-base font-medium text-cyan-200/90 sm:text-lg">
                Strategy, Marketing and Technology, Working Together.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                A decision to select a partner for digital marketing cannot be
                reduced only to choose its individual services. It also implies
                finding a team that will consider your business goals and tie
                marketing efforts to the digital ecosystem.
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                At Reachmest, we merge our digital marketing know-how with a
                technology-centric outlook to help you think strategically about
                your online expansion. The following are the primary reasons to
                consider us a reliable digital marketing partner.
              </p>
            </header>

            {/* Fixed-Size Dynamic Image Card with Crossfade + Zoom + Live Counter */}
            <div className="blue-backlight transition-[filter] duration-300 motion-reduce:transition-none relative h-[240px] w-full overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-[#070d1b] sm:h-[260px] lg:h-[280px]">
              {digitalMarketingReasons.map((item, idx) => {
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
                  <span className="text-cyan-300">{activeItem.number}</span>
                  <span className="h-px w-10 bg-white/30" />
                  <span className="text-white/50">
                    {String(digitalMarketingReasons.length).padStart(2, "0")}
                  </span>
                </div>
                <span className="max-w-[60%] truncate text-right text-xs font-medium text-slate-200/90">
                  {activeItem.title}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Horizontal-Row Accordion List */}
          <div className="flex flex-col lg:self-stretch" {...hoverProps}>
            <ul className="flex flex-1 flex-col border-t border-white/10">
              {digitalMarketingReasons.map((item, index) => {
                const isOpen = activeIndex === index;
                const panelId = `dm-why-choose-panel-${item.number}`;

                return (
                  <li
                    key={item.number}
                    className="relative flex flex-1 flex-col justify-center border-b border-white/10"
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
                      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <div
                          className="pb-4 pl-10 pr-8 transition-[opacity,transform] delay-100 duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:delay-0 motion-reduce:transition-none"
                          style={{
                            opacity: isOpen ? 1 : 0,
                            transform: isOpen ? "translateY(0)" : "translateY(8px)",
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
