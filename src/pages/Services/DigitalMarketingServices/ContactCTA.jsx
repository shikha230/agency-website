import { motion } from "framer-motion";
import CtaArrow from "../../../components/CtaArrow";

export default function ContactCTA({
  eyebrow = "Let's get started",
  title = "Ready to Grow Your Business?",
  description = "Let's build a smarter digital marketing strategy that drives measurable business growth.",
  ctaLabel = "Consult Our Marketing Experts",
}) {
  return (
    <section className="px-5 pt-20 sm:px-8 sm:pt-24 lg:px-10 lg:pt-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#0b1830] via-[#071020] to-[#05070d] px-6 py-12 text-center shadow-[0_24px_70px_rgba(2,6,23,0.5)] sm:px-12 sm:py-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-56 w-[min(80vw,700px)] -translate-x-1/2 rounded-full bg-blue-500/15 blur-[100px]"
        />
        <div className="relative mx-auto max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-blue-300">
            {eyebrow}
          </p>
          <h2 className="text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {description}
          </p>
          <div className="mt-7 flex justify-center">
            <CtaArrow href="/#contact" variant="dark">
              {ctaLabel}
            </CtaArrow>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
