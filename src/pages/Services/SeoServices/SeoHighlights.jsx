import { motion } from "framer-motion";
import { Compass, Layers3, ShieldCheck } from "lucide-react";

const pillars = [
  {
    icon: Compass,
    title: "Search Intent Alignment",
    description:
      "Every keyword and page is mapped to real buyer intent—so organic traffic converts into leads, demos, and sales rather than empty clicks.",
  },
  {
    icon: Layers3,
    title: "Technical & Content Synergy",
    description:
      "Clean crawl architecture, fast Core Web Vitals, and structured data amplify high-value content hubs and commercial landing pages.",
  },
  {
    icon: ShieldCheck,
    title: "White-Hat Authority Growth",
    description:
      "Sustainable off-page authority earned through digital PR, editorial outreach, and linkable assets—never risky shortcuts.",
  },
];

export default function SeoHighlights() {
  return (
    <section className="px-5 pt-20 sm:px-8 sm:pt-24 lg:px-10 lg:pt-28">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
        {pillars.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-2xl border border-white/10 bg-[#070a13] p-6 sm:p-7"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-cyan-300">
                <Icon className="h-5 w-5" strokeWidth={1.7} />
              </span>
              <h2 className="mt-5 text-lg font-medium tracking-tight text-white">
                {item.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
