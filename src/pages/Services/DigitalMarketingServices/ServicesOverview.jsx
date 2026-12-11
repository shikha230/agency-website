import { motion } from "framer-motion";
import { services } from "../../../data/services";
import ServiceIcon from "../ServiceIcon";

const overviewItems = [
  { slug: "search-engine-optimization", title: "Search Engine Optimization (SEO)" },
  { slug: "performance-marketing", title: "Performance Marketing" },
  { slug: "ai-marketing", title: "AI-Powered Marketing" },
  { slug: "marketing-automation", title: "Marketing Automation" },
];

export default function ServicesOverview() {
  return (
    <section className="px-5 pt-20 sm:px-8 sm:pt-24 lg:px-10 lg:pt-28">
      <div className="mx-auto max-w-7xl">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 max-w-3xl sm:mb-10"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-blue-400">
            What we do
          </p>
          <h2 className="text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
            Marketing built for{" "}
            <span className="text-cyan-300">measurable growth</span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Bring strategy, technology, and marketing execution together with
            services tailored to your business goals.
          </p>
        </motion.header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {overviewItems.map((item, index) => {
            const service = services.find((entry) => entry.slug === item.slug);
            return (
              <motion.article
                key={item.slug}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex min-h-[250px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0a1020] via-[#070a13] to-[#05070d] p-5 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:shadow-[0_18px_50px_rgba(37,99,235,0.12)] sm:p-6"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-20 h-40 w-40 rounded-full bg-blue-500/10 blur-[70px] transition-colors duration-300 group-hover:bg-cyan-400/15"
                />
                <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300 transition-colors group-hover:border-cyan-300/40 group-hover:bg-cyan-400/10 group-hover:text-cyan-200">
                  <ServiceIcon name={service.icon} />
                </div>
                <h3 className="relative mt-5 text-lg font-medium leading-snug tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="relative mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                  {service.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
