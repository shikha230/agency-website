import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import CtaArrow from "../../components/CtaArrow";
import UnderlineText from "../../components/UnderlineText";
import { serviceCategories, services } from "../../data/services";
import ServiceIcon from "./ServiceIcon";

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);

  if (!service) return <Navigate to="/services/digital-marketing" replace />;

  const category = Object.values(serviceCategories).find((item) =>
    item.services.some((entry) => entry.slug === service.slug)
  );
  const relatedServices = category.services
    .filter((entry) => entry.slug !== service.slug)
    .slice(0, 3);

  return (
    <main className="relative overflow-hidden bg-[#02040a] pb-20 text-white sm:pb-24">
      <section className="relative isolate overflow-hidden px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-40 lg:px-10 lg:pt-44">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 -z-10 h-[32rem] w-[32rem] rounded-full bg-blue-600/20 blur-[140px]"
        />
        <div className="mx-auto max-w-7xl">
          <Link
            to="/services/digital-marketing"
            className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Digital Marketing Services
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 max-w-4xl"
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
              {category.label}
            </p>
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-cyan-300">
              <ServiceIcon name={service.icon} className="h-7 w-7" />
            </div>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              <UnderlineText className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                {service.name}
              </UnderlineText>
            </h1>
            <p className="mt-7 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {service.description}
            </p>
            <div className="mt-8">
              <CtaArrow href="/#contact" variant="dark">
                Contact Us
              </CtaArrow>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-5 pt-4 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#070a13] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
              Service overview
            </p>
            <h2 className="mt-4 text-2xl font-medium tracking-tight">
              {service.name}, shaped around your goals
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {service.description}
            </p>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-blue-400/15 bg-gradient-to-br from-[#0b1830] to-[#060913] p-6 sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/15 blur-[70px]"
            />
            <p className="relative text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
              A connected approach
            </p>
            <h2 className="relative mt-4 text-2xl font-medium tracking-tight">
              Strategy, execution, and growth
            </h2>
            <p className="relative mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              We align the work with your business priorities, implement the
              agreed solution, and monitor its impact so the next steps are
              grounded in what your business needs.
            </p>
            <Link
              to="/#how-we-work"
              className="relative mt-5 inline-flex text-sm font-semibold text-blue-300 transition-colors hover:text-cyan-200"
            >
              See how we work
            </Link>
          </div>
        </div>
      </section>

      {relatedServices.length > 0 && (
        <section className="px-5 pt-20 sm:px-8 sm:pt-24 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-7 text-2xl font-medium tracking-tight sm:text-3xl">
              Explore more{" "}
              <span className="text-blue-400">{category.label}</span>
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((related) => (
                <Link
                  key={related.slug}
                  to={`/services/${related.slug}`}
                  className="group rounded-2xl border border-white/10 bg-[#070a13] p-5 transition-[border-color,transform,background-color] duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-[#0a1020] sm:p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300">
                    <ServiceIcon name={related.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-medium text-white">{related.name}</h3>
                  <span className="mt-4 inline-flex text-sm font-semibold text-blue-300 transition-colors group-hover:text-cyan-200">
                    Learn More
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="px-5 pt-20 sm:px-8 sm:pt-24 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-gradient-to-r from-[#0b1830] via-[#080e1a] to-[#070a13] p-6 sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-300">
              Let&apos;s talk
            </p>
            <h2 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">
              Have a project in mind?
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Get in touch to discuss your goals and next steps.
            </p>
          </div>
          <CtaArrow href="/#contact" variant="dark">
            Contact Us
          </CtaArrow>
        </div>
      </section>
    </main>
  );
}
