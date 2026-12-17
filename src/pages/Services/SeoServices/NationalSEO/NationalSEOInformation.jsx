
import { useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

const marketingStats = [
  {
    id: 1,
    title: "Brands using website, blog & SEO marketing",
    percentage: "44.6%",
    width: "100%",
  },
  {
    id: 2,
    title: "Marketers planning to increase investment in 2026",
    percentage: "35.4%",
    width: "79.4%",
  },
];

export default function NationalSEOInformation() {
  const [cardHovered, setCardHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(useTransform(tiltY, [-0.5, 0.5], [8, -8]), {
    stiffness: 150,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 150,
    damping: 22,
  });
  const spotlightBackground = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, rgba(34, 211, 238, 0.18), rgba(59, 130, 246, 0.08) 45%, transparent 80%)`;

  function handleCardMouseMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
    tiltX.set(x - 0.5);
    tiltY.set(y - 0.5);
  }

  function handleCardMouseLeave() {
    setCardHovered(false);
    tiltX.set(0);
    tiltY.set(0);
  }

  return (
    <section
      className="relative w-full overflow-hidden px-5 py-20 md:px-10 md:py-28 lg:px-[5%]"
      style={{
        backgroundColor: "#040814",
        perspective: "1200px",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {/* Background Blue Glow */}
      <motion.div
        aria-hidden="true"
        animate={{
          x: [-40, 40, -40],
          opacity: [0.12, 0.25, 0.12],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -top-32 right-1/4 h-[350px] w-[500px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.4), transparent 70%)",
        }}
      />

      <motion.div
        aria-hidden="true"
        animate={{
          x: [30, -30, 30],
          opacity: [0.08, 0.18, 0.08],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute bottom-0 left-0 h-[300px] w-[400px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.2), transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 md:mb-16"
        >
          <span className="mb-5 inline-flex items-center gap-3 text-xs font-semibold tracking-[4px] text-cyan-400 md:text-sm">
            <span className="h-[2px] w-8 bg-gradient-to-r from-blue-500 to-cyan-400" />
            INFORMATION
          </span>

          <h2 className="max-w-4xl text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-[52px]">
            How Is National SEO Transforming
            <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
              the National Markets?
            </span>
          </h2>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.85,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="space-y-6"
          >
            <p className="text-[15px] leading-[1.9] text-slate-300 md:text-[17px]">
              National SEO helps businesses strengthen their
              presence within domestic markets by targeting
              country-specific search intent, reaching relevant
              audiences, and improving search rankings.
            </p>

            <p className="text-[15px] leading-[1.9] text-slate-300 md:text-[17px]">
              Investment in search visibility is also gaining
              importance among businesses.{" "}
              <a
                href="https://blog.hubspot.com/marketing/marketing-budget-percentage"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-cyan-400 underline decoration-blue-500/40 underline-offset-4 transition-colors hover:text-blue-400"
              >
                44.6% of brands
              </a>{" "}
              use website, blog, and SEO marketing, while
              35.4% of marketers plan to increase investment
              in these channels in 2026.
            </p>

            <p className="text-[15px] leading-[1.9] text-slate-300 md:text-[17px]">
              This growing adoption highlights the importance
              of national SEO in helping businesses attract
              domestic customers, strengthen organic visibility,
              and compete effectively within their target markets.
            </p>

            {/* Bottom Accent */}
            <div className="flex items-center gap-3 pt-3">
              <div className="h-[2px] w-12 bg-gradient-to-r from-blue-500 to-cyan-400" />
              <span className="text-xs font-medium tracking-[2px] text-slate-400">
                GROW YOUR NATIONAL REACH
              </span>
            </div>
          </motion.div>

          {/* Right Statistics Card */}
          <div className="w-full">
            <motion.div
              onMouseMove={handleCardMouseMove}
              onMouseEnter={() => setCardHovered(true)}
              onMouseLeave={handleCardMouseLeave}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{
                y: -4,
                transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative w-full overflow-hidden rounded-2xl border p-5 shadow-2xl sm:p-8 md:p-9"
              style={{
                backgroundColor: "#080f20",
                borderColor: "rgba(96,165,250,0.18)",
                boxShadow: "0 20px 70px rgba(0,0,0,0.35)",
                transformStyle: "preserve-3d",
                transformPerspective: 1200,
                rotateX,
                rotateY,
              }}
            >
                {/* Interactive Cursor Spotlight */}
                <motion.div
                  aria-hidden="true"
                  style={{ background: spotlightBackground }}
                  animate={{ opacity: cardHovered ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="pointer-events-none absolute inset-0 z-0"
                />

                {/* Animated Neon Top Border */}
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    scaleX: cardHovered ? 1 : 0,
                    opacity: cardHovered ? 1 : 0,
                  }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #3b82f6, #22d3ee, #3b82f6, transparent)",
                  }}
                  className="pointer-events-none absolute left-0 right-0 top-0 z-20 h-[2px] origin-center"
                />

                {/* Bottom Blue Glow */}
                <motion.div
                  aria-hidden="true"
                  animate={{ opacity: cardHovered ? 0.9 : 0 }}
                  transition={{ duration: 0.35 }}
                  style={{
                    background:
                      "radial-gradient(ellipse at bottom, rgba(59,130,246,0.32), transparent 70%)",
                  }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-16"
                />

                {/* Card Glow */}
                <div
                  className="pointer-events-none absolute -right-20 -top-24 z-0 h-64 w-64 rounded-full blur-3xl"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(37,99,235,0.2), transparent 70%)",
                  }}
                />

                <div className="relative z-10">

                  {/* Card Heading */}
                  <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold text-white sm:text-xl">
                      Most-Leveraged Marketing Channels
                    </h3>

                    <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-[10px] font-semibold tracking-wider text-cyan-300">
                      2026
                    </span>
                  </div>

                  <div className="mb-8 h-px w-full bg-gradient-to-r from-blue-500/40 via-cyan-400/20 to-transparent" />

                  {/* Statistics */}
                  <div className="flex flex-col gap-8">
                    {marketingStats.map((stat, index) => (
                      <motion.div
                        key={stat.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.7,
                          delay: index * 0.2,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="w-full"
                      >
                        <p className="mb-3 text-sm font-medium leading-relaxed text-slate-200 sm:text-base">
                          {stat.title}
                        </p>

                        <div className="flex items-center gap-3 sm:gap-4">

                          {/* Animated Bar */}
                          <div className="h-10 flex-1 overflow-hidden rounded-sm bg-slate-800/80 sm:h-12">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: stat.width }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 1.5,
                                delay: index * 0.2 + 0.2,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="flex h-full items-center rounded-sm pl-1"
                              style={{
                                background:
                                  "linear-gradient(90deg, #2563eb, #3b82f6, #22d3ee)",
                              }}
                            >
                              <span className="flex h-8 w-8 min-w-8 items-center justify-center rounded-full bg-[#040814] text-sm font-bold text-cyan-300 shadow-lg sm:h-10 sm:w-10 sm:min-w-10">
                                {stat.id}
                              </span>
                            </motion.div>
                          </div>

                          {/* Percentage */}
                          <span className="min-w-[55px] text-base font-bold tabular-nums text-white sm:text-xl">
                            {stat.percentage}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Card Footer */}
                  <div className="mt-9 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="text-[8px] font-semibold tracking-[1.5px] text-slate-400 sm:text-[10px]">
                      MARKETING INVESTMENT TRENDS
                    </span>

                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
                      <span className="text-[10px] font-medium tracking-wider text-cyan-300">
                        INSIGHTS
                      </span>
                    </div>
                  </div>

                </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
