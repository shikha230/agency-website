import { useEffect, useRef, useState } from "react";
import UnderlineText from "../../../components/UnderlineText";
import { useAccordionAutoplay } from "../../../hooks/useAccordionAutoplay";

const agencyPoints = [
  ["Disconnected Teams", "Marketing and Development Teams work independently, and sometimes against each other."],
  ["Vanity-Focused Reporting", "Reporting focuses on website traffic, impressions and clicks as opposed to actual business outcomes."],
  ["Limited Communication", "Campaign activities and priorities may be unclear."],
  ["Rigid Service Packages", "Offerings are limited by pre-determined packages and not adapted to the client's real time needs."],
  ["Misaligned Goals", "Digital activities may not be aligned with the business' main objectives."],
  ["Limited Technical Support", "Software development needs and operational challenges may receive little attention."],
  ["Limited AI Integration", "AI technologies may not be used effectively to automate workflows, improve decision-making or address business challenges."],
  ["Disconnected IoT Solutions", "Connected devices and systems may lack proper integration, limiting real-time monitoring and operational efficiency."],
  ["Inefficient DevOps Practices", "Limited automation, inconsistent deployment processes and weak collaboration can slow software delivery and affect system reliability."],
];

const reachmestPoints = [
  ["Connected Marketing Strategies", "Paid, social and organic marketing and content teams work towards the same objectives."],
  ["Aligned Priorities", "Marketing activities are aligned to the business audience and growth objectives."],
  ["Performance Monitoring", "Review and set goals for traffic, engagement, leads and sales conversions."],
  ["Flexible Solutions", "Choose from individual services or service combinations."],
  ["Understanding the Work", "We explain the activities being performed to optimize outcomes."],
  ["Continuous Improvement", "Develop custom digital marketing and software solutions as per business needs in evolving market conditions and outcomes."],
  ["Intelligent AI Solutions", "Develop AI-powered tools and automation solutions to streamline workflows, improve decision-making and support business efficiency."],
  ["Connected IoT Ecosystems", "Integrate devices, applications and business systems to enable real-time monitoring, seamless connectivity and smarter operations."],
  ["Streamlined DevOps Delivery", "Implement automation, continuous integration and deployment practices to improve development workflows, software reliability and delivery speed."],
];

function Mark({ positive }) {
  return positive ? (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-cyan-300">
      <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.4" />
      <path d="m6 10 2.5 2.5L14 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-rose-300/80">
      <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.4" />
      <path d="m7 7 6 6m0-6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ComparisonPanel({ title, points, positive, visible, activeIndex, progress, onHeadingClick }) {
  return (
    <article className={`relative flex h-full flex-col overflow-hidden rounded-[28px] border p-5 transition-[transform,border-color,background-color,box-shadow,filter] duration-500 sm:p-7 lg:p-8 ${positive ? "blue-backlight border-blue-400/25 bg-[#0b1220] shadow-[0_0_48px_rgba(37,99,235,.16)] hover:border-cyan-300/45 hover:shadow-[0_0_56px_rgba(37,99,235,.24)]" : "rose-backlight border-white/[.08] bg-[#101116] hover:border-rose-300/20 hover:bg-[#13151c]"} ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"} motion-reduce:translate-y-0 motion-reduce:transition-none motion-reduce:opacity-100`}>
      {positive && <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-28 size-72 rounded-full bg-blue-500/25 blur-[100px] motion-safe:animate-[pulse_6s_ease-in-out_infinite] motion-reduce:animate-none" />}
      <header className="relative z-[1] border-b border-white/10 pb-4 sm:pb-5">
        <div className="mb-3 flex items-center gap-2">
          <span className={`h-1.5 w-1.5 rounded-full ${positive ? "bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,.7)]" : "bg-rose-300/70"}`} />
          <p className={`m-0 text-[.65rem] font-semibold uppercase tracking-[.22em] ${positive ? "text-cyan-200/75" : "text-rose-200/65"}`}>
            {positive ? "The Reachmest Approach" : "The Basic Agency Approach"}
          </p>
        </div>
        <h3 className="m-0 text-xl font-semibold leading-tight tracking-tight text-white sm:text-2xl">{title}</h3>
      </header>

      <ul className="relative z-[1] m-0 grid flex-1 list-none grid-cols-1 gap-0 p-0 pt-1">
        {points.map(([label, description], index) => (
          <li
            key={label}
            style={{ transitionDelay: visible ? `${100 + index * 65}ms` : "0ms" }}
            className={`group flex gap-3 border-b border-white/[.055] py-2.5 transition-[transform,opacity,background-color] duration-500 hover:-translate-y-0.5 hover:bg-white/[.025] motion-reduce:translate-x-0 motion-reduce:transition-none ${visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"} motion-reduce:translate-y-0 motion-reduce:opacity-100 last:border-b-0 sm:gap-3.5 sm:py-3`}
          >
            <Mark positive={positive} />
            <div className="min-w-0 flex-1">
              <button
                type="button"
                aria-expanded={activeIndex === index}
                aria-controls={`${positive ? "reachmest" : "agency"}-panel-${index}`}
                onClick={() => onHeadingClick(index)}
                className={`w-full cursor-pointer border-0 bg-transparent p-0 text-left text-[.82rem] leading-[1.6] transition-opacity duration-300 sm:text-sm ${activeIndex === index ? "text-white opacity-100" : "text-slate-100 opacity-50"}`}
              >
                <span className="font-semibold">{label}</span>
              </button>
              <div
                id={`${positive ? "reachmest" : "agency"}-panel-${index}`}
                aria-hidden={activeIndex !== index}
                className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none"
                style={{ gridTemplateRows: activeIndex === index ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <div
                    className="transition-[opacity,transform] delay-100 duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:delay-0 motion-reduce:transition-none"
                    style={{
                      opacity: activeIndex === index ? 1 : 0,
                      transform: activeIndex === index ? "translateY(0)" : "translateY(8px)",
                    }}
                  >
                    <p className="m-0 pt-1 text-[.82rem] leading-[1.6] text-slate-300 sm:text-sm">{description}</p>
                    {activeIndex === index && (
                      <span
                        aria-hidden="true"
                        className={`mt-3 block h-[1.5px] origin-left bg-gradient-to-r to-transparent ${positive ? "from-cyan-400 via-blue-500" : "from-rose-400 via-rose-500"}`}
                        style={{
                          transform: `scaleX(${progress})`,
                          transition: "none",
                        }}
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function ReachmestComparisonSection() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const {
    activeIndex,
    progress,
    activateItem,
    hoverProps,
  } = useAccordionAutoplay(agencyPoints.length, sectionRef);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative isolate overflow-hidden bg-[#05070d] px-4 py-10 text-white sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[38%] -z-10 h-[34rem] w-[min(1100px,100vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(37,99,235,.16),transparent_68%)]" />

      <div className="mx-auto w-full max-w-7xl">
        <header className={`mx-auto mb-7 max-w-4xl text-center transition-[transform,opacity] duration-700 ease-[cubic-bezier(.22,1,.36,1)] sm:mb-9 ${visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"} motion-reduce:translate-y-0 motion-reduce:transition-none motion-reduce:opacity-100`}>
          <p className="mb-4 text-[.75rem] font-normal uppercase tracking-[.24em] text-[#92979f]">
            The Difference Matters
          </p>
          <h2 className="text-3xl font-medium leading-[1.12] tracking-tight sm:text-4xl lg:text-[42px]">
            Reachmest vs. Other Agencies: <UnderlineText className="whitespace-normal bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent sm:whitespace-nowrap">A Results-Driven Comparison</UnderlineText>
          </h2>
          <p className="mx-auto mb-0 mt-5 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
            <span className="mb-2 block text-base font-medium text-white sm:text-lg">We aim to break the marketing mould and support your business growth with more than clicks.</span>
            Choosing a digital marketing and software development partner should be about more than promises. With us, you gain access to AI-powered marketing, custom software, transparent processes and a partnership that is committed to continuous improvement.
          </p>
        </header>

        <div className="grid items-stretch gap-5 lg:grid-cols-2 lg:gap-6" {...hoverProps}>
          <ComparisonPanel
            title="What a Basic Agency Approach Looks Like"
            points={agencyPoints}
            positive={false}
            visible={visible}
            activeIndex={activeIndex}
            progress={progress}
            onHeadingClick={activateItem}
          />
          <ComparisonPanel
            title="What You Can Expect From Reachmest"
            points={reachmestPoints}
            positive
            visible={visible}
            activeIndex={activeIndex}
            progress={progress}
            onHeadingClick={activateItem}
          />
        </div>
      </div>
    </section>
  );
}
