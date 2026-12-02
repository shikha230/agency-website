import React, { useState, useEffect } from "react";
import Lenis from "lenis";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  PhoneCall,
  Cpu,
  Menu,
  X,
  Sparkles,
} from "lucide-react";
import StatsSection from "./components/StatsSection";
import NumberKeysSection from "./components/NumberKeysSection";
import IndustriesShowcaseSection from "./components/IndustriesShowcaseSection";
import WhyChooseUsSection from "./components/WhyChooseUsSection";
import ReachmestBenefitsSection from "./components/ReachmestBenefitsSection";
import WaveGradientButton from "./components/WaveGradientButton";

const fadeUpVariant = {
  hidden: { opacity: 0, y: 28, filter: "blur(4px)" },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.75,
      delay,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const videoScale = useTransform(scrollY, [0, 700], [1, 1.12]);
  const videoY = useTransform(scrollY, [0, 700], [0, 100]);
  const heroTextY = useTransform(scrollY, [0, 500], [0, -30]);
  const heroOpacity = useTransform(scrollY, [0, 550], [1, 0.25]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Services", href: "#services" },
    { label: "Expertise", href: "#expertise" },
    { label: "Hire Experts", href: "#hire-experts" },
    { label: "SEO Services", href: "#seo-services" },
    { label: "Why Reachmest", href: "#why-choose-us" },
  ];

  return (
    <div className="min-h-screen bg-[#02040a] text-white selection:bg-blue-600 selection:text-white overflow-x-hidden">
      {/* Top Glowing Scroll Progress Line */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-500 origin-left z-[60] shadow-[0_0_12px_rgba(59,130,246,0.8)]"
      />

      {/* ================= NAVBAR ================= */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#030712]/90 backdrop-blur-xl border-b border-white/10 py-3.5 shadow-2xl shadow-blue-950/30"
            : "bg-gradient-to-b from-black/85 via-black/45 to-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-600/40 group-hover:rotate-6 group-hover:scale-105 transition-all duration-300">
              <span className="font-black text-white text-xl tracking-tighter">
                R
              </span>
            </div>
            <span className="text-xl font-bold tracking-tight text-white uppercase">
              REACH<span className="text-blue-400">MEST</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-200">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="hover:text-blue-400 transition-colors flex items-center gap-1 group"
              >
                {item.label}
                <ChevronDown className="w-3.5 h-3.5 opacity-70 group-hover:rotate-180 transition-transform duration-300" />
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3.5">
            <a
              href="#hire-experts"
              className="px-4 py-2 rounded-full text-xs font-semibold tracking-wide text-slate-200 border border-blue-500/40 bg-blue-950/30 hover:border-blue-400 hover:bg-blue-900/50 transition-all"
            >
              Hire Dedicated Team
            </a>
            <WaveGradientButton href="#contact" icon={PhoneCall} size="sm">
              Free Consultation
            </WaveGradientButton>
          </div>

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="lg:hidden p-2 text-slate-200 hover:text-white"
          >
            {mobileMenu ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden bg-[#060d1f]/95 backdrop-blur-xl border-b border-blue-900/50 px-6 py-5 space-y-4"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenu(false)}
                className="block text-sm text-slate-200"
              >
                {item.label}
              </a>
            ))}
            <WaveGradientButton
              href="#contact"
              icon={PhoneCall}
              size="sm"
              onClick={() => setMobileMenu(false)}
            >
              Free Consultation
            </WaveGradientButton>
          </motion.div>
        )}
      </header>

      {/* ================= SECTION 1: FULLSCREEN HERO BANNER (100VH) ================= */}
{/* ================= SECTION 1: FULLSCREEN HERO BANNER ================= */}
      <section className="relative w-full h-screen flex flex-col justify-end pt-20 pb-12 overflow-hidden">
        {/* Full-Cover Background Video */}
        <motion.div
          style={{ scale: videoScale, y: videoY }}
          className="absolute inset-0 w-full h-full z-0"
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1920"
            className="w-full h-full object-cover object-center"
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

        {/* Black Overlay Only on Left Side */}
<div
  aria-hidden="true"
  className="absolute inset-0 z-10 pointer-events-none"
  style={{
    background:
      "linear-gradient(to right, #000000 0%, rgba(0,0,0,0.95) 15%, rgba(0,0,0,0.75) 30%, rgba(0,0,0,0.35) 45%, transparent 65%)",
  }}
/>


        {/* Subtle Blue Glow */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.14, 0.24, 0.14],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-24 -left-24 w-[480px] h-[480px] bg-blue-600/20 rounded-full blur-[140px] z-10"
        />

        {/* Properly Positioned Foreground Container */}
        <motion.div
          style={{ y: heroTextY, opacity: heroOpacity }}
          className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-7 flex flex-col justify-center items-start gap-8"
        >
          {/* Left Aligned Column — Exact Doc Text & Color Highlight */}
          <div className="w-full max-w-[440px] flex flex-col items-start text-left">
            <motion.h1
              initial="hidden"
              animate="visible"
              custom={0.12}
              variants={fadeUpVariant}
              style={{ textShadow: "0 4px 24px rgba(0, 0, 0, 0.65)" }}
              className="text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-tight leading-[1.12] text-white"
            >
              Your{" "}
              <span style={{ color: "#3b82f6" }}>
                Strategic Partner for Growth
              </span>{" "}
              in the AI Era
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="visible"
              custom={0.26}
              variants={fadeUpVariant}
              style={{ textShadow: "0 2px 14px rgba(0, 0, 0, 0.75)" }}
              className="mt-5 w-full text-slate-100 text-[10px] sm:text-xs lg:text-sm font-light leading-relaxed max-w-[440px]"
            >
              We help businesses to bring their visionary plans into life, by
              using our AI-powered digital marketing and customized software
              solutions that are designed to help them in scaling their business
              into the future.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              custom={0.4}
              variants={fadeUpVariant}
              className="mt-7"
            >
              <WaveGradientButton
                href="#contact"
                icon={ArrowUpRight}
                size="sm"
              >
                Let&apos;s Grow Your Business
              </WaveGradientButton>
            </motion.div>
          </div>

        </motion.div>
      </section>

      {/* ================= SECTION 2: COUNT-UP METRICS BAR ================= */}
      <StatsSection />

      {/* ================= SECTION 3: NUMBER KEYS & 3D VISUAL ================= */}
      <NumberKeysSection />

      {/* ================= SECTION 4: PINNED SEO SERVICES SHOWCASE ================= */}
      <IndustriesShowcaseSection />

      {/* ================= SECTION 5: WHY REACHMEST ================= */}
      <WhyChooseUsSection />

      {/* ================= SECTION 6: REACHMEST BENEFITS ================= */}
      <ReachmestBenefitsSection />
    </div>
  );
}
