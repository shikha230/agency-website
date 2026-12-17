import { useState } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { MapPin, Search, Store, TrendingUp } from "lucide-react";
import CtaArrow from "../../../../components/CtaArrow";
import BusinessImpactAccordion from "./BusinessImpactAccordion";
import LocalSEOStrategyStory from "./LocalSEOStrategyStory";
import LocalSEOStatisticsInsights from "./LocalSEOStatisticsInsights";
import LocalSEOServicesOverview from "./LocalSEOServicesOverview";
import LocalSEOAIProgressCards from "./LocalSEOAIProgressCards";
import WhyChooseReachmestLocalSEO from "./WhyChooseReachmestLocalSEO";
import LocalSEOBusinessValue from "./LocalSEOBusinessValue";
import LocalSEOProcess from "./LocalSEOProcess";
import LocalSEOTechStack from "./LocalSEOTechStack";
import LocalSEOIndustries from "./LocalSEOIndustries";
import LocalSEOTestimonials from "./LocalSEOTestimonials";
import LocalSEOFaqSection from "./LocalSEOFaqSection";
import { CometCardDemo } from "../../../../components/CometCardDemo";

const trustHighlights = [
  { value: "10+", label: "Local SEO Experts" },
  { value: "$9/hr", label: "Starting Cost" },
  { value: "FREE", label: "CONSULTATION", accent: true },
  { value: "15+ YEARS", label: "Combined Experience" },
];

function StatCard({ stat, index }) {
  const [hovered, setHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlightBg = useMotionTemplate`
    radial-gradient(260px circle at ${mouseX}px ${mouseY}px,
    rgba(56, 189, 248, 0.2),
    rgba(37, 99, 235, 0.08) 45%,
    transparent 80%)
  `;

  function handleMouseMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 18, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -4, transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex cursor-default select-none flex-col justify-center overflow-hidden px-5 py-9 md:px-7 md:py-11"
      style={{
        transformStyle: "preserve-3d",
        borderRight: "1px solid rgba(255, 255, 255, 0.08)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="pointer-events-none absolute inset-0"
      />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: hovered ? 1 : 0, scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute left-0 right-0 top-0 h-[2px] origin-center bg-gradient-to-r from-transparent via-blue-500 to-cyan-300"
      />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: hovered ? 0.9 : 0 }}
        transition={{ duration: 0.35 }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-[radial-gradient(ellipse_at_bottom,rgba(37,99,235,0.32),transparent_70%)]"
      />
      <motion.div
        animate={{ y: hovered ? -3 : 0, scale: hovered ? 1.03 : 1 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className={`relative z-10 origin-left text-2xl font-light leading-none tracking-tight sm:text-3xl xl:text-[36px] ${stat.accent ? "bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent" : hovered ? "text-blue-300" : "text-white"}`}
      >
        {stat.value}
      </motion.div>
      <div className="relative z-10 mt-3.5">
        <p className="text-xs font-normal leading-snug tracking-wide text-slate-300/90 sm:text-[13px]">
          {stat.label}
        </p>
      </div>
    </motion.div>
  );
}

function LocalSearchDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto w-full max-w-[570px]"
      role="img"
      aria-label="Local search dashboard showing map visibility and nearby business results"
    >
      <div aria-hidden="true" className="absolute inset-8 rounded-full bg-cyan-400/20 blur-[90px]" />
      <div className="relative overflow-hidden rounded-[28px] border border-cyan-200/20 bg-[#08131b] p-4 shadow-[0_35px_100px_rgba(0,0,0,0.5),0_0_70px_rgba(34,211,238,0.12)] sm:p-6">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-cyan-300/10 text-cyan-200">
              <MapPin className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">Local visibility</p>
              <p className="mt-0.5 truncate text-xs text-slate-400">Your local search overview</p>
            </div>
          </div>
          <span className="shrink-0 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-[10px] font-medium text-emerald-200">
            Visibility growing
          </span>
        </div>
        <div className="relative mt-4 h-52 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d1b22] sm:h-60">
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(28deg,transparent_46%,rgba(103,232,249,.10)_47%,rgba(103,232,249,.10)_49%,transparent_50%),linear-gradient(112deg,transparent_34%,rgba(148,163,184,.08)_35%,rgba(148,163,184,.08)_37%,transparent_38%),linear-gradient(0deg,transparent_48%,rgba(148,163,184,.07)_49%,rgba(148,163,184,.07)_51%,transparent_52%)] bg-[length:140px_120px,170px_130px,100%_78px]" />
          <div className="absolute left-[12%] top-[20%] grid size-8 place-items-center rounded-full border border-white/20 bg-slate-900 text-cyan-200 shadow-lg"><Store className="size-4" /></div>
          <div className="absolute left-[48%] top-[34%] grid size-11 place-items-center rounded-full bg-cyan-300 text-slate-950 shadow-[0_0_35px_rgba(103,232,249,.45)]"><MapPin className="size-5 fill-current" /></div>
          <div className="absolute right-[17%] top-[18%] grid size-8 place-items-center rounded-full border border-white/20 bg-slate-900 text-cyan-200 shadow-lg"><Store className="size-4" /></div>
          <div className="absolute bottom-[18%] left-[24%] grid size-8 place-items-center rounded-full border border-white/20 bg-slate-900 text-cyan-200 shadow-lg"><Store className="size-4" /></div>
          <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/10 bg-[#071018]/90 p-3 backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs text-slate-200">
              <Search className="size-3.5 text-cyan-200" />
              <span className="truncate">local services near me</span>
              <span className="ml-auto shrink-0 text-emerald-300">Top results</span>
            </div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {[
            ["Map views", "Growing", "text-cyan-200"],
            ["Calls", "More", "text-emerald-300"],
            ["Local reach", "Higher", "text-blue-200"],
          ].map(([label, value, color]) => (
            <div key={label} className="min-w-0 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
              <p className="truncate text-[10px] text-slate-400 sm:text-xs">{label}</p>
              <p className={`mt-1 text-base font-semibold sm:text-lg ${color}`}>{value}</p>
            </div>
          ))}
        </div>
      </div>
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-2 top-20 hidden items-center gap-2 rounded-2xl border border-white/10 bg-[#111c25] px-4 py-3 shadow-xl sm:flex lg:-left-10"
      >
        <span className="grid size-9 place-items-center rounded-xl bg-emerald-300/10 text-emerald-200"><TrendingUp className="size-4" /></span>
        <span><span className="block text-xs font-semibold text-white">More local reach</span><span className="block text-[10px] text-slate-400">Be seen by nearby customers</span></span>
      </motion.div>
    </motion.div>
  );
}

export default function Home() {
  return (
    <main className="relative isolate overflow-hidden bg-[#02040a] text-white">
      <section className="relative px-5 pb-12 pt-32 sm:px-8 sm:pb-16 sm:pt-40 lg:px-10 lg:pb-20 lg:pt-44">
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.08, 1], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -left-48 top-0 h-[34rem] w-[34rem] rounded-full bg-blue-700/15 blur-[150px]"
        />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl"
            >
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">Local SEO Services</p>
              <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[62px]">
                Local SEO{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">Services</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg sm:leading-8">
                To help businesses reach local audiences, increase local search
                visibility, draw in potential clients, and increase calls,
                inquiries, and in-store visits, our local SEO specialists combine
                strategic optimization, location-based keyword research, Google
                Business Profile management, and customer-focused content.
              </p>
              <div className="mt-8">
                <CtaArrow href="/#contact" variant="dark">Talk to our Experts</CtaArrow>
              </div>
            </motion.div>
            <LocalSearchDashboard />
          </div>
          <section className="relative mt-12 w-full overflow-hidden border-y border-white/[0.08] bg-[#040814] sm:mt-14" style={{ perspective: "1100px" }}>
            <motion.div
              aria-hidden="true"
              animate={{ x: [-40, 60, -40], opacity: [0.16, 0.3, 0.16] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-24 right-1/4 h-[260px] w-[520px] rounded-full bg-blue-500/20 blur-3xl"
            />
            <div className="relative z-10 grid grid-cols-2 md:grid-cols-4" style={{ transformStyle: "preserve-3d" }}>
              {trustHighlights.map((stat, index) => <StatCard key={stat.label} stat={stat} index={index} />)}
            </div>
          </section>
        </div>
      </section>

      <section className="relative isolate overflow-hidden border-y border-white/[0.08] bg-[#03060d] text-white" aria-labelledby="local-seo-information-title">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 h-[30rem] w-[30rem] rounded-full bg-blue-600/10 blur-[130px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-9 px-5 py-16 sm:gap-10 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:px-10 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl text-left"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
              INFORMATION
            </p>
            <h2 id="local-seo-information-title" className="text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
              What Is Driving the Growth of the{" "}
              <span className="text-blue-400">Local SEO Services</span> in 2027?
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
              Growth in Local SEO services in 2027 is fueled by increasing
              digital competition, mobile searches, and consumers&apos;
              preference for seeking out nearby businesses on the internet.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              The local search behavior makes this even more compelling since{" "}
              <a href="https://www.brightlocal.com/research/consumer-search-behavior-speed/" target="_blank" rel="noreferrer" className="font-semibold text-cyan-300 underline decoration-cyan-300/40 underline-offset-4 transition-colors hover:text-white">
                84% of the consumers
              </a>{" "}
              seek for local business in 3 months&apos; time. With increasing use
              of artificial intelligence technology for search and mobile
              discovery, businesses are increasingly optimizing local keywords,
              Google Business Profiles, reviews, and content.
            </p>
          </motion.div>

          <div className="w-full min-w-0">
            <CometCardDemo />
          </div>
        </div>
      </section>

      <BusinessImpactAccordion />
      <LocalSEOStrategyStory />
      <LocalSEOStatisticsInsights />

      <section className="relative isolate overflow-hidden border-t border-white/[0.08] bg-[#03060d] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <motion.div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-64 w-[min(80vw,700px)] -translate-x-1/2 rounded-full bg-blue-500/[0.12] blur-[100px]" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">INTELLIGENCE AT SCALE</p>
          <h2 className="mt-4 text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Intelligence at Scale
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Improve your local search rankings, increase Google Maps visibility and attract more nearby customers with effective Local SEO strategies.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Partner with Reachmest to strengthen your local online presence and grow your business with measurable SEO results.
          </p>
          <div className="mt-8 flex justify-center">
            <CtaArrow href="/#contact" variant="dark">Get Your Free SEO Consultation</CtaArrow>
          </div>
        </motion.div>
      </section>
      <LocalSEOServicesOverview />
      <LocalSEOAIProgressCards />
      <WhyChooseReachmestLocalSEO />
      <LocalSEOBusinessValue />
      <section className="relative isolate overflow-hidden border-t border-white/[0.08] bg-[#03060d] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-64 w-[min(80vw,700px)] -translate-x-1/2 rounded-full bg-blue-500/[0.12] blur-[100px]" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Ready to Invest in <span className="text-blue-400">Local SEO?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Invest in Local SEO with Reachmest to strengthen local visibility, attract nearby customers and support long-term business growth.
          </p>
          <div className="mt-8 flex justify-center">
            <CtaArrow href="/#contact" variant="dark">Let’s Get Started</CtaArrow>
          </div>
        </motion.div>
      </section>
      <LocalSEOProcess />
      <LocalSEOTechStack />
      <LocalSEOIndustries />
      <LocalSEOTestimonials />
      <LocalSEOFaqSection />
      <section className="relative isolate overflow-hidden border-t border-white/[0.08] bg-[#03060d] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-64 w-[min(80vw,700px)] -translate-x-1/2 rounded-full bg-blue-500/[0.12] blur-[100px]" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Strengthen Your Local Presence with Us
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Connect with more nearby customers, improve your local search visibility and generate valuable business enquiries with a tailored Local SEO strategy.
          </p>
          <div className="mt-8 flex justify-center">
            <CtaArrow href="/#contact" variant="dark">Book Your Free Consultation</CtaArrow>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
