import React, { useEffect, useRef, useState } from "react";
import { COUNT_UP_DURATION } from "../../../constants/animationDurations";
import UnderlineText from "../../../components/UnderlineText";
import {
  motion,
  animate,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";

function KeyCounter({ target, suffix = "+" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const motionValue = useMotionValue(0);
  useEffect(() => {
    if (!inView) return undefined;
    motionValue.set(0);
    const controls = animate(motionValue, target, {
      duration: COUNT_UP_DURATION,
      ease: [0.42, 0, 0.58, 1],
    });
    return () => controls.stop();
  }, [inView, motionValue, target]);

  useEffect(() => {
    const unsubscribe = motionValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = `${Math.round(latest)}${suffix}`;
      }
    });
    return () => unsubscribe();
  }, [motionValue, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      0{suffix}
    </span>
  );
}

function MetricRow({ item, idx }) {
  const [hovered, setHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  const rowSpotlight = useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, rgba(56, 189, 248, 0.14), rgba(37, 99, 235, 0.05) 50%, transparent 80%)`;

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, x: -24, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.65,
        delay: 0.1 + idx * 0.09,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="relative py-5 px-0 flex items-center text-left overflow-hidden cursor-default select-none"
    >
      {/* Subtle Cursor Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: rowSpotlight }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.28 }}
        className="pointer-events-none absolute inset-0"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-px w-[94%] bg-gradient-to-r from-white/70 via-white/20 to-transparent"
      />

      {/* Bottom Glowing Line Sweep */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          scaleX: hovered ? 1 : 0,
          opacity: hovered ? 1 : 0,
        }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background:
            "linear-gradient(90deg, #2563eb 0%, #22d3ee 65%, transparent 100%)",
        }}
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] origin-left"
      />

      {/* Exact Serviots-Style Aligned Number + Exact Client Brief Label */}
      <div className="relative z-10 flex w-full items-center gap-14 sm:gap-18">
        <motion.div
          animate={{ x: hovered ? 4 : 0 }}
          transition={{ duration: 0.25 }}
          className="w-[130px] sm:w-[160px] shrink-0 text-6xl sm:text-7xl font-medium tracking-tight leading-none"
          style={{
            color: hovered ? "#60a5fa" : "#ffffff",
            transition: "color 0.25s ease",
          }}
        >
          <KeyCounter target={item.value} suffix={item.suffix} />
        </motion.div>

        <p className="text-left text-xs sm:text-sm font-normal text-slate-200 tracking-wide">
          {item.label}
        </p>
      </div>

    </motion.div>
  );
}

export default function NumberKeysSection() {
  // Exact 4 Number Keys from Client Brief
  const keyMetrics = [
    {
      value: 55,
      suffix: "+",
      label: "Marketing Experts",
    },
    {
      value: 52,
      suffix: "+",
      label: "Vetted Developers",
    },
    {
      value: 75,
      suffix: "+",
      label: "Global Clients",
    },
    {
      value: 10,
      suffix: "+",
      label: "Countries Clients",
    },
  ];

  const cardRef = useRef(null);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  const smoothRotateX = useSpring(useTransform(tiltY, [-0.5, 0.5], [14, -14]), {
    stiffness: 150,
    damping: 22,
  });
  const smoothRotateY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-16, 16]), {
    stiffness: 150,
    damping: 22,
  });

  function handleSculptureMove(e) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(xPct);
    tiltY.set(yPct);
  }

  function handleSculptureLeave() {
    tiltX.set(0);
    tiltY.set(0);
  }

  return (
    <section
      id="number-keys"
      className="relative w-full py-20 lg:py-24 overflow-hidden"
      style={{
        backgroundColor: "#02040a",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      {/* Right-side Ambient Blue Glow */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.34, 0.2],
        }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.42) 0%, rgba(6,182,212,0.14) 50%, transparent 72%)",
        }}
        className="pointer-events-none absolute top-1/2 right-[8%] -translate-y-1/2 w-[460px] h-[460px] rounded-full blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* ================= LEFT COLUMN: EXACT BRIEF CONTENT ================= */}
          <div className="w-full text-left">
            <motion.p
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-[.75rem] font-normal uppercase tracking-[.24em] text-[#92979f] mb-3"
            >
            NUMBER KEYS
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-4xl font-medium tracking-tight leading-[1.18] text-white"
            >
              Reachmest: {" "}

               <UnderlineText className="bg-[linear-gradient(90deg,#60a5fa,#22d3ee)] bg-clip-text text-transparent">
                Building Smarter Digital Futures
              </UnderlineText> 
                 <span className="ml-2 text-white">
  Through Marketing Technology
</span>
              
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="mt-4 text-sm sm:text-[15px] text-slate-300 leading-relaxed"
            >
              Accelerate growth with our AI-powered digital marketing and software
              development. We boost visibility, attract quality leads and build smart
              digital solutions that move your business forward at scale.
            </motion.p>

            <div className="mt-8">
              <div
                aria-hidden="true"
                className="h-px w-[94%] bg-gradient-to-r from-white/70 via-white/20 to-transparent"
              />
              {keyMetrics.map((item, idx) => (
                <MetricRow key={item.label} item={item} idx={idx} />
              ))}
            </div>
          </div>

          {/* ================= RIGHT COLUMN: 3D "R" SCULPTURE ================= */}
          <div
            ref={cardRef}
            onMouseMove={handleSculptureMove}
            onMouseLeave={handleSculptureLeave}
            className="w-full flex items-center justify-center cursor-pointer"
            style={{ perspective: "1300px" }}
          >
            <motion.div
              initial={{
                opacity: 0,
                x: 80,
                y: 35,
                scale: 0.5,
                rotate: -30,
                rotateY: -40,
                rotateX: 16,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                rotate: 0,
                rotateY: 0,
                rotateX: 0,
              }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 1.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
                transformStyle: "preserve-3d",
              }}
              className="relative w-full max-w-[430px] aspect-square flex items-center justify-center"
            >
              {/* Outer Rotating Orbital Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute inset-4 rounded-full"
                style={{ border: "1px dashed rgba(96, 165, 250, 0.28)" }}
              >
                <span
                  className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cyan-300"
                  style={{ boxShadow: "0 0 14px #22d3ee" }}
                />
              </motion.div>

              {/* Inner Counter-Rotating Orbital Ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute inset-12 rounded-full"
                style={{ border: "1px solid rgba(37, 99, 235, 0.32)" }}
              >
                <span
                  className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-blue-400"
                  style={{ boxShadow: "0 0 12px #3b82f6" }}
                />
              </motion.div>

              {/* Floating 3D "R" Emblem */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [-1.5, 2, -1.5],
                }}
                transition={{
                  duration: 6.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative w-full h-full flex items-center justify-center p-8"
              >
                <svg
                  viewBox="0 0 440 440"
                  className="w-full h-full"
                  style={{
                    filter: "drop-shadow(0 0 40px rgba(37, 99, 235, 0.5))",
                  }}
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient
                      id="rGlassFront"
                      x1="90"
                      y1="65"
                      x2="355"
                      y2="375"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                      <stop offset="48%" stopColor="#dbeafe" stopOpacity="0.72" />
                      <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.4" />
                    </linearGradient>
                    <linearGradient
                      id="rNeonRim"
                      x1="70"
                      y1="60"
                      x2="370"
                      y2="380"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#38bdf8" />
                      <stop offset="50%" stopColor="#2563eb" />
                      <stop offset="100%" stopColor="#22d3ee" />
                    </linearGradient>
                    <linearGradient
                      id="rBackDepth"
                      x1="110"
                      y1="80"
                      x2="370"
                      y2="395"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#0f172a" stopOpacity="0.8" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M136 96H264C316 96 350 126 350 172C350 207 328 232 293 241L358 358H292L235 250H188V358H136V96ZM188 142V206H258C284 206 298 193 298 174C298 155 284 142 258 142H188Z"
                    fill="url(#rBackDepth)"
                    stroke="#1d4ed8"
                    strokeWidth="4"
                    transform="translate(18, 16)"
                  />

                  <path
                    d="M122 82H250C302 82 336 112 336 158C336 193 314 218 279 227L344 344H278L221 236H174V344H122V82ZM174 128V192H244C270 192 284 179 284 160C284 141 270 128 244 128H174Z"
                    fill="url(#rGlassFront)"
                    stroke="url(#rNeonRim)"
                    strokeWidth="5.5"
                    strokeLinejoin="round"
                  />

                  <circle
                    cx="264"
                    cy="160"
                    r="11"
                    fill="#020617"
                    stroke="#38bdf8"
                    strokeWidth="4"
                  />
                  <circle cx="148" cy="112" r="7" fill="#38bdf8" />
                  <circle
                    cx="306"
                    cy="322"
                    r="9"
                    fill="#020617"
                    stroke="#22d3ee"
                    strokeWidth="3.5"
                  />
                </svg>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
