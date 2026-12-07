import { motion } from "framer-motion";
import UnderlineText from "../../../components/UnderlineText";
import {
  Blocks,
  Boxes,
  HeartHandshake,
  Layers3,
  Network,
  Workflow,
} from "lucide-react";

const reasons = [
  { title: "Precision-Built for Product Success", icon: Blocks },
  { title: "Dedicated CoEs for Scalable Delivery", icon: Workflow },
  { title: "Cross-Functional, Outcome-Focused Teams", icon: Network },
  { title: "Robust Architecture, Built to Scale", icon: Boxes },
  { title: "Impeccable Quality, On-Time Delivery", icon: HeartHandshake },
  { title: "Human-Centric Design & UX Excellence", icon: Layers3 },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } },
};

const card = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-[#02040a] px-[clamp(1.25rem,5vw,5rem)] py-[clamp(2.5rem,6vh,5rem)] text-white"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[min(90vw,900px)] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 text-left sm:mb-12"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-blue-400">Why Reachmest</p>
          <h2 className="text-[28px] font-semibold leading-[1.2] tracking-tight sm:text-[32px]">
            Why Global Brands Choose <UnderlineText className="bg-gradient-to-r from-[#4da4f4] to-[#28c4dc] bg-clip-text text-transparent">Reachmest</UnderlineText>
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-[1.65] text-[#aeb9c6] sm:text-[15px]">
            Partnering with ambitious businesses across North America, Europe, and the Middle East.
          </p>
        </motion.header>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.16 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6"
        >
          {reasons.map(({ title, icon: Icon }, index) => (
            <motion.article
              key={title}
              variants={card}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className={`blue-backlight group flex min-h-[112px] items-center gap-5 rounded-xl border bg-[#071827]/85 px-5 py-5 shadow-[0_8px_26px_rgba(0,0,0,0.18)] transition-[border-color,background-color,box-shadow,filter] duration-300 hover:border-blue-400/50 hover:bg-[#0b2436] hover:shadow-[0_14px_34px_rgba(37,99,235,0.16)] sm:min-h-[132px] sm:gap-6 sm:px-7 ${
                index === 0 ? "border-blue-400/40" : "border-white/10"
              }`}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300 transition-colors duration-300 group-hover:bg-blue-500/20 group-hover:text-cyan-300 sm:h-14 sm:w-14">
                <Icon size={27} strokeWidth={1.55} />
              </span>
              <h3 className="max-w-[290px] text-base font-medium leading-7 text-slate-100 sm:text-lg">{title}</h3>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
