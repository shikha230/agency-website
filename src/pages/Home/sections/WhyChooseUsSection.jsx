import { motion } from "framer-motion";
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
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-[#f8fafc] px-5 py-20 text-[#101b25] sm:px-8 sm:py-24 lg:px-10 lg:py-28"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[min(90vw,900px)] -translate-x-1/2 rounded-full bg-blue-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 text-center sm:mb-12"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-blue-600">Why Reachmest</p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[42px]">
            Why Global Brands Choose <span className="bg-gradient-to-r from-blue-700 to-cyan-500 bg-clip-text text-transparent">Reachmest</span>
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Partnering with ambitious businesses across North America, Europe, and the Middle East.
          </p>
        </motion.header>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.16 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-7"
        >
          {reasons.map(({ title, icon: Icon }, index) => (
            <motion.article
              key={title}
              variants={card}
              whileHover={{ y: -5, scale: 1.01 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className={`group flex min-h-[112px] items-center gap-5 rounded-xl border bg-white px-5 py-5 shadow-[0_5px_18px_rgba(15,23,42,0.025)] transition-[border-color,box-shadow] duration-300 hover:border-blue-300 hover:shadow-[0_14px_32px_rgba(30,100,220,0.10)] sm:min-h-[132px] sm:gap-6 sm:px-7 ${
                index === 0 ? "border-blue-200" : "border-slate-200"
              }`}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white sm:h-14 sm:w-14">
                <Icon size={27} strokeWidth={1.55} />
              </span>
              <h3 className="max-w-[290px] text-base font-medium leading-7 text-slate-800 sm:text-lg">{title}</h3>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
