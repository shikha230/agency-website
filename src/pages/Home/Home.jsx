import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import StatsSection from "./sections/StatsSection";
import NumberKeysSection from "./sections/NumberKeysSection";
import IndustriesShowcaseSection from "./sections/IndustriesShowcaseSection";
import HireExpertsShowcase from "./sections/IndustriesShowcase";
import ExpertiseCapabilities from "./sections/ExpertiseCapabilities";
// import WhyChooseUsSection from "./sections/WhyChooseUsSection";
// import ReachmestBenefitsSection from "./sections/ReachmestBenefitsSection";
// import ReportingProofSection from "./sections/ReportingProofSection";
import WhyChooseReachmest from "./sections/WhyChooseReachmest";
import ReachmestComparisonSection from "./sections/ReachmestComparisonSection";
import HowWeWorkSection from "./sections/HowWeWorkSection";
import WhySwitchToReachmestSection from "./sections/WhySwitchToReachmestSection";
import IndustriesWeServeSection from "./sections/IndustriesWeServeSection";
import ClientsTestimonialsSection from "./sections/ClientsTestimonialsSection";
import FaqSection from "./sections/FaqSection";
import FlexibleHiringCtaSection from "./sections/FlexibleHiringCtaSection";
import WaveGradientButton from "./sections/WaveGradientButton";

const fadeUpVariant = {
  hidden: { opacity: 0, y: 28, filter: "blur(4px)" },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Home() {
  const { scrollY } = useScroll();
  const videoScale = useTransform(scrollY, [0, 700], [1, 1.12]);
  const videoY = useTransform(scrollY, [0, 700], [0, 100]);
  const heroTextY = useTransform(scrollY, [0, 500], [0, -30]);
  const heroOpacity = useTransform(scrollY, [0, 550], [1, 0.25]);

  return (
    <main>
      <section className="relative flex h-screen w-full flex-col justify-end overflow-hidden pb-12 pt-20">
        <motion.div style={{ scale: videoScale, y: videoY }} className="absolute inset-0 z-0 h-full w-full">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1920"
            className="h-full w-full object-cover object-center"
          >
            <source
              src="https://appinventiv.com/wp-content/themes/twentynineteen-child/new-images/video/appi-home-hero-video.mp4"
              type="video/mp4"
            />
            <source
              src="https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_30fps.mp4"
              type="video/mp4"
            />
          </video>
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(to right, #000000 0%, rgba(0,0,0,0.95) 15%, rgba(0,0,0,0.75) 30%, rgba(0,0,0,0.35) 45%, transparent 65%)",
          }}
        />

        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.14, 0.24, 0.14] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-24 -left-24 z-10 h-[480px] w-[480px] rounded-full bg-blue-600/20 blur-[140px]"
        />

        <motion.div
          style={{ y: heroTextY, opacity: heroOpacity }}
          className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-start justify-center gap-8 px-6 sm:px-8 lg:px-7"
        >
          <div className="flex w-full max-w-[440px] flex-col items-start text-left">
            <motion.h1
              initial="hidden"
              animate="visible"
              custom={0.12}
              variants={fadeUpVariant}
              style={{ textShadow: "0 4px 24px rgba(0, 0, 0, 0.65)" }}
              className="text-3xl font-medium leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[42px]"
            >
              Your <span style={{ color: "#3b82f6" }}>Strategic Partner for Growth</span> in the AI Era
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="visible"
              custom={0.26}
              variants={fadeUpVariant}
              style={{ textShadow: "0 2px 14px rgba(0, 0, 0, 0.75)" }}
              className="mt-5 w-full max-w-[440px] text-[10px] font-light leading-relaxed text-slate-100 sm:text-xs lg:text-sm"
            >
              We help businesses to bring their visionary plans into life, by using our AI-powered digital marketing and customized software solutions that are designed to help them in scaling their business into the future.
            </motion.p>

            <motion.div initial="hidden" animate="visible" custom={0.4} variants={fadeUpVariant} className="mt-7">
              <WaveGradientButton href="#contact" icon={ArrowUpRight} size="sm">
                Let&apos;s Grow Your Business
              </WaveGradientButton>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <StatsSection />
      <NumberKeysSection />
      <IndustriesShowcaseSection />
      <ExpertiseCapabilities />
      {/* <WhyChooseUsSection /> */}
      {/* <ReachmestBenefitsSection /> */}
      {/* <ReportingProofSection /> */}
      <HowWeWorkSection />
      <WhyChooseReachmest />
      <WhySwitchToReachmestSection />
      <ReachmestComparisonSection />
      <HireExpertsShowcase />
      <IndustriesWeServeSection />
      <ClientsTestimonialsSection />
      <FaqSection />
      <FlexibleHiringCtaSection />
    </main>
  );
}
