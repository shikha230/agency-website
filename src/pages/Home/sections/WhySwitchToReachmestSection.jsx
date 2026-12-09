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

const switchReasons = [
  {
    number: "01",
    title: "Understand What Is Driving Your Growth",
    description:
      "We help you connect the dots between your campaigns and the analytics to help understand audience behaviour and on-site conversions.",
    image: step5Monitor,
  },
  {
    number: "02",
    title: "Focus on Leads That Matter",
    description:
      "Reachmest helps you realign your marketing efforts to qualify and build campaigns directed towards business objectives and goals instead of vanity metrics.",
    image: step6Grow,
  },
  {
    number: "03",
    title: "Strengthen Your Visibility Across Search",
    description:
      "Merging traditional and AI-based search and content strategies helps your brand stay visible and discoverable on various search channels.",
    image: step2Research,
  },
  {
    number: "04",
    title: "Bring Multiple Marketing Channels Together",
    description:
      "Unite the different marketing channels including SEO, PPC, content, social media, web and development, under one consistent strategy and aim to achieve a shared set of business goals.",
    image: teamCollab,
  },
  {
    number: "05",
    title: "Build Scalable Software Solutions",
    description:
      "Transform your business’ complex requirements into digital products with customizable software that integrates with your business processes and optimizes and adapts with your business growth.",
    image: step4Execute,
  },
  {
    number: "06",
    title: "Create High-Performing Websites & Applications",
    description:
      "Create user-friendly, intelligent, responsive websites and apps with flexible, scalable design and architecture using the latest technology and tools to transform digital experiences.",
    image: step3Plan,
  },
  {
    number: "07",
    title: "Automate Workflows & Improve Efficiency",
    description:
      "Efficiently and effectively use business resources with high quality, customized automation and integration solutions to help your business improve and simplify operations.",
    image: step4Execute,
  },
  {
    number: "08",
    title: "Work With a Partner That Understands Your Goals",
    description:
      "We are a partner you can trust to give you marketing and development solutions that fit with your business priorities including your target audience, your business's technologies and your long-term goals.",
    image: step1Discover,
  },
  {
    number: "09",
    title: "Leverage AI to Drive Smarter Business Decisions",
    description:
      "Take into use AI-powered technologies to automate complex tasks, analyse business data and improve decision-making. Reachmest develops intelligent AI solutions that help businesses work smarter and create better digital experiences.",
    image: step2Research,
  },
  {
    number: "10",
    title: "Connect Your Business Through IoT Solutions",
    description:
      "Bring devices, applications and systems together through connected IoT technologies. Reachmest builds IoT solutions that enable real-time monitoring, smarter automation and improved operational control.",
    image: step3Plan,
  },
  {
    number: "11",
    title: "Develop Software That Grows With Your Business",
    description:
      "Turn your business requirements into reliable, customised software solutions. Reachmest focuses on scalable software development that streamlines processes, improves productivity and supports changing business needs.",
    image: step6Grow,
  },
  {
    number: "12",
    title: "Accelerate Delivery With DevOps",
    description:
      "Improve software development and deployment through automation, continuous integration and efficient workflows. Reachmest applies DevOps practices to enhance delivery speed, system reliability and development efficiency.",
    image: step5Monitor,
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
        {/* Outer Glassmorphic Container (Video Reference Style) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="blue-backlight transition-[filter] duration-300 motion-reduce:transition-none grid grid-cols-1 items-start gap-6 rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.025] to-white/[0.01] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_40px_80px_-40px_rgba(0,0,0,0.75)] backdrop-blur-2xl sm:p-6 lg:grid-cols-2 lg:gap-8 lg:p-8"
        >
          {/* Left Column: Sticky Heading + Description ABOVE Fixed-Size Dynamic Image */}
          <div className="flex flex-col lg:sticky lg:top-24 lg:self-start">
            <header className="mb-5">
              <p className="mb-2.5 text-[.75rem] font-normal uppercase tracking-[.24em] text-[#92979f]">
                Why Switch to Reachmest
              </p>
              <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[38px]">
                Switching to Reachmest{" "}
                <UnderlineText className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  Pays Off
                </UnderlineText>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                Marketing should drive leads and growth. Switching to Reachmest
                means focusing on quality leads, attracting audiences and clear
                understanding of your market. We seamlessly unify your digital
                activities to help your business achieve more.
              </p>
            </header>

            {/* Fixed-Size Dynamic Image Card with Crossfade + Zoom + Live Counter */}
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

              {/* Bottom Live Index Counter (Video Reference Style) */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-6">
                <div className="flex items-center gap-3 text-sm font-medium tabular-nums">
                  <span className="text-cyan-300">{activeItem.number}</span>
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

          {/* Right Column: Horizontal-Row Accordion List */}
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
