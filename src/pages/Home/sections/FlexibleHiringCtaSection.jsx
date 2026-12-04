import { motion } from "framer-motion";

const ringSizes = [260, 420, 580, 740, 900];

export default function FlexibleHiringCtaSection() {
  return (
    <section
      id="contact"
      className="relative bg-[#02040a] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#091224] via-[#060913] to-[#081021] px-6 py-16 text-center shadow-[0_30px_80px_rgba(2,6,23,0.85)] sm:px-12 sm:py-20 lg:py-24"
        >
          {/* Subtle ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/15 blur-[110px]"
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

          {/* Centered Heading, Description & CTA */}
          <div className="relative z-10 mx-auto max-w-3xl">
            <h2 className="text-3xl font-semibold leading-[1.18] tracking-tight sm:text-4xl lg:text-[42px]">
              <span className="text-[#4b8bf5]">
                Flexible Hiring. Dedicated Expertise.
              </span>{" "}
              <span className="text-white">Better Growth.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-300/90 sm:text-[15px]">
              Whether you’re looking to supplement your marketing team or your
              development team, you can do both with the professionals who align
              with your requirements and business goals.
            </p>

            <div className="mt-8 flex justify-center">
              <motion.a
                href="#contact"
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center justify-center rounded-full bg-[#3b82f6] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(59,130,246,0.55),0_10px_25px_rgba(37,99,235,0.45)] transition-colors duration-300 hover:bg-[#4f8ff7] hover:shadow-[0_0_40px_rgba(59,130,246,0.75),0_14px_32px_rgba(37,99,235,0.55)]"
              >
                Book a 10 Minute Call
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
