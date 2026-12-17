
import { motion } from "framer-motion";
import {
  ShoppingCart,
  TrendingUp,
  Target,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import CtaArrow from "../../../../components/CtaArrow";

import StatsSection from "./StatsSection";

function EcommerceSearchDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        duration: 0.7,
        delay: 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="relative mx-auto w-full max-w-[570px]"
      role="img"
      aria-label="E-commerce SEO analytics dashboard showing online store search performance"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-8 rounded-full bg-blue-500/20 blur-[90px]"
      />

      {/* Dashboard Card */}
      <div className="relative overflow-hidden rounded-[28px] border border-blue-300/20 bg-gradient-to-br from-[#111b35] via-[#080e1b] to-[#05070d] p-4 shadow-[0_35px_100px_rgba(0,0,0,0.55),0_0_60px_rgba(37,99,235,0.14)] sm:p-6">

        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-400/10 text-blue-200">
              <ShoppingCart className="size-5" />
            </span>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">
                Ecommerce growth overview
              </p>
              <p className="mt-0.5 truncate text-xs text-slate-400">
                Organic search · Online Store
              </p>
            </div>
          </div>

          <span className="shrink-0 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-[10px] font-medium text-emerald-200">
            STORE GROWTH
          </span>
        </div>

        {/* Organic Sessions */}
        <div className="mt-4 rounded-2xl border border-white/[0.08] bg-[#080d18]/80 p-4 sm:p-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-slate-300">
                Ecommerce organic traffic
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                Product search visibility
              </p>
            </div>

            <TrendingUp className="size-4 text-cyan-300" />
          </div>

          <div className="mt-5 h-32 overflow-hidden rounded-lg bg-[linear-gradient(to_bottom,rgba(148,163,184,.08)_1px,transparent_1px)] bg-[length:100%_25%] sm:h-36">
            <svg
              viewBox="0 0 360 112"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="ecommerce-chart-fill"
                  x1="0"
                  x2="0"
                  y1="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity=".3" />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                </linearGradient>
              </defs>

              <path
                d="M0 96 C32 90 54 84 82 76 S126 68 158 58 S204 44 242 36 S296 22 360 10 V112 H0 Z"
                fill="url(#ecommerce-chart-fill)"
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

          <div className="mt-3 flex justify-between text-[10px] text-slate-500">
            <span>Products</span>
            <span>Categories</span>
            <span>Conversions</span>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/[0.08] bg-[#080d18]/80 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-300">
                Product visibility
              </p>
              <Target className="size-4 text-blue-200" />
            </div>

            <p className="mt-3 text-2xl font-semibold text-white">
              Growing
            </p>

            <p className="mt-1 text-[10px] text-emerald-300">
              Better product rankings
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#080d18]/80 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-300">
                Store performance
              </p>
              <ShieldCheck className="size-4 text-cyan-200" />
            </div>

            <p className="mt-3 text-2xl font-semibold text-white">
              Optimized
            </p>

            <p className="mt-1 text-[10px] text-slate-500">
              Conversion-focused SEO
            </p>
          </div>
        </div>
      </div>

      {/* Floating Opportunity Card */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-2 bottom-16 hidden rounded-2xl border border-white/10 bg-[#111827] px-4 py-3 shadow-xl sm:block lg:-right-9"
      >
        <p className="text-[10px] text-slate-400">
          Ecommerce opportunity
        </p>

        <p className="mt-1 flex items-center gap-2 text-xs font-semibold text-white">
          <Sparkles className="size-3.5 text-cyan-200" />
          More product discovery
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function EcommerceSEO() {
  return (
    <main className="relative isolate overflow-hidden bg-[#02040a] text-white">

      {/* Hero Section */}
      <section className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-40 lg:px-10 lg:pt-44">

        {/* Background Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-24 -z-10 size-[34rem] rounded-full bg-blue-600/20 blur-[135px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 top-48 -z-10 size-[25rem] rounded-full bg-cyan-500/10 blur-[130px]"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">

          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-blue-300">
              E-Commerce SEO Services
            </p>

            <h1 className="max-w-3xl text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              Grow Your Online Store.{" "}
              <span className="bg-gradient-to-r from-blue-300 via-cyan-300 to-sky-200 bg-clip-text text-transparent">
                Drive More Sales.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:mt-7 sm:text-lg">
              Whether it is product page optimization, ecommerce keyword
              research, technical SEO, or conversion-focused strategies,
              our expert SEO professionals develop data-driven approaches
              that understand online shopping behaviour, attract potential
              customers, and drive ecommerce business growth.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <CtaArrow href="/#contact" variant="dark">
                Grow with Ecommerce SEO
              </CtaArrow>
            </div>
          </motion.div>

          {/* Ecommerce SEO Dashboard */}
          <EcommerceSearchDashboard />

        </div>
      </section>

      {/* Other SEO Sections */}
      <StatsSection />

    </main>
  );
}
