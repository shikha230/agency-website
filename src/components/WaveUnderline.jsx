import { useEffect, useRef, useState } from "react";
import "./WaveUnderline.css";

function getInitialState() {
  if (typeof window === "undefined") return "visible";
  if (!("IntersectionObserver" in window)) return "visible";
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return "visible";
  return "waiting";
}

export default function WaveUnderline({ className = "" }) {
  const svgRef = useRef(null);
  const [state, setState] = useState(getInitialState);

  useEffect(() => {
    if (state !== "waiting") return undefined;

    const svg = svgRef.current;
    if (!svg || !("IntersectionObserver" in window)) {
      setState("visible");
      return undefined;
    }

    const heading = svg.closest("h1, h2, h3") || svg;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState("animated");
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(heading);
    return () => observer.disconnect();
  }, [state]);

  const drawClasses =
    state === "waiting"
      ? "[stroke-dasharray:1000] [stroke-dashoffset:1000]"
      : state === "animated"
        ? "[stroke-dasharray:1000] animate-underline-draw"
        : "";

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 940 40"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M10 26 C150 8, 300 8, 470 18 S800 32, 930 14"
        pathLength="1000"
        fill="none"
        stroke="#0A84FF"
        strokeWidth="5.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className={`${drawClasses} motion-reduce:[stroke-dashoffset:0] motion-reduce:animate-none`}
      />
    </svg>
  );
}
