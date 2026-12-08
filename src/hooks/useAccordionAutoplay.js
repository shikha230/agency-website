import { useEffect, useRef, useState } from "react";

export const AUTOPLAY_MS = 8000;

export function useAccordionAutoplay(itemCount, sectionRef) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [inViewPaused, setInViewPaused] = useState(true);
  const [hiddenPaused, setHiddenPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [cycleVersion, setCycleVersion] = useState(0);
  const remainingRef = useRef(AUTOPLAY_MS);
  const resetCycleRef = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateReducedMotion = () => setReducedMotion(mediaQuery.matches);
    updateReducedMotion();
    mediaQuery.addEventListener?.("change", updateReducedMotion);

    return () => mediaQuery.removeEventListener?.("change", updateReducedMotion);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const section = sectionRef.current;
    if (!section) return undefined;

    if (!("IntersectionObserver" in window)) {
      setInViewPaused(false);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setInViewPaused(!entry.isIntersecting);
    }, { threshold: 0.12 });

    observer.observe(section);
    return () => observer.disconnect();
  }, [sectionRef]);

  useEffect(() => {
    if (typeof document === "undefined") return undefined;

    const updateVisibility = () => setHiddenPaused(document.hidden);
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);

    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(0);
      return undefined;
    }

    if (hoverPaused || inViewPaused || hiddenPaused) {
      return undefined;
    }

    let frameId = 0;
    let elapsed = 0;
    let completed = false;
    const capturedCycle = resetCycleRef.current;
    const duration = remainingRef.current;
    const startedAt = performance.now();

    setProgress(1 - duration / AUTOPLAY_MS);

    const tick = (now) => {
      elapsed = now - startedAt;
      const remaining = Math.max(0, duration - elapsed);
      setProgress(1 - remaining / AUTOPLAY_MS);

      if (remaining <= 0) {
        completed = true;
        remainingRef.current = AUTOPLAY_MS;
        resetCycleRef.current += 1;
        setProgress(0);
        setActiveIndex((current) => (current + 1) % itemCount);
        setCycleVersion((current) => current + 1);
        return;
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      if (!completed && capturedCycle === resetCycleRef.current) {
        remainingRef.current = Math.max(0, duration - elapsed);
      }
    };
  }, [activeIndex, cycleVersion, hoverPaused, hiddenPaused, inViewPaused, itemCount, reducedMotion]);

  const activateItem = (index) => {
    if (index < 0 || index >= itemCount) return;
    remainingRef.current = AUTOPLAY_MS;
    resetCycleRef.current += 1;
    setProgress(0);
    setActiveIndex(index);
    setCycleVersion((current) => current + 1);
  };

  const hoverProps = {
    onMouseEnter: () => setHoverPaused(true),
    onMouseLeave: () => setHoverPaused(false),
  };

  return {
    activeIndex,
    progress,
    activateItem,
    hoverProps,
    reducedMotion,
  };
}
