import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  BarChart3,
  BookOpenText,
  Check,
  ChevronDown,
  CircleHelp,
  Code2,
  Crosshair,
  FileSearch,
  Gauge,
  Globe2,
  Layers3,
  Link2,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import CtaArrow from "../../../../components/CtaArrow";

const solutions = [
  {
    icon: Search,
    title: "Search opportunity mapping",
    description: "Prioritize nationwide topics and commercial searches that align with your business goals.",
  },
  {
    icon: Layers3,
    title: "Scalable site architecture",
    description: "Organize important pages and topic hubs so people and search engines can find their way.",
  },
  {
    icon: BookOpenText,
    title: "Content that earns attention",
    description: "Create useful pages that answer real questions and establish your expertise at scale.",
  },
  {
    icon: Code2,
    title: "Technical performance",
    description: "Strengthen crawlability, indexation, site speed, and the foundations behind organic growth.",
  },
  {
    icon: Link2,
    title: "Authority development",
    description: "Build brand credibility through relevant digital PR, partnerships, and editorial opportunities.",
  },
  {
    icon: BarChart3,
    title: "Growth measurement",
    description: "Understand how organic visibility supports qualified traffic, leads, and business outcomes.",
  },
];

const process = [
  ["01", "Find the opportunity", "Understand your market, audience, current performance, and competitive landscape."],
  ["02", "Set the foundations", "Prioritize technical fixes, site structure, and a measurable roadmap for growth."],
  ["03", "Build authority", "Develop valuable content and strengthen the signals that earn broader visibility."],
  ["04", "Learn and scale", "Measure performance, share insights, and invest in the strategies gaining traction."],
];

const faqs = [
  {
    question: "What is national SEO?",
    answer:
      "National SEO focuses on improving organic visibility across a country rather than concentrating on one city or service area. It typically combines keyword strategy, technical improvements, valuable content, and authority building.",
  },
  {
    question: "How is national SEO different from local SEO?",
    answer:
      "National SEO targets broader audiences and competitive, non-location-specific searches. Local SEO focuses on visibility within a particular geographic area and map results.",
  },
  {
    question: "When should we expect organic growth?",
    answer:
      "Results depend on your starting point, competition, and the work required. We agree on priorities and success measures up front, then report progress as search visibility and qualified traffic develop.",
  },
  {
    question: "Can national SEO work for a specialized business?",
    answer:
      "Yes. A focused niche can be a strong opportunity. We research the audience and market to identify relevant topics and terms where your expertise can stand out.",
  },
];

function Reveal({ children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-300">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
        {description}
      </p>
    </div>
  );
}

function NationalSearchDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto w-full max-w-[570px]"
      role="img"
      aria-label="National SEO analytics dashboard showing organic traffic and keyword rankings"
    >
      <div aria-hidden="true" className="absolute inset-8 rounded-full bg-blue-500/20 blur-[90px]" />
      <div className="relative overflow-hidden rounded-[28px] border border-blue-300/20 bg-gradient-to-br from-[#111b35] via-[#080e1b] to-[#05070d] p-4 shadow-[0_35px_100px_rgba(0,0,0,0.55),0_0_60px_rgba(37,99,235,0.14)] sm:p-6">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-400/10 text-blue-200">
              <Globe2 className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">National growth overview</p>
              <p className="mt-0.5 truncate text-xs text-slate-400">Organic search · Nationwide</p>
            </div>
          </div>
          <span className="shrink-0 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-[10px] font-medium text-emerald-200">+24.8%</span>
        </div>

        <div className="mt-4 rounded-2xl border border-white/[0.08] bg-[#080d18]/80 p-4 sm:p-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-slate-300">Organic sessions</p>
              <p className="mt-1 text-[11px] text-slate-500">Search visibility over time</p>
            </div>
            <TrendingUp className="size-4 text-cyan-300" />
          </div>
          <div className="mt-5 h-32 overflow-hidden rounded-lg bg-[linear-gradient(to_bottom,rgba(148,163,184,.08)_1px,transparent_1px)] bg-[length:100%_25%] sm:h-36">
            <svg viewBox="0 0 360 112" preserveAspectRatio="none" className="h-full w-full overflow-visible" aria-hidden="true">
              <defs>
                <linearGradient id="national-chart-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity=".3" />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 96 C32 90 54 84 82 76 S126 68 158 58 S204 44 242 36 S296 22 360 10 V112 H0 Z" fill="url(#national-chart-fill)" />
              <path d="M0 96 C32 90 54 84 82 76 S126 68 158 58 S204 44 242 36 S296 22 360 10" fill="none" stroke="#38bdf8" strokeLinecap="round" strokeWidth="3" />
              <circle cx="315" cy="20" r="5" fill="#67e8f9" />
            </svg>
          </div>
          <div className="mt-3 flex justify-between text-[10px] text-slate-500">
            <span>Month 01</span><span>Month 03</span><span>Month 06</span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/[0.08] bg-[#080d18]/80 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-300">Tracked keywords</p>
              <Target className="size-4 text-blue-200" />
            </div>
            <p className="mt-3 text-2xl font-semibold text-white">1,240</p>
            <p className="mt-1 text-[10px] text-emerald-300">+18% in top positions</p>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-[#080d18]/80 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-300">Authority score</p>
              <ShieldCheck className="size-4 text-cyan-200" />
            </div>
            <p className="mt-3 text-2xl font-semibold text-white">Growing</p>
            <p className="mt-1 text-[10px] text-slate-500">Quality over quantity</p>
          </div>
        </div>
      </div>
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-2 bottom-16 hidden rounded-2xl border border-white/10 bg-[#111827] px-4 py-3 shadow-xl sm:block lg:-right-9"
      >
        <p className="text-[10px] text-slate-400">Opportunity unlocked</p>
        <p className="mt-1 flex items-center gap-2 text-xs font-semibold text-white"><Sparkles className="size-3.5 text-cyan-200" /> New topic cluster</p>
      </motion.div>
    </motion.div>
  );
}

export default function NationalSEO() {
  return (
    <main className="relative isolate overflow-hidden bg-[#02040a] pb-20 text-white sm:pb-24">
      <section className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-40 lg:px-10 lg:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-24 -z-10 size-[34rem] rounded-full bg-blue-600/20 blur-[135px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-28 top-48 -z-10 size-[25rem] rounded-full bg-cyan-500/10 blur-[130px]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-blue-300">
              National SEO Services
            </p>
            <h1 className="max-w-3xl text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              Dominate Search Rankings.{" "}
              <span className="bg-gradient-to-r from-blue-300 via-cyan-300 to-sky-200 bg-clip-text text-transparent">
                Grow Nationwide.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:mt-7 sm:text-lg">
              Expand your digital reach across the country with result-driven
              national SEO strategies that improve organic rankings, increase
              website traffic, and build long-term brand authority.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <CtaArrow href="/#contact" variant="dark">
                Get a Free SEO Strategy
              </CtaArrow>
              <a
                href="#solutions"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-blue-300/40 hover:bg-blue-500/10 hover:text-white"
              >
                Explore Our Approach
                <ArrowDownRight className="size-4 text-cyan-200" />
              </a>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-white/10 pt-6 sm:gap-6">
              {[
                ["250%", "Organic Traffic Growth"],
                ["3x", "More Qualified Leads"],
                ["200+", "Keywords Ranked"],
              ].map(([value, label]) => (
                <div key={label} className="min-w-0">
                  <p className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{value}</p>
                  <p className="mt-1 text-[11px] leading-snug text-slate-400 sm:text-xs">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <NationalSearchDashboard />
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="National SEO Introduction"
              title="Build a bigger presence in the searches that matter."
              description="Reach customers across the country with an organic strategy built around what your audience needs and where your brand can lead."
            />
          </Reveal>
          <Reveal className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-blue-300/15 bg-gradient-to-br from-blue-500/10 to-transparent p-6 sm:p-7">
              <Globe2 className="size-6 text-blue-200" />
              <h3 className="mt-5 text-lg font-semibold">One connected strategy</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Align your technical foundation, content, and authority around the same growth priorities.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:mt-10 sm:p-7">
              <Crosshair className="size-6 text-cyan-200" />
              <h3 className="mt-5 text-lg font-semibold">Built to scale</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Expand reach thoughtfully with a roadmap that makes room for new topics, pages, and audiences.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="solutions" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading
              eyebrow="Our National SEO Solutions"
              title="A complete engine for nationwide visibility."
              description="We bring the right SEO disciplines together to build sustainable reach in competitive search landscapes."
              centered
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {solutions.map(({ icon: Icon, title, description }, index) => (
              <Reveal key={title} className="h-full">
                <article className="group h-full rounded-3xl border border-white/10 bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300/30 hover:bg-blue-400/[0.04] sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl border border-blue-200/10 bg-blue-400/10 text-blue-200 transition-transform group-hover:scale-105">
                      <Icon className="size-5" />
                    </span>
                    <span className="text-xs font-medium text-slate-600">0{index + 1}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="National Keyword Research"
              title="Turn search demand into a smarter roadmap."
              description="We research the way audiences search across the country, then connect intent to the right pages and business priorities."
            />
            <ul className="mt-6 space-y-3">
              {["Commercial and non-branded opportunities", "Topic clusters and supporting questions", "Search intent mapped to funnel stages", "Priorities grounded in competition and relevance"].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <Check className="mt-0.5 size-4 shrink-0 text-cyan-200" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#080e18] p-6 sm:p-9">
            <div aria-hidden="true" className="absolute -right-14 -top-14 size-48 rounded-full bg-blue-500/10 blur-3xl" />
            <div className="relative flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-blue-400/10 text-blue-200"><Target className="size-5" /></span>
              <div>
                <p className="text-sm font-semibold">Opportunity map</p>
                <p className="text-xs text-slate-500">From search intent to useful pages</p>
              </div>
            </div>
            <div className="relative mt-7 space-y-3">
              {[
                ["Awareness", "Guides and category education", "w-[65%]"],
                ["Consideration", "Comparisons and solution pages", "w-[82%]"],
                ["Decision", "Commercial and conversion pages", "w-[72%]"],
              ].map(([stage, pages, width]) => (
                <div key={stage} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-200">{stage}</span>
                    <span className="text-slate-400">{pages}</span>
                  </div>
                  <div className="mt-3 h-1.5 rounded-full bg-white/10">
                    <div className={`h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-300 ${width}`} />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
          <Reveal className="h-full">
            <article className="h-full rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-400/[0.08] to-transparent p-7 sm:p-9">
              <Gauge className="size-7 text-cyan-200" />
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">Technical SEO Optimization</p>
              <h2 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">Make your site easier to crawl, understand, and use.</h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                We identify technical friction and prioritize improvements that support discoverability and a better experience across your site.
              </p>
              <div className="mt-7 grid grid-cols-2 gap-2">
                {["Crawl and indexation", "Site architecture", "Page experience", "Structured data"].map((item) => (
                  <div key={item} className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 p-3 text-xs text-slate-200">
                    <Check className="size-3.5 shrink-0 text-cyan-200" />{item}
                  </div>
                ))}
              </div>
            </article>
          </Reveal>
          <Reveal className="h-full">
            <article className="h-full rounded-[2rem] border border-white/10 bg-gradient-to-br from-blue-500/[0.10] to-transparent p-7 sm:p-9">
              <BookOpenText className="size-7 text-blue-200" />
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">Content Strategy &amp; Optimization</p>
              <h2 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">Publish content with purpose and a clear point of view.</h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Build a connected library of useful pages that demonstrates expertise, answers audience questions, and supports meaningful decisions.
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {["Topic clusters", "Content briefs", "On-page improvements", "Editorial planning"].map((item) => (
                  <span key={item} className="rounded-full border border-blue-200/15 bg-blue-200/[0.06] px-3 py-2 text-xs text-slate-200">{item}</span>
                ))}
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Authority & Link Building"
              title="Grow authority with relevance at the center."
              description="Earn attention and trust through strong resources, thoughtful digital PR, and relationships that make sense for your brand."
            />
            <div className="mt-6 flex flex-wrap gap-2">
              {["Digital PR", "Editorial outreach", "Linkable research", "Brand mentions", "Industry partnerships"].map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-300">{item}</span>
              ))}
            </div>
          </Reveal>
          <Reveal className="rounded-[2rem] border border-white/10 bg-[#080e18] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-cyan-300/10 text-cyan-200"><Link2 className="size-5" /></span>
              <div>
                <p className="text-sm font-semibold">Authority signals</p>
                <p className="text-xs text-slate-500">Quality, context, and trust</p>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {[
                ["Relevant mentions", "Reach audiences that already care about your category."],
                ["Useful resources", "Create something worth citing, sharing, and returning to."],
                ["Trusted relationships", "Grow reputation through real industry connections."],
              ].map(([title, detail], index) => (
                <div key={title} className="flex gap-4 border-t border-white/[0.08] pt-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-blue-400/10 text-xs font-semibold text-blue-200">0{index + 1}</span>
                  <div><p className="text-sm font-semibold text-slate-200">{title}</p><p className="mt-1 text-xs leading-relaxed text-slate-400">{detail}</p></div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-[2rem] border border-blue-300/15 bg-gradient-to-br from-[#101a32] via-[#080f1c] to-[#060912] p-6 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:p-14">
          <Reveal>
            <SectionHeading
              eyebrow="Competitor Analysis"
              title="Know where the real gaps are."
              description="We look beyond rankings to understand the pages, content depth, and authority shaping your market."
            />
          </Reveal>
          <Reveal className="grid gap-3 sm:grid-cols-2">
            {[
              [FileSearch, "Content gaps", "Spot important questions and themes your market is not covering well."],
              [Crosshair, "SERP opportunities", "Review what searchers see and where your brand can stand apart."],
              [ShieldCheck, "Technical patterns", "Understand how leading sites organize and support their pages."],
              [TrendingUp, "Prioritized actions", "Focus the roadmap on achievable opportunities with real upside."],
            ].map(([Icon, title, description]) => (
              <article key={title} className="rounded-2xl border border-white/10 bg-black/20 p-5">
                <Icon className="size-5 text-blue-200" />
                <h3 className="mt-4 text-sm font-semibold">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{description}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading
              eyebrow="Our SEO Growth Process"
              title="Built to make progress—and keep learning."
              description="Each stage creates a stronger foundation for the next, with reporting and collaboration throughout."
              centered
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {process.map(([number, title, description]) => (
              <Reveal key={number} className="h-full">
                <article className="h-full rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-7">
                  <p className="text-sm font-semibold tracking-[0.18em] text-blue-200">{number}</p>
                  <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Why Choose Us"
              title="A focused partner for sustainable growth."
              description="We combine strategic thinking with practical delivery, keeping the work transparent and tied to your goals."
            />
            <a href="/#contact" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-200 transition-colors hover:text-white">
              Talk with our SEO team <ArrowRight className="size-4" />
            </a>
          </Reveal>
          <Reveal className="grid gap-3 sm:grid-cols-2">
            {[
              [Crosshair, "Strategy before activity", "A tailored roadmap keeps effort focused on the outcomes that matter."],
              [ShieldCheck, "Quality-led execution", "Sustainable work built on useful content and a healthy technical foundation."],
              [BarChart3, "Performance you can follow", "Clear reporting turns search data into understandable next steps."],
              [Sparkles, "A team that collaborates", "Work closely with your team and adapt as your market evolves."],
            ].map(([Icon, title, description]) => (
              <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:p-6">
                <Icon className="size-5 text-blue-200" />
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{description}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="A few answers about national SEO."
              description="Learn more about growing search visibility beyond a single city or region."
            />
          </Reveal>
          <Reveal className="space-y-3">
            {faqs.map(({ question, answer }) => (
              <details key={question} className="group rounded-2xl border border-white/10 bg-white/[0.025] px-5 py-4 open:border-blue-300/25 sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-1 text-left text-sm font-semibold text-slate-100 marker:hidden sm:text-base">
                  {question}
                  <ChevronDown className="size-4 shrink-0 text-blue-200 transition-transform group-open:rotate-180" />
                </summary>
                <p className="pb-2 pt-3 text-sm leading-relaxed text-slate-400">{answer}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="px-5 pt-8 sm:px-8 lg:px-10">
        <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-blue-300/20 bg-gradient-to-br from-[#111f3d] via-[#081321] to-[#05070d] px-6 py-12 text-center shadow-[0_25px_80px_rgba(37,99,235,0.12)] sm:px-12 sm:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-56 w-[min(80vw,700px)] -translate-x-1/2 rounded-full bg-blue-500/15 blur-[100px]" />
          <div className="relative mx-auto max-w-2xl">
            <CircleHelp className="mx-auto size-7 text-blue-200" />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-blue-200">Ready to grow nationwide?</p>
            <h2 className="mt-4 text-3xl font-medium leading-tight tracking-tight sm:text-4xl">Make your next stage of organic growth a nationwide one.</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Let’s explore your search opportunity and shape a national SEO strategy around your goals.
            </p>
            <div className="mt-7 flex justify-center">
              <CtaArrow href="/#contact" variant="dark">Get a Free SEO Strategy</CtaArrow>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
