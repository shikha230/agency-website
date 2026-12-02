import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  FileText,
  Link as LinkIcon,
  MapPin,
  RefreshCw,
  Search,
  Sparkles,
  UsersRound,
} from "lucide-react";

const services = [
  {
    title: "AI Search Optimization",
    icon: Sparkles,
    description:
      "Make your brand easier to find across AI-powered search. We strengthen your content, authority, and structure so the right answers point back to your business.",
  },
  {
    title: "Google Business Profile",
    icon: MapPin,
    description:
      "Show up where local customers are searching. We optimize your business profile, service details, and local signals to turn nearby searches into real enquiries.",
  },
  {
    title: "Technical SEO Audit",
    icon: Search,
    description:
      "Find and fix the technical issues holding your website back. We review crawlability, site speed, indexation, and structure, then give you a clear plan to improve.",
  },
  {
    title: "SEO Analysis",
    icon: BarChart3,
    description:
      "Understand what is driving your organic performance. We uncover keyword opportunities, benchmark competitors, and turn your data into practical next steps.",
  },
  {
    title: "SEO Consulting",
    icon: UsersRound,
    description:
      "Get experienced SEO guidance shaped around your goals. We work alongside your team to prioritize opportunities and build a strategy you can put into action.",
  },
  {
    title: "SEO Copywriting",
    icon: FileText,
    description:
      "Publish useful, search-focused content that sounds like your brand. Our writers balance clear answers for readers with the structure search engines understand.",
  },
  {
    title: "Blogging Services",
    icon: FileText,
    description:
      "Build steady organic reach with a consistent flow of valuable articles. From topic research to polished drafts, we make content production easier to scale.",
  },
  {
    title: "Link Building",
    icon: LinkIcon,
    description:
      "Earn relevant links that support your authority and long-term visibility. We focus on thoughtful outreach and quality placements that make sense for your business.",
  },
  {
    title: "Digital PR",
    icon: Sparkles,
    description:
      "Put your expertise in front of the right audiences. We shape compelling stories and campaigns that can earn meaningful coverage, attention, and links.",
  },
  {
    title: "Website Migration",
    icon: RefreshCw,
    description:
      "Website migration covers any move to a new domain, platform, host or design, planned so your organic traffic moves with you. It can be the riskiest thing you do for your SEO: one missed redirect can erase rankings that took years to build. Our SEO and web development teams map every old URL to its new one, set up redirects and canonical tags, keep your valuable permalinks and update Google Search Console. After launch we check rankings and traffic so you can make the switch knowing exactly what changed.",
  },
];

export default function SeoServicesSection() {
  const [activeIndex, setActiveIndex] = useState(services.length - 1);
  const activeService = services[activeIndex];
  const ActiveIcon = activeService.icon;

  return (
    <section id="seo-services" className="relative overflow-hidden bg-[#f1f4f6] px-4 py-16 text-[#101b25] sm:px-6 sm:py-20 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto mb-10 w-full max-w-7xl text-center sm:mb-12"
      >
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:whitespace-nowrap lg:text-[38px] xl:text-[42px]">
          Comprehensive SEO services, <span className="bg-gradient-to-r from-[#124b70] to-[#287bbb] bg-clip-text text-transparent">so no opportunity is missed.</span>
        </h2>
        <p className="mx-auto mt-3 max-w-[620px] text-sm leading-[1.6] text-slate-600 sm:text-[15px]">
          Get peace of mind knowing that with Reachmest as your SEO partner, every part of your SEO is handled: strategy, technical work, content and links, or SEO consulting when your own team does the work.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.99 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto grid max-w-7xl overflow-hidden rounded-2xl border border-sky-900/30 bg-[#0a314d] shadow-[0_20px_55px_rgba(7,28,44,0.2)] lg:min-h-[410px] lg:grid-cols-[248px_minmax(0,1fr)]"
      >
        <nav aria-label="SEO services" className="grid grid-cols-2 gap-1 bg-[#032237] p-3 sm:grid-cols-3 lg:flex lg:flex-col lg:gap-1 lg:p-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isActive = activeIndex === index;
            return (
              <button
                key={service.title}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={isActive}
                className={`group flex min-h-10 items-center gap-3 rounded-lg border-l-2 px-2.5 py-2 text-left text-[11px] font-medium transition-colors sm:text-xs ${
                  isActive
                    ? "border-amber-400 bg-white/10 text-white"
                    : "border-transparent text-slate-300 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                <Icon size={15} strokeWidth={2.2} className="shrink-0 text-amber-400" />
                <span>{service.title}</span>
              </button>
            );
          })}
        </nav>

        <div className="grid items-center gap-8 px-6 py-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(230px,286px)] lg:gap-8 lg:px-7 lg:py-10 xl:gap-12 xl:px-8">
          <div className="min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeService.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-amber-400">
                    <ActiveIcon size={20} />
                  </span>
                  <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{activeService.title}</h3>
                </div>
                <p className="max-w-xl text-[13px] leading-[1.65] text-slate-200 sm:text-sm">{activeService.description}</p>
                <a href="#contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-3 text-xs font-semibold text-slate-950 shadow-lg shadow-amber-500/15 transition-transform hover:-translate-y-0.5 sm:hidden">
                  {activeService.title}<ArrowRight size={15} />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="hidden lg:block">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeService.title}
                initial={{ opacity: 0, scale: 0.96, x: 10 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.98, x: -8 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="flex aspect-[1.06] flex-col items-center justify-center rounded-xl bg-white/[0.07]"
              >
                <motion.span
                  animate={{ y: [0, -5, 0], rotate: activeIndex === services.length - 1 ? [0, 8, 0] : 0 }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  className="mb-4 flex h-[84px] w-[84px] items-center justify-center rounded-[24px] bg-white/[0.07] text-amber-400"
                >
                  <ActiveIcon size={38} strokeWidth={1.8} />
                </motion.span>
                <span className="max-w-[90%] text-center text-sm font-semibold text-white">{activeService.title}</span>
              </motion.div>
            </AnimatePresence>
            <a href="#contact" className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-3 text-xs font-semibold text-slate-950 shadow-lg shadow-amber-500/15 transition-transform hover:-translate-y-0.5">
              {activeService.title}<ArrowRight size={15} />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
