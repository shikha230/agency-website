import { motion } from "framer-motion";
import { ArrowDownRight, Globe2, Link2, Search, TrendingUp } from "lucide-react";
import CtaArrow from "../../../components/CtaArrow";
import UnderlineText from "../../../components/UnderlineText";

function SeoDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto w-full max-w-[590px]"
      role="img"
      aria-label="Illustration of organic search rankings, technical health, and authority growth"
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
              <TrendingUp className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">SEO Command Center</p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Rankings, crawl health &amp; authority
              </p>
            </div>
          </div>
          <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-[10px] font-medium text-emerald-200">
            Organic growth
          </span>
        </div>

        <div className="grid gap-3 py-4 sm:grid-cols-[1.25fr_0.75fr]">
          <div className="rounded-2xl border border-white/[0.08] bg-[#080d18]/80 p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-300">Organic traffic</p>
                <p className="mt-1 text-[11px] text-slate-500">Non-branded search</p>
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
                  <linearGradient id="seo-chart-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity=".28" />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 96 C32 90 54 84 82 76 S126 68 158 58 S204 44 242 36 S296 22 360 10 V112 H0 Z"
                  fill="url(#seo-chart-fill)"
                />
                <path
                  d="M0 96 C32 90 54 84 82 76 S126 68 158 58 S204 44 242 36 S296 22 360 10"
                  fill="none"
                  stroke="#38bdf8"
                  strokeLinecap="round"
                  strokeWidth="3"
                />
                <circle cx="315" cy="20" r="5" fill="#67e8f9" />
              </svg>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
            <div className="rounded-2xl border border-white/[0.08] bg-[#080d18]/80 p-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-200">
                <Globe2 className="h-4 w-4" />
              </span>
              <p className="mt-3 text-xs font-medium text-slate-200">Local to Global</p>
              <p className="mt-1 text-[10px] text-slate-500">Multi-market reach</p>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-[#080d18]/80 p-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-400/10 text-blue-200">
                <Link2 className="h-4 w-4" />
              </span>
              <p className="mt-3 text-xs font-medium text-slate-200">Domain Authority</p>
              <p className="mt-1 text-[10px] text-slate-500">Editorial backlinks</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 border-t border-white/10 pt-4 text-center">
          <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-2 py-2.5">
            <p className="text-xs font-semibold text-white">Local &amp; Map</p>
            <p className="mt-0.5 text-[10px] text-slate-400">Pack visibility</p>
          </div>
          <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-2 py-2.5">
            <p className="text-xs font-semibold text-cyan-300">Technical</p>
            <p className="mt-0.5 text-[10px] text-slate-400">Core Web Vitals</p>
          </div>
          <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-2 py-2.5">
            <p className="text-xs font-semibold text-white">Ecommerce</p>
            <p className="mt-0.5 text-[10px] text-slate-400">Product intent</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function SeoHeroSection() {
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-40 lg:px-10 lg:pt-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 -z-10 h-[34rem] w-[34rem] rounded-full bg-blue-600/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-40 -z-10 h-[24rem] w-[24rem] rounded-full bg-cyan-500/10 blur-[130px]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
            SEO Services
          </p>
          <h1 className="text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Rank Higher With{" "}
            <UnderlineText className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Search Engine Optimization
            </UnderlineText>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Fine-tune your website for sustainable organic growth. From local
            map packs and national campaigns to international expansion,
            ecommerce catalogs, technical foundations, and authoritative link
            building—we turn search intent into qualified revenue.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <CtaArrow href="/#contact" variant="dark">
              Get a Free SEO Audit
            </CtaArrow>
            <a
              href="#seo-specialties"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-white"
            >
              Explore 6 SEO Specialties
              <ArrowDownRight className="h-4 w-4 text-cyan-300" />
            </a>
          </div>
        </motion.div>

        <SeoDashboard />
      </div>
    </section>
  );
}
