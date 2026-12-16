import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import UnderlineText from "../../../components/UnderlineText";
import { useAccordionAutoplay } from "../../../hooks/useAccordionAutoplay";
import FaqInquiryForm from "./FaqInquiryForm";

const defaultFaqs = [
  {
    question: "What services are included in a digital marketing package?",
    answer:
      "A digital marketing package includes SEO, Performance Marketing, Social Media Marketing, Content Marketing, Email Marketing, AI-Powered Marketing, Conversion Rate Optimisation, and Marketing Automation. At Reachmest, we customize each and every package as per your business goals, budget, and growth needs.",
  },
  {
    question: "Can you develop custom software for my business?",
    answer:
      "Yes. We can develop customized software solutions based on your business requirements, workflows and objectives to help address specific operational and technical needs.",
  },
  {
    question: "What is the average cost of developing software?",
    answer:
      "The cost of custom software development completely depends on the developer’s expertise, location, and the time and resources required. Partner with Reachmest to build tailored software solutions that align with your business needs and budget.",
  },
  {
    question: "Why should I hire a digital marketing agency?",
    answer:
      "Hiring a digital marketing agency offers you the benefits of expertise, planning, and campaign management. We assist businesses in reaching their target audience as well as increasing their visibility and making marketing decisions.",
  },
  {
    question:
      "How much do digital marketing and software development services cost per month?",
    answer:
      "Our standard rate at Reachmest is $9 per hour. Because every project is different, the monthly costs for digital marketing, and software development shift based on your goals, chosen services, and milestones or campaigns structure, in which we personalized our solutions to fit it within your budget, putting a focus on trackable outcomes and on sustainable business growth.",
  },
  {
    question: "How do you measure the ROI of my digital marketing campaigns?",
    answer:
      "Digital marketing ROI is calculated by measuring the cost of the campaign against the income received, while monitoring leads and conversions to learn what works best and how to get better results.",
  },
  {
    question:
      "Can your agency help small businesses with digital marketing and software development?",
    answer:
      "Yes. We offer scalable digital marketing with custom software to help small businesses scale at a rapid pace. From boosting organic online visibility and capturing leads to launching websites, and bespoke software, our solution helps in fuelling the real business growth.",
  },
  {
    question:
      "Can you create a digital marketing strategy tailored to my business?",
    answer:
      "Every business is different, so we create customized digital marketing strategies based on your business goals, audience, industry, and budget. We combine SEO, paid ads, content marketing, social media, and AI-powered tools to help you stand out online, that helps you to attract and engage the right audience, and grow with time.",
  },
  {
    question: "How long does digital marketing take to show results?",
    answer:
      "Digital marketing timelines vary depending on your industry, competition, budget and strategy. Paid advertising can generate traffic and enquiries shortly after launch, while SEO typically takes 3–6 months or longer to build noticeable organic visibility. Consistent optimisation and performance monitoring help achieve sustainable growth.",
  },
  {
    question: "What programming language do you use and have expertise in?",
    answer:
      "We take into use a range of advanced programming languages, such as HTML, CSS, JavaScript, React, Laravel, Django, PHP, Bootstrap, TypeScript, and more, based on the clients requirements.",
  },
  {
    question:
      "How do I get started with a software development project with your team?",
    answer: (
      <>
        <a
          href="https://www.reachmest.com/contact"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-blue-400 underline decoration-blue-400/50 underline-offset-4 transition-colors hover:text-cyan-300"
        >
          Contact us
        </a>{" "}
        to discuss your project requirements, business objectives and expected
        outcomes. Our team can review your needs, understand the project scope
        and recommend a suitable development approach.
      </>
    ),
  },
  {
    question: "Can you integrate new software with our existing systems?",
    answer:
      "Yes. We can develop software solutions designed to work with your existing systems and business tools, helping streamline workflows, improve data connectivity and simplify daily operations.",
  },
  {
    question: "How do you ensure software security and quality?",
    answer:
      "We follow a structured development approach that includes code reviews, functionality testing, performance checks and security considerations to help deliver reliable, efficient and secure software solutions.",
  },
  {
    question:
      "Who owns the source code and intellectual property after development?",
    answer:
      "Once the project is finished and you pay the amount, the ownership of the custom source code and the intellectual property goes to you, as we said in our agreement. Any third‑party or licensed parts still follow their license rules.",
  },
  {
    question:
      "Do you provide software maintenance and support after launch?",
    answer:
      "Yes. We can provide ongoing software maintenance and technical support based on your requirements, including updates, troubleshooting, performance improvements and feature enhancements.",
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
          {/* Left Column: Glowing CTA Button */}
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
              /* Flexible Hiring CTA Card */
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
                      opacity: [0.14 - idx * 0.015, 0.24 - idx * 0.02, 0.14 - idx * 0.015],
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
                    Flexible Hiring. Dedicated Expertise.
                  </span>{" "}
                  <span className="text-white">Better Growth.</span>
                </h3>

                <p className="mt-3.5 text-sm leading-relaxed text-slate-300/90">
                  Whether you’re looking to supplement your marketing team or
                  your development team, you can do both with the professionals
                  who align with your requirements and business goals.
                </p>

                <div className="mt-6 flex justify-center">
                  <motion.a
                    href="/#contact"
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-flex items-center justify-center rounded-full bg-[#3b82f6] px-7 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(59,130,246,0.55),0_10px_25px_rgba(37,99,235,0.45)] transition-colors duration-300 hover:bg-[#4f8ff7] hover:shadow-[0_0_40px_rgba(59,130,246,0.75),0_14px_32px_rgba(37,99,235,0.55)]"
                  >
                    Book a 10 Minute Call
                  </motion.a>
                </div>
              </div>
              </div>
            )}
          </motion.div>

          {/* Right Column: Vertically Scrollable Accordion List */}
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
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-4.5"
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
                        className="px-5 pb-4 transition-[opacity,transform] delay-100 duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] sm:px-6 sm:pb-5 motion-reduce:delay-0 motion-reduce:transition-none"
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
