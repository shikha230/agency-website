import { AnimatePresence, motion } from "framer-motion";
import {
  ChartNoAxesCombined,
  Globe,
  HeartHandshake,
  Target,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { useState } from "react";

const features = [
  {
    title: "Increase Digital Footprint",
    description:
      "Establish your business's online footprint by increasing its presence on search engines, social media and online ads, thus making it easier for your customers to find you.",
    icon: Globe,
  },
  {
    title: "Reach Target Audience",
    description:
      "Reaching the right customers is achieved by conducting audience research and understanding customer behaviour and targeting.",
    icon: Users,
  },
  {
    title: "Create Qualified Leads and Business Opportunities",
    description:
      "Creating leads and business opportunities by attracting potential clients through effective SEO, online content creation and landing pages that convert prospects into actual customers.",
    icon: Target,
  },
  {
    title: "Make Better Marketing Investments",
    description:
      "Take advantage of targeted marketing campaigns, budgeting, and analytics to use your investments smartly.",
    icon: Wallet,
  },
  {
    title: "Measure, Analyze and Optimize Performance",
    description:
      "Monitor key marketing metrics, customer behaviour and look for opportunities for performance improvement.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Develop Robust Customer Relationships",
    description:
      "Provide consistent experience for the brand by using such techniques as personalized content, social media interaction, email marketing and automatic communications.",
    icon: HeartHandshake,
  },
  {
    title: "Drive Sustainable Business Growth",
    description:
      "Combine SEO, PPC, content marketing, social media and AI technologies into one powerful digital marketing approach.",
    icon: TrendingUp,
  },
];

const marketingImage =
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85";

export default function WhyChooseUs() {
  const [activeFeature, setActiveFeature] = useState(null);

  const canHover = () =>
    window.innerWidth >= 768 &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  return (
    <section className="relative mt-20 overflow-hidden border-y border-white/[0.08] bg-[#05070d] px-5 py-16 sm:mt-24 sm:px-8 sm:py-20 lg:mt-28 lg:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[130px]"
      />
      <div className="relative mx-auto max-w-7xl">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-10 max-w-3xl text-center sm:mb-12"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
            WHY DIGITAL MARKETING
          </p>
          <h2 className="text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
            What Digital Marketing Means For Your Business
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Digital marketing includes helping companies reach the right target
            audience, enhancing brand recognition and creating business
            opportunities.
          </p>
        </motion.header>

        <div className="grid items-start gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="group relative min-h-[360px] overflow-hidden rounded-3xl border border-white/10 bg-[#081225] sm:min-h-[440px] lg:min-h-[590px]"
          >
            <img
              src={marketingImage}
              alt="Digital marketing analytics displayed on a laptop"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#03060d] via-[#03060d]/35 to-transparent"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#050914]/65 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-200 backdrop-blur-md">
                <ChartNoAxesCombined className="h-3.5 w-3.5" aria-hidden="true" />
                Strategy in action
              </span>
            </div>
          </motion.div>

          <div className="grid items-start gap-3 sm:grid-cols-2 sm:gap-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isActive = activeFeature === index;
              const descriptionId = `marketing-feature-description-${index}`;

              return (
                <motion.article
                  key={feature.title}
                  layout
                  transition={{
                    layout: {
                      duration: 0.38,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }}
                  onMouseEnter={() => {
                    if (canHover()) setActiveFeature(index);
                  }}
                  onMouseLeave={() => {
                    if (canHover()) {
                      setActiveFeature((current) =>
                        current === index ? null : current
                      );
                    }
                  }}
                  className={`self-start overflow-hidden rounded-2xl border bg-[#101116] transition-[border-color,background-color,box-shadow] duration-300 ${
                    isActive
                      ? "border-blue-400/40 bg-[#111824] shadow-[0_14px_38px_rgba(37,99,235,0.12)]"
                      : "border-white/10 hover:border-white/20"
                  } ${index === features.length - 1 ? "sm:col-span-2" : ""}`}
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={isActive ? descriptionId : undefined}
                    onClick={() => {
                      if (!canHover()) {
                        setActiveFeature((current) =>
                          current === index ? null : index
                        );
                      }
                    }}
                    onFocus={() => {
                      if (canHover()) setActiveFeature(index);
                    }}
                    onBlur={(event) => {
                      if (
                        canHover() &&
                        !event.currentTarget.parentElement?.contains(
                          event.relatedTarget
                        )
                      ) {
                        setActiveFeature((current) =>
                          current === index ? null : current
                        );
                      }
                    }}
                    className="flex min-h-[106px] w-full items-center gap-4 px-4 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-300 sm:px-5"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-500/10 text-indigo-300">
                      <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold leading-snug text-white sm:text-base">
                      {feature.title}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.p
                        id={descriptionId}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="px-4 pb-5 pl-[4.75rem] text-xs leading-relaxed text-slate-400 sm:px-5 sm:pb-6 sm:pl-[5.25rem] sm:text-sm"
                      >
                        {feature.description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
