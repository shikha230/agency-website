import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import UnderlineText from "../../../components/UnderlineText";
import image1 from "../../../assets/image (1).jpg";
import image2 from "../../../assets/image (2).jpg";
import image3 from "../../../assets/image (3).jpg";
import image4 from "../../../assets/image (4).jpg";
import image5 from "../../../assets/image (5).jpg";

const benefits = [
  {
    title: <>You can finally see <span>which marketing brings in revenue.</span></>,
    detail: "We connect your marketing activity to meaningful business outcomes, so you can see what is working and make confident decisions about what comes next.",
  },
  {
    title: <>Every lead is tracked, <span>down to the phone call.</span></>,
    detail: "From the first click to the first conversation, clear reporting helps your team understand where enquiries come from and where to focus.",
  },
  {
    title: <>You show up in <span>ChatGPT and AI answers,</span> not only on Google.</>,
    detail: "We build a durable search presence across traditional search and emerging AI discovery, helping customers find your expertise wherever they ask.",
  },
  {
    title: <>One team runs <span>SEO, ads, email, social and web.</span></>,
    detail: "Bring strategy and execution together with one connected team, fewer handoffs, and campaigns that work toward the same growth goals.",
  },
  {
    title: <>You picked an agency with <span>proof from businesses like yours.</span></>,
    detail: "Our specialists pair practical experience with transparent communication, building a partnership that stays focused on your business and its results.",
  },
];

const photos = [
  { src: image5, alt: "Reachmest team members talking", className: "col-span-2 aspect-[2/1]" },
  { src: image4, alt: "Team collaborating around a meeting table", className: "aspect-[1.15/1]" },
  { src: image3, alt: "Team workshop in a conference room", className: "aspect-[1.15/1]" },
  { src: image2, alt: "Reachmest team group photo", className: "aspect-[1.15/1]" },
  { src: image1, alt: "Team event with colleagues gathered together", className: "aspect-[1.15/1]" },
];

export default function ReachmestBenefitsSection() {
  const [expandedIndex, setExpandedIndex] = useState(null);
  return (
    <section id="results" className="relative overflow-hidden bg-[#02040a] px-[clamp(1.25rem,5vw,5rem)] py-[clamp(2.5rem,6vh,5rem)] text-white">
      <div className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 text-[28px] font-semibold leading-[1.2] tracking-tight sm:text-[32px]"
        >
          Working with Reachmest <UnderlineText className="bg-gradient-to-r from-[#4da4f4] to-[#28c4dc] bg-clip-text text-transparent">pays off.</UnderlineText>
        </motion.h2>

        <div className="grid items-stretch gap-7 lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1.34fr)] lg:gap-10">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:h-[468px] lg:min-h-0 lg:grid-rows-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]"
          >
            {photos.map((photo, index) => (
              <motion.div
                key={photo.src}
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.48, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.025 }}
                className={`blue-backlight transition-[filter] duration-300 motion-reduce:transition-none min-h-0 overflow-hidden rounded-xl border border-white/10 bg-[#0b1e2b] shadow-[0_8px_26px_rgba(0,0,0,0.18)] lg:aspect-auto ${photo.className}`}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }}
            className="space-y-2.5 sm:space-y-3 lg:min-h-[468px]"
          >
            {benefits.map((benefit, index) => {
              const isExpanded = expandedIndex === index;
              const panelId = `reachmest-benefit-${index}`;
              return (
                <motion.article
                  key={index}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.48, ease: [0.16, 1, 0.3, 1] } },
                  }}
                  className={`blue-backlight overflow-hidden rounded-xl border transition-[border-color,background-color,box-shadow,filter] duration-300 ${isExpanded ? "border-blue-400/50 bg-[#0b2436] shadow-[0_14px_34px_rgba(37,99,235,0.16)]" : "border-white/10 bg-[#071827]/85 shadow-[0_8px_26px_rgba(0,0,0,0.18)]"}`}
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => setExpandedIndex(isExpanded ? null : index)}
                    className="flex min-h-[66px] w-full items-center gap-3 px-3.5 py-3 text-left sm:min-h-[72px] sm:gap-4 sm:px-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-sm font-semibold text-blue-300">{index + 1}</span>
                    <span className="flex-1 text-[13px] font-semibold leading-5 text-slate-100 sm:text-sm sm:leading-6">{benefit.title}</span>
                    <motion.span
                      animate={{ rotate: isExpanded ? 45 : 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#4da4f4] to-[#28c4dc] text-[#02040a]"
                    >
                      <Plus size={18} strokeWidth={2.5} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-4 pb-4 pl-[3.9rem] text-sm leading-relaxed text-[#aeb9c6] sm:pl-[4.25rem]">{benefit.detail}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
