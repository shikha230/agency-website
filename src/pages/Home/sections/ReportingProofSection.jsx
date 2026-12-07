import { motion } from "framer-motion";
import UnderlineText from "../../../components/UnderlineText";
import { Check, X } from "lucide-react";

const standardReports = [
  "Impressions and clicks",
  "Cost per click",
  "Keyword ranking reports",
  "A lead count that includes spam and 10-second calls",
  "A PDF once a month",
];

const reachmestReporting = [
  <><strong>A live Client Hub</strong> with GA4, Search Console, Google Ads, Meta, Microsoft Ads and Business Profile in one place</>,
  <><strong>Revenue by source</strong>, where your sales or e-commerce data is connected</>,
  <><strong>Every form lead</strong> in one lead tracker, with the page and campaign it came from</>,
  <><strong>Every call transcribed</strong> and tagged by what the caller wanted</>,
  <><strong>Answered vs. missed calls</strong>, with voicemails tagged for a callback</>,
  <><strong>AI assistant traffic</strong> from ChatGPT and others reported as its own channel</>,
  <><strong>New reviews and your rating</strong> tracked next to calls and leads</>,
];

const proofPoints = [
  ["1.3B+", "visitors"],
  ["$2.1B+", "client revenue"],
  ["1.3M+", "leads since 2024"],
  ["10 times", "Inc. 5000"],
  ["2,100+", "client reviews"],
];

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.08 } },
};

const rowVariant = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
};

export default function ReportingProofSection() {
  return (
    <section className="relative overflow-hidden bg-[#02040a] px-[clamp(1.25rem,5vw,5rem)] py-[clamp(2.5rem,6vh,5rem)] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_25%,rgba(37,99,235,0.12),transparent_55%)]" />

      <div className="relative mx-auto max-w-6xl">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.55 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-8 max-w-3xl text-center sm:mb-10"
        >
          <h2 className="text-[28px] font-semibold leading-[1.2] tracking-tight sm:text-[32px]">
            Agencies sell clicks and leads.
            <br />
            <UnderlineText className="bg-gradient-to-r from-[#4da4f4] to-[#28c4dc] bg-clip-text text-transparent">We show you what they earned you.</UnderlineText>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-[1.65] text-[#aeb9c6] sm:text-[15px]">
            A monthly report full of impressions does not tell you if the phone rang or the sale closed. Reachmest&apos;s Client Hub follows each lead from the ad or search result to the call, the form, and, where you track it, the revenue.
          </p>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.99 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="blue-backlight transition-[filter] duration-300 motion-reduce:transition-none grid overflow-hidden rounded-2xl border border-white/10 bg-[#071827] shadow-[0_20px_55px_rgba(0,0,0,0.28)] md:grid-cols-[0.9fr_1.2fr]"
        >
          <div className="bg-[#082b45] p-5 sm:p-7">
            <h3 className="mb-4 text-sm font-semibold text-slate-200">What most agencies report:</h3>
            <motion.ul
              variants={listVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="m-0 list-none space-y-3 p-0"
            >
              {standardReports.map((item) => (
                <motion.li key={item} variants={rowVariant} className="flex items-start gap-2.5 text-xs leading-[1.55] text-slate-300 sm:text-[13px]">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-rose-400/15 text-rose-300">
                    <X size={10} strokeWidth={2.5} />
                  </span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <div className="border-t border-white/10 bg-[#0b1e2b] p-5 sm:p-7 md:border-l md:border-t-0">
            <h3 className="mb-4 text-sm font-semibold text-white">What Reachmest delivers:</h3>
            <motion.ul
              variants={listVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="m-0 list-none space-y-2.5 p-0"
            >
              {reachmestReporting.map((item, index) => (
                <motion.li key={index} variants={rowVariant} className="flex items-start gap-2.5 text-xs leading-[1.5] text-slate-300 sm:text-[13px]">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-300">
                    <Check size={10} strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-[10px] text-slate-400 sm:mt-6 sm:text-[11px]"
        >
          {proofPoints.map(([value, label], index) => (
            <li key={label} className="flex items-center gap-2">
              <span><strong className="font-semibold text-slate-100">{value}</strong> {label}</span>
              {index < proofPoints.length - 1 && <span aria-hidden="true" className="text-blue-400">•</span>}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
