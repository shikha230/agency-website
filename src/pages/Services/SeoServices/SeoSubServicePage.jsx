import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import CtaArrow from "../../../components/CtaArrow";
import UnderlineText from "../../../components/UnderlineText";
import { services } from "../../../data/services";
import ContactCTA from "../DigitalMarketingServices/ContactCTA";
import ServiceIcon from "../ServiceIcon";

export default function SeoSubServicePage() {
  const { subSlug } = useParams();
  const seoService = services.find(
    (entry) => entry.slug === "search-engine-optimization"
  );
  const subServices = seoService?.subServices ?? [];
  const subService = subServices.find((entry) => entry.slug === subSlug);

  if (!subService) {
    return <Navigate to="/services/search-engine-optimization" replace />;
  }

  const otherSubServices = subServices.filter(
    (entry) => entry.slug !== subService.slug
  );

  return (
    <main className="relative overflow-hidden bg-[#02040a] pb-20 text-white sm:pb-24">
      <section className="relative isolate overflow-hidden px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-40 lg:px-10 lg:pt-44">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 -z-10 h-[32rem] w-[32rem] rounded-full bg-blue-600/20 blur-[140px]"
        />
        <div className="mx-auto max-w-7xl">
          <Link
            to="/services/search-engine-optimization"
            className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            SEO Services
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 max-w-4xl"
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
              SEO Services
            </p>
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-cyan-300">
              <ServiceIcon name={subService.icon} className="h-7 w-7" />
            </div>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              <UnderlineText className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                {subService.name}
              </UnderlineText>
            </h1>
            <p className="mt-4 text-lg font-medium text-cyan-200/90">
              {subService.tagline}
            </p>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {subService.description}
            </p>
            <div className="mt-8">
              <CtaArrow href="/#contact" variant="dark">
                {subService.cta}
              </CtaArrow>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-5 pt-4 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#070a13] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
              What&apos;s included
            </p>
            <h2 className="mt-4 text-2xl font-medium tracking-tight">
              Core {subService.name} deliverables
            </h2>
            <ul className="mt-5 space-y-3">
              {subService.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300 sm:text-base"
                >
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-blue-400/15 bg-gradient-to-br from-[#0b1830] to-[#060913] p-6 sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/15 blur-[70px]"
            />
            <p className="relative text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
              Best fit &amp; impact
            </p>
            <h2 className="relative mt-4 text-2xl font-medium tracking-tight">
              Built for measurable search growth
            </h2>
            <p className="relative mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              <span className="font-medium text-white">Ideal for:</span>{" "}
              {subService.idealFor}
            </p>
            <div className="relative mt-6 grid gap-3 sm:grid-cols-3">
              {subService.focusAreas.map((area) => (
                <div
                  key={area.label}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                >
                  <p className="text-xs font-semibold text-cyan-300">
                    {area.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {area.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pt-16 sm:px-8 sm:pt-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                More SEO Specialties
              </p>
              <h2 className="mt-2 text-2xl font-medium tracking-tight sm:text-3xl">
                Explore other SEO services
              </h2>
            </div>
            <Link
              to="/services/search-engine-optimization"
              className="text-sm font-medium text-blue-300 transition-colors hover:text-cyan-200"
            >
              All SEO Services
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {otherSubServices.map((other) => (
              <Link
                key={other.slug}
                to={`/services/search-engine-optimization/${other.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#070a13] p-5 transition-colors hover:border-blue-400/40 hover:bg-[#0b1224]"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300 group-hover:text-cyan-200">
                    <ServiceIcon name={other.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-medium text-white">
                    {other.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">{other.tagline}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-300 group-hover:text-cyan-200">
                  View service
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA
        eyebrow="Let's get started"
        title={`Ready for ${subService.name}?`}
        description="Speak with our SEO specialists to build a focused roadmap for your website."
        ctaLabel={subService.cta}
      />
    </main>
  );
}
