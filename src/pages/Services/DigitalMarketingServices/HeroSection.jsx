import { motion } from "framer-motion";
import {
  Bot,
  ChartNoAxesCombined,
  Search,
  Workflow,
} from "lucide-react";
import CtaArrow from "../../../components/CtaArrow";

function MarketingDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto w-full max-w-[590px]"
      role="img"
      aria-label="Illustration of digital marketing analytics, search, growth, and automation"
    >
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-8 rounded-full bg-blue-500/20 blur-[90px]"
      />

      <div className="relative overflow-hidden rounded-[26px] border border-blue-300/20 bg-gradient-to-br from-[#101d37] via-[#080e1b] to-[#05070d] p-4 shadow-[0_35px_100px_rgba(0,0,0,0.55),0_0_60px_rgba(37,99,235,0.12)] sm:p-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
              <ChartNoAxesCombined className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">Growth dashboard</p>
              <p className="mt-0.5 text-[11px] text-slate-400">Marketing overview</p>
            </div>
          </div>
          <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-[10px] font-medium text-emerald-200">
            Strategy in motion
          </span>
        </div>

        <div className="grid gap-3 py-4 sm:grid-cols-[1.25fr_0.75fr]">
          <div className="rounded-2xl border border-white/[0.08] bg-[#080d18]/80 p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-300">Organic visibility</p>
                <p className="mt-1 text-[11px] text-slate-500">Search performance</p>
              </div>
              <Search className="h-4 w-4 text-cyan-300" />
            </div>
            <div className="mt-5 h-28 overflow-hidden rounded-lg bg-[linear-gradient(to_bottom,rgba(148,163,184,.08)_1px,transparent_1px)] bg-[length:100%_25%]">
              <svg
                viewBox="0 0 360 112"
                preserveAspectRatio="none"
                className="h-full w-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="marketing-chart-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity=".28" />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 94 C28 91 34 78 61 82 S97 70 122 73 S160 51 185 60 S219 42 246 47 S285 26 310 33 S340 18 360 12 V112 H0 Z"
                  fill="url(#marketing-chart-fill)"
                />
                <path
                  d="M0 94 C28 91 34 78 61 82 S97 70 122 73 S160 51 185 60 S219 42 246 47 S285 26 310 33 S340 18 360 12"
                  fill="none"
                  stroke="#38bdf8"
                  strokeLinecap="round"
                  strokeWidth="3"
                />
                <circle cx="310" cy="33" r="5" fill="#67e8f9" />
              </svg>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
            <div className="rounded-2xl border border-white/[0.08] bg-[#080d18]/80 p-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-200">
                <Bot className="h-4 w-4" />
              </span>
              <p className="mt-3 text-xs font-medium text-slate-200">AI insights</p>
              <p className="mt-1 text-[10px] text-slate-500">Research &amp; strategy</p>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-[#080d18]/80 p-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-400/10 text-blue-200">
                <Workflow className="h-4 w-4" />
              </span>
              <p className="mt-3 text-xs font-medium text-slate-200">Automation</p>
              <p className="mt-1 text-[10px] text-slate-500">Connected workflows</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
          {["SEO", "Performance", "Content", "Social"].map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-medium text-slate-300"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-3 top-1/4 hidden items-center gap-2 rounded-xl border border-blue-300/20 bg-[#0a1222]/95 px-3 py-2.5 text-xs text-slate-200 shadow-xl backdrop-blur-md sm:flex lg:-left-7"
      >
        <Search className="h-4 w-4 text-cyan-300" />
        Search strategy
      </motion.div>
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-2 bottom-1/4 hidden items-center gap-2 rounded-xl border border-cyan-300/20 bg-[#0a1222]/95 px-3 py-2.5 text-xs text-slate-200 shadow-xl backdrop-blur-md sm:flex lg:-right-6"
      >
        <ChartNoAxesCombined className="h-4 w-4 text-blue-300" />
        Measurable growth
      </motion.div>
    </motion.div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative px-5 pb-12 pt-32 sm:px-8 sm:pb-16 sm:pt-40 lg:px-10 lg:pb-20 lg:pt-44">
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.08, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-48 top-0 h-[34rem] w-[34rem] rounded-full bg-blue-700/15 blur-[150px]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
            DIGITAL MARKETING SERVICES
          </p>
          <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[62px]">
            Digital Marketing{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Services
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg sm:leading-8">
            Whether it is SEO or performance marketing, or marketing using AI
            and marketing automation, we have experienced digital marketing
            professionals who devise evidence-based marketing strategies that
            understand consumer behaviour and bring about business growth.
          </p>
          <div className="mt-8">
            <CtaArrow href="/#contact" variant="dark">
              Consult Our Marketing Experts
            </CtaArrow>
          </div>
        </motion.div>

        <MarketingDashboard />
      </div>
    </section>
  );
}
