import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "../../../data/services";
import ServiceIcon from "../ServiceIcon";

export default function SeoSubServicesGrid() {
  const seoService = services.find(
    (entry) => entry.slug === "search-engine-optimization"
  );
  const subServices = seoService?.subServices ?? [];

  return (
    <section
      id="seo-specialties"
      className="px-5 pt-20 sm:px-8 sm:pt-24 lg:px-10 lg:pt-28"
    >
      <div className="mx-auto max-w-7xl">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 max-w-3xl"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-blue-400">
            SEO Specialties
          </p>
          <h2 className="text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
            Targeted SEO services for{" "}
            <span className="text-cyan-300">every growth stage</span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Choose a focused SEO discipline or combine multiple tracks into a
            unified organic acquisition engine.
          </p>
        </motion.header>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {subServices.map((sub, index) => (
            <motion.article
              key={sub.slug}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0a1020] via-[#070a13] to-[#05070d] p-6 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:shadow-[0_18px_50px_rgba(37,99,235,0.12)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 h-40 w-40 rounded-full bg-blue-500/10 blur-[70px] transition-colors duration-300 group-hover:bg-cyan-400/15"
              />

              <div className="relative flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300 transition-colors group-hover:border-cyan-300/40 group-hover:bg-cyan-400/10 group-hover:text-cyan-200">
                  <ServiceIcon name={sub.icon} />
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-400">
                  0{index + 1}
                </span>
              </div>

              <h3 className="relative mt-5 text-xl font-medium tracking-tight text-white">
                {sub.name}
              </h3>
              <p className="relative mt-1 text-xs font-medium text-cyan-300/90">
                {sub.tagline}
              </p>
              <p className="relative mt-3 text-sm leading-relaxed text-slate-400">
                {sub.description}
              </p>

              <ul className="relative mt-5 space-y-2 border-t border-white/[0.07] pt-4">
                {sub.deliverables.slice(0, 3).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={`/services/search-engine-optimization/${sub.slug}`}
                className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-300 transition-colors hover:text-cyan-200"
              >
                Explore {sub.name}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
