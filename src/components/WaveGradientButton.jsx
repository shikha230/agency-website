import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function WaveGradientButton({
  children,
  href = "#contact",
  onClick,
  icon: Icon = ArrowUpRight,
  size = "lg", // "sm" | "lg"
  className = "",
}) {
  const [hovered, setHovered] = useState(false);
  const isSmall = size === "sm";

  const buttonBody = (
    <motion.span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: "linear-gradient(135deg, #0d2b6b 0%, #1d4ed8 55%, #0f347d 100%)",
        boxShadow: hovered
          ? "0 12px 34px rgba(6, 182, 212, 0.55), 0 0 0 1px rgba(103, 232, 249, 0.65)"
          : "0 8px 25px rgba(29, 78, 216, 0.45), 0 0 0 1px rgba(96, 165, 250, 0.45)",
      }}
      className={`relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-semibold text-white cursor-pointer select-none transition-shadow duration-300 ${
        isSmall ? "px-5 py-2.5 text-xs" : "px-7 py-4 text-sm"
      } ${className}`}
    >
      {/* Smooth Wave Gradient Layer (Hover par left se right wave ki tarah sweep karta hai) */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          x: hovered ? "0%" : "-115%",
        }}
        transition={{
          duration: 0.55,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          background:
            "linear-gradient(110deg, #1d4ed8 0%, #0284c7 45%, #06b6d4 80%, #38bdf8 100%)",
        }}
        className="pointer-events-none absolute inset-0 rounded-full"
      />

      {/* Soft Glossy Shine Wave on Hover */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          x: hovered ? "140%" : "-140%",
        }}
        transition={{
          duration: 0.75,
          ease: "easeInOut",
        }}
        style={{
          background:
            "linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.32) 50%, transparent 80%)",
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Button Text & Rotating Icon */}
      <span className="relative z-10 flex items-center gap-2.5 tracking-wide text-white">
        <span>{children}</span>
        {Icon && (
          <motion.span
            animate={{
              rotate: hovered ? 45 : 0,
              scale: hovered ? 1.08 : 1,
            }}
            transition={{ duration: 0.25 }}
            style={{
              backgroundColor: hovered
                ? "rgba(255, 255, 255, 0.24)"
                : "rgba(255, 255, 255, 0.14)",
            }}
            className={`${
              isSmall ? "w-5 h-5" : "w-6 h-6"
            } rounded-full flex items-center justify-center`}
          >
            <Icon className={isSmall ? "w-3 h-3" : "w-4 h-4"} />
          </motion.span>
        )}
      </span>
    </motion.span>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className="inline-block">
        {buttonBody}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className="inline-block">
      {buttonBody}
    </button>
  );
}