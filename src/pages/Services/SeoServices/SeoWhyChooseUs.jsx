import { motion } from "framer-motion";

const reasons = [
  {
    title: "Transparent Roadmaps",
    description:
      "Clear monthly priorities covering technical fixes, content production, and link acquisition—no black-box retainers.",
  },
  {
    title: "Revenue-First Reporting",
    description:
      "We track keyword movement alongside qualified pipeline, calls, and ecommerce revenue so ROI is always visible.",
  },
  {
    title: "Algorithm-Resilient Strategy",
    description:
      "Built on helpful content, clean site architecture, and editorial authority designed to hold rankings through core updates.",
  },
  {
    title: "Dedicated SEO Specialists",
    description:
      "Collaborate directly with technical SEOs, content strategists, and outreach specialists aligned to your market.",
  },
];

export default function SeoWhyChooseUs() {
  return (
    <section className="px-5 pt-20 sm:px-8 sm:pt-24 lg:px-10 lg:pt-28">
      <div className="mx-auto max-w-7xl">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 max-w-2xl sm:mb-10"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-blue-400">
            Why Reachmest SEO
          </p>
          <h2 className="text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
            Built for compounding{" "}
            <span className="text-cyan-300">organic returns</span>
          </h2>
        </motion.header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#0a1020] via-[#070a13] to-[#05070d] p-6"
            >
              <span className="text-xs font-semibold text-blue-400">
                0{index + 1}
              </span>
              <h3 className="mt-3 text-lg font-medium tracking-tight text-white">
                {reason.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
