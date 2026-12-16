import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  BarChart3,
  Building2,
  Check,
  ChevronDown,
  CircleHelp,
  Compass,
  MapPin,
  MapPinned,
  MessageSquareText,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import CtaArrow from "../../../../components/CtaArrow";

const services = [
  {
    icon: MapPinned,
    title: "Google Business Profile",
    description:
      "Turn your profile into a helpful, accurate first impression that earns more calls, visits, and direction requests.",
  },
  {
    icon: Search,
    title: "Local search strategy",
    description:
      "Prioritize the city, service, and near-me searches your best customers use when they are ready to act.",
  },
  {
    icon: Building2,
    title: "Location pages",
    description:
      "Create useful, locally relevant pages that connect each service area to the right customer journey.",
  },
  {
    icon: MessageSquareText,
    title: "Reviews and reputation",
    description:
      "Build a consistent review experience and make it easy for customers to share their feedback.",
  },
  {
    icon: Compass,
    title: "Listings and citations",
    description:
      "Keep your business details consistent and discoverable across trusted directories and local platforms.",
  },
  {
    icon: BarChart3,
    title: "Local performance reporting",
    description:
      "Track visibility, calls, website visits, and other outcomes that show how local search is contributing.",
  },
];

const process = [
  ["01", "Discover", "We learn your services, service areas, customers, and current search footprint."],
  ["02", "Build the foundation", "We align your profiles, website, location signals, and local search priorities."],
  ["03", "Grow visibility", "We publish useful improvements and strengthen your local presence over time."],
  ["04", "Measure and refine", "We review real performance data, share progress, and focus on the next opportunity."],
];

const faqs = [
  {
    question: "What does local SEO help a business achieve?",
    answer:
      "Local SEO helps nearby customers discover your business in relevant search results and map listings. A strong program can support more qualified calls, visits, and enquiries.",
  },
  {
    question: "How soon can I expect to see progress?",
    answer:
      "Timing depends on your market, competition, website, and starting point. We establish a clear baseline, then share practical progress indicators as the work develops.",
  },
  {
    question: "Do I need a physical storefront?",
    answer:
      "No. Service-area businesses can also benefit from local SEO. We shape the location strategy around how and where you serve customers.",
  },
  {
    question: "Can you support businesses with multiple locations?",
    answer:
      "Yes. We can organize location information and priorities so each branch has accurate details and a useful local search presence.",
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
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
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

function LocalSearchDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto w-full max-w-[570px]"
      role="img"
      aria-label="Local search dashboard showing map visibility and nearby business results"
    >
      <div
        aria-hidden="true"
        className="absolute inset-8 rounded-full bg-cyan-400/20 blur-[90px]"
      />
      <div className="relative overflow-hidden rounded-[28px] border border-cyan-200/20 bg-[#08131b] p-4 shadow-[0_35px_100px_rgba(0,0,0,0.5),0_0_70px_rgba(34,211,238,0.12)] sm:p-6">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-cyan-300/10 text-cyan-200">
              <MapPin className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">Local visibility</p>
              <p className="mt-0.5 truncate text-xs text-slate-400">Portland, Oregon · This month</p>
            </div>
          </div>
          <span className="shrink-0 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-[10px] font-medium text-emerald-200">
            Trending up
          </span>
        </div>

        <div className="relative mt-4 h-52 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d1b22] sm:h-60">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(28deg,transparent_46%,rgba(103,232,249,.10)_47%,rgba(103,232,249,.10)_49%,transparent_50%),linear-gradient(112deg,transparent_34%,rgba(148,163,184,.08)_35%,rgba(148,163,184,.08)_37%,transparent_38%),linear-gradient(0deg,transparent_48%,rgba(148,163,184,.07)_49%,rgba(148,163,184,.07)_51%,transparent_52%)] bg-[length:140px_120px,170px_130px,100%_78px]"
          />
          <div className="absolute left-[12%] top-[20%] grid size-8 place-items-center rounded-full border border-white/20 bg-slate-900 text-cyan-200 shadow-lg">
            <Store className="size-4" />
          </div>
          <div className="absolute left-[48%] top-[34%] grid size-11 place-items-center rounded-full bg-cyan-300 text-slate-950 shadow-[0_0_35px_rgba(103,232,249,.45)]">
            <MapPin className="size-5 fill-current" />
          </div>
          <div className="absolute right-[17%] top-[18%] grid size-8 place-items-center rounded-full border border-white/20 bg-slate-900 text-cyan-200 shadow-lg">
            <Store className="size-4" />
          </div>
          <div className="absolute bottom-[18%] left-[24%] grid size-8 place-items-center rounded-full border border-white/20 bg-slate-900 text-cyan-200 shadow-lg">
            <Store className="size-4" />
          </div>
          <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/10 bg-[#071018]/90 p-3 backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs text-slate-200">
              <Search className="size-3.5 text-cyan-200" />
              <span className="truncate">best service near me</span>
              <span className="ml-auto shrink-0 text-emerald-300">Top 3</span>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {[
            ["Map views", "+38%", "text-cyan-200"],
            ["Calls", "+24%", "text-emerald-300"],
            ["Direction taps", "+31%", "text-blue-200"],
          ].map(([label, value, color]) => (
            <div
              key={label}
              className="min-w-0 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3"
            >
              <p className="truncate text-[10px] text-slate-400 sm:text-xs">{label}</p>
              <p className={`mt-1 text-base font-semibold sm:text-lg ${color}`}>{value}</p>
            </div>
          ))}
        </div>
      </div>
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-2 top-20 hidden items-center gap-2 rounded-2xl border border-white/10 bg-[#111c25] px-4 py-3 shadow-xl sm:flex lg:-left-10"
      >
        <span className="grid size-9 place-items-center rounded-xl bg-emerald-300/10 text-emerald-200">
          <TrendingUp className="size-4" />
        </span>
        <span>
          <span className="block text-xs font-semibold text-white">More local reach</span>
          <span className="block text-[10px] text-slate-400">Visibility is growing</span>
        </span>
      </motion.div>
    </motion.div>
  );
}

export default function LocalSEO() {
  return (
    <main className="relative isolate overflow-hidden bg-[#02040a] pb-20 text-white sm:pb-24">
      <section className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-40 lg:px-10 lg:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-20 -z-10 size-[34rem] rounded-full bg-cyan-500/15 blur-[130px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-28 top-56 -z-10 size-[24rem] rounded-full bg-blue-600/15 blur-[120px]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Local SEO Services
            </p>
            <h1 className="max-w-3xl text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              Get Found Locally.{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">
                Win More Customers.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:mt-7 sm:text-lg">
              Grow your local presence, attract nearby customers, and dominate
              local search results with powerful SEO strategies designed to
              increase visibility and generate qualified leads.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <CtaArrow href="/#contact" variant="dark">
                Get a Free SEO Audit
              </CtaArrow>
              <a
                href="#services"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-white"
              >
                Explore Our Services
                <ArrowDownRight className="size-4 text-cyan-200" />
              </a>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-white/10 pt-6 sm:gap-6">
              {[
                ["300%", "More Local Visibility"],
                ["2.5x", "More Local Leads"],
                ["150+", "Businesses Supported"],
              ].map(([value, label]) => (
                <div key={label} className="min-w-0">
                  <p className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{value}</p>
                  <p className="mt-1 text-[11px] leading-snug text-slate-400 sm:text-xs">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <LocalSearchDashboard />
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Built for your neighborhood"
              title="Be the business nearby customers find first."
              description="Local search is where intent meets proximity. We help your business show up with the right information, in the right places, when people are ready to choose."
            />
          </Reveal>
          <Reveal className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/10 to-transparent p-6 sm:p-7">
              <Target className="size-6 text-cyan-200" />
              <h3 className="mt-5 text-lg font-semibold">Reach the right people</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Connect your services with customers searching in your actual
                service area—not just a broad audience.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:mt-10 sm:p-7">
              <Users className="size-6 text-blue-200" />
              <h3 className="mt-5 text-lg font-semibold">Make discovery easier</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Bring your website, business profile, and local listings
                together into a clear, trustworthy experience.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="services" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading
              eyebrow="Our Local SEO Services"
              title="Every local signal, working together."
              description="A practical mix of strategy and ongoing optimization gives nearby customers more ways to find and trust your business."
              centered
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, description }, index) => (
              <Reveal key={title} className="h-full">
                <article className="group h-full rounded-3xl border border-white/10 bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-cyan-300/[0.04] sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl border border-cyan-200/10 bg-cyan-300/10 text-cyan-200 transition-transform group-hover:scale-105">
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
        <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-[2rem] border border-cyan-300/15 bg-gradient-to-br from-[#0b2028] via-[#07131b] to-[#060a12] p-6 sm:p-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16 lg:p-14">
          <Reveal>
            <SectionHeading
              eyebrow="Google Business Profile Optimization"
              title="Make your first impression count."
              description="A complete and well-maintained profile gives searchers the confidence to take the next step. We help shape the details customers need to choose you."
            />
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {["Business details and categories", "Service and location information", "Photos, posts, and updates", "Review response guidance"].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <Check className="mt-0.5 size-4 shrink-0 text-cyan-200" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="rounded-3xl border border-white/10 bg-[#060d14]/80 p-5 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-2xl bg-blue-500/15 text-blue-200">
                  <Store className="size-5" />
                </span>
                <div>
                  <p className="font-semibold">Northstar Home Services</p>
                  <p className="mt-1 text-xs text-slate-400">Local business profile</p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-300/10 px-2.5 py-1 text-[10px] text-emerald-200">Optimized</span>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              {[
                ["4.9", "Rating"],
                ["128", "Reviews"],
                ["Open", "Today"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-white/[0.04] px-2 py-4">
                  <p className="text-base font-semibold text-white sm:text-lg">{value}</p>
                  <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <ShieldCheck className="size-4 text-cyan-200" />
                Accurate details build customer confidence
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[88%] rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal className="order-2 rounded-[2rem] border border-white/10 bg-[#080e18] p-6 sm:p-9 lg:order-1">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-blue-400/10 text-blue-200"><Search className="size-5" /></span>
              <div>
                <p className="text-sm font-semibold">Search intent map</p>
                <p className="text-xs text-slate-500">Example local keyword themes</p>
              </div>
            </div>
            <div className="mt-7 space-y-3">
              {[
                ["service + city", "High intent", "w-[88%]"],
                ["service near me", "High intent", "w-[74%]"],
                ["best service in area", "Discovery", "w-[61%]"],
              ].map(([term, intent, width]) => (
                <div key={term} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-slate-200">{term}</span>
                    <span className="text-cyan-200">{intent}</span>
                  </div>
                  <div className="mt-3 h-1.5 rounded-full bg-white/10">
                    <div className={`h-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 ${width}`} />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Local Keyword Research"
              title="Find the searches that bring customers closer."
              description="We map search language to your services and service areas, then prioritize terms by intent and opportunity—not volume alone."
            />
            <div className="mt-6 flex flex-wrap gap-2">
              {["City + service", "Near me", "Neighborhood terms", "Urgent needs", "Local questions"].map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-300">{item}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
          <Reveal className="h-full">
            <article className="h-full rounded-[2rem] border border-white/10 bg-gradient-to-br from-blue-400/10 to-transparent p-7 sm:p-9">
              <Compass className="size-7 text-blue-200" />
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">Local Citation Building</p>
              <h2 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">Consistency customers and search engines can trust.</h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                We review your business name, address, phone, and service details across relevant directories, then help correct gaps and inconsistencies.
              </p>
              <div className="mt-7 grid grid-cols-3 gap-2 text-center">
                {["Name", "Address", "Phone"].map((item) => (
                  <div key={item} className="rounded-xl border border-white/10 bg-black/20 px-2 py-3 text-xs text-slate-200">{item}<Check className="mx-auto mt-2 size-4 text-emerald-300" /></div>
                ))}
              </div>
            </article>
          </Reveal>
          <Reveal className="h-full">
            <article className="h-full rounded-[2rem] border border-white/10 bg-gradient-to-br from-emerald-400/[0.08] to-transparent p-7 sm:p-9">
              <Building2 className="size-7 text-emerald-200" />
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">Local Link Building</p>
              <h2 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">Earn meaningful connections in your community.</h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Relevant local partnerships, community resources, and useful stories can build both awareness and credible links back to your business.
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {["Community partners", "Local publishers", "Useful resources", "Relevant associations"].map((item) => (
                  <span key={item} className="rounded-full border border-emerald-200/15 bg-emerald-200/[0.06] px-3 py-2 text-xs text-slate-200">{item}</span>
                ))}
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading
              eyebrow="Local SEO Process"
              title="A clear path from discovery to local growth."
              description="Focused, transparent work keeps your local visibility moving in the right direction."
              centered
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {process.map(([number, title, description]) => (
              <Reveal key={number} className="h-full">
                <article className="h-full rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-7">
                  <p className="text-sm font-semibold tracking-[0.18em] text-cyan-200">{number}</p>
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
              title="Local insight. Clear priorities. Real momentum."
              description="A grounded strategy that puts customer experience and measurable progress at the center."
            />
            <a href="/#contact" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cyan-200 transition-colors hover:text-white">
              Meet your SEO team <ArrowRight className="size-4" />
            </a>
          </Reveal>
          <Reveal className="grid gap-3 sm:grid-cols-2">
            {[
              [Sparkles, "Made for your market", "A plan shaped around your real service area and business goals."],
              [ShieldCheck, "Sustainable practices", "Customer-first improvements that build a reliable search foundation."],
              [BarChart3, "Useful reporting", "Clear updates connect activity to visibility and customer actions."],
              [Users, "A collaborative partner", "Practical recommendations and steady communication at every step."],
            ].map(([Icon, title, description]) => (
              <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:p-6">
                <Icon className="size-5 text-cyan-200" />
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
              title="Local SEO, made clearer."
              description="Answers to a few common questions about getting started and growing your local reach."
            />
          </Reveal>
          <Reveal className="space-y-3">
            {faqs.map(({ question, answer }) => (
              <details key={question} className="group rounded-2xl border border-white/10 bg-white/[0.025] px-5 py-4 open:border-cyan-300/25 sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-1 text-left text-sm font-semibold text-slate-100 marker:hidden sm:text-base">
                  {question}
                  <ChevronDown className="size-4 shrink-0 text-cyan-200 transition-transform group-open:rotate-180" />
                </summary>
                <p className="pb-2 pt-3 text-sm leading-relaxed text-slate-400">{answer}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="px-5 pt-8 sm:px-8 lg:px-10">
        <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-gradient-to-br from-[#0c2630] via-[#08131e] to-[#05070d] px-6 py-12 text-center shadow-[0_25px_80px_rgba(6,182,212,0.10)] sm:px-12 sm:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-56 w-[min(80vw,700px)] -translate-x-1/2 rounded-full bg-cyan-400/15 blur-[100px]" />
          <div className="relative mx-auto max-w-2xl">
            <CircleHelp className="mx-auto size-7 text-cyan-200" />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-200">Ready to grow locally?</p>
            <h2 className="mt-4 text-3xl font-medium leading-tight tracking-tight sm:text-4xl">Turn nearby searches into your next customers.</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Let’s find the local opportunities that make sense for your business and build a plan to reach them.
            </p>
            <div className="mt-7 flex justify-center">
              <CtaArrow href="/#contact" variant="dark">Get a Free SEO Audit</CtaArrow>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
