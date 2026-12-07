import React, { useEffect, useRef, useState } from "react";
import { COUNT_UP_DURATION } from "../../../constants/animationDurations";
import {
  motion,
  animate,
  useInView,
  useMotionValue,
  useMotionTemplate,
} from "framer-motion";

function AnimatedCounter({ target, prefix = "", suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });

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
        const formatted = Math.round(latest).toLocaleString("en-US");
        ref.current.textContent = `${prefix}${formatted}${suffix}`;
      }
    });
    return () => unsubscribe();
  }, [motionValue, prefix, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}0{suffix}
    </span>
  );
}

function StatCard({ stat, index, total }) {
  const [hovered, setHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  const spotlightBg = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, rgba(56, 189, 248, 0.2), rgba(37, 99, 235, 0.08) 45%, transparent 80%)`;

  // Left cards (0, 1, 2): smooth slide & unfold from left depth
  // Right cards (3, 4): pop-out from inner depth ("ander se bahar") with 3D scale & perspective
  const isRightSide = index >= 3;

  const initialAnimation = isRightSide
    ? {
        opacity: 0,
        scale: 0.68,
        y: 28,
        rotateX: 18,
        rotateY: index === 3 ? -14 : -22,
        filter: "blur(8px)",
      }
    : {
        opacity: 0,
        x: -36,
        y: 18,
        scale: 0.92,
        rotateY: 14,
        filter: "blur(6px)",
      };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={initialAnimation}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        rotateX: 0,
        rotateY: 0,
        filter: "blur(0px)",
      }}
      whileHover={{
        y: -4,
        transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
      }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: isRightSide ? 0.95 : 0.78,
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`relative px-5 py-9 md:px-7 md:py-11 flex flex-col justify-center overflow-hidden cursor-default select-none ${
        index === total - 1 ? "col-span-2 sm:col-span-1" : ""
      }`}
      style={{
        transformStyle: "preserve-3d",
        borderRight: "1px solid rgba(255, 255, 255, 0.08)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      {/* Inner Depth Pulse Glow on Arrival */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.55, scale: 0.5 }}
        whileInView={{ opacity: 0, scale: 1.5 }}
        viewport={{ once: true }}
        transition={{
          duration: 1.1,
          delay: index * 0.12 + 0.1,
          ease: "easeOut",
        }}
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.35) 0%, rgba(37,99,235,0.12) 50%, transparent 75%)",
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Interactive Cursor Spotlight Glow */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Top Expanding Neon Line on Hover */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          scaleX: hovered ? 1 : 0,
          opacity: hovered ? 1 : 0,
        }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background:
            "linear-gradient(90deg, transparent, #3b82f6, #22d3ee, #3b82f6, transparent)",
        }}
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] origin-center"
      />

      {/* Subtle Bottom Blue Glow Bar */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: hovered ? 0.9 : 0,
        }}
        transition={{ duration: 0.35 }}
        style={{
          background:
            "radial-gradient(ellipse at bottom, rgba(37,99,235,0.32), transparent 70%)",
        }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
      />

      {/* Stat Value with Smooth Depth Pop & Glow */}
      <motion.div
        animate={{
          y: hovered ? -3 : 0,
          scale: hovered ? 1.03 : 1,
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 text-2xl sm:text-3xl xl:text-[36px] font-light tracking-tight leading-none origin-left"
      >
        {stat.type === "text" ? (
          <motion.span
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: index * 0.12 + 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={
              stat.accent
                ? {
                    background: "linear-gradient(90deg, #60a5fa, #22d3ee)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }
                : {
                    color: hovered ? "#93c5fd" : "#ffffff",
                    transition: "color 0.3s ease",
                  }
            }
            className="inline-block"
          >
            {stat.display}
          </motion.span>
        ) : (
          <span
            style={{
              color: hovered ? "#93c5fd" : "#ffffff",
              transition: "color 0.3s ease",
            }}
          >
            <AnimatedCounter
              target={stat.value}
              prefix={stat.prefix}
              suffix={stat.suffix}
            />
          </span>
        )}
      </motion.div>

      {/* Label */}
      <div className="relative z-10 mt-3.5">
        <p className="text-xs sm:text-[13px] text-slate-300/90 font-normal tracking-wide leading-snug">
          {stat.label}
        </p>
      </div>
    </motion.div>
  );
}

export default function StatsSection() {
  // Exact 5 Blocks from Client Brief
  const stats = [
    {
      type: "number",
      value: 98,
      prefix: "",
      suffix: "%",
      label: "Retention Rate",
    },
    {
      type: "number",
      value: 9,
      prefix: "$",
      suffix: "/hr",
      label: "Starting Cost",
    },
    {
      type: "text",
      display: "Flexible",
      accent: false,
      label: "Engagement Model",
    },
    {
      type: "text",
      display: "FREE",
      accent: true,
      label: "CONSULTATION",
    },
    {
      type: "number",
      value: 15,
      prefix: "",
      suffix: "+ YEARS",
      label: "of Combined Experience",
    },
  ];

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: "#040814",
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        perspective: "1100px",
      }}
    >
      {/* Animated Ambient Blue Glow Beam */}
      <motion.div
        aria-hidden="true"
        animate={{
          x: [-40, 60, -40],
          opacity: [0.16, 0.3, 0.16],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.35), transparent 70%)",
        }}
        className="pointer-events-none absolute -top-24 right-1/4 w-[520px] h-[260px] rounded-full blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
          style={{ transformStyle: "preserve-3d" }}
        >
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              stat={stat}
              index={index}
              total={stats.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
