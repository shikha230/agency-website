import { useLayoutEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { industryInsights } from "./industryInsightsData";

gsap.registerPlugin(ScrollTrigger);

const HOLD_PROGRESS = 0.18;
const TRANSITION_DURATION = 1 - HOLD_PROGRESS;

function stackPose(depth, dimensions) {
  return {
    x: depth * dimensions.offsetX,
    y: depth * dimensions.offsetY,
    z: 36 - depth * 36,
    rotationY: -depth * dimensions.rotationY,
    rotationZ: depth * dimensions.rotationZ,
    scale: 1 - depth * dimensions.scaleStep,
    opacity: 1,
    filter: `brightness(${Math.max(0.58, 1 - depth * 0.14)})`,
    force3D: true,
  };
}

export default function IndustryInsightsSection() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return undefined;

    const cards = Array.from(stage.querySelectorAll("[data-insight-card]"));
    if (cards.length < 2) return undefined;

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add(
        {
          desktop:
            "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          tablet:
            "(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)",
          mobile:
            "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
          reduced: "(prefers-reduced-motion: reduce)",
        },
        ({ conditions }) => {
          if (conditions.reduced) {
            gsap.set(cards, {
              clearProps: "transform,opacity,filter,zIndex",
            });
            return undefined;
          }

          const dimensions = conditions.mobile
            ? {
                offsetX: 16,
                offsetY: 7,
                rotationY: 2.5,
                rotationZ: 1,
                scaleStep: 0.035,
              }
            : conditions.tablet
              ? {
                  offsetX: 22,
                  offsetY: 8,
                  rotationY: 4,
                  rotationZ: 1.5,
                  scaleStep: 0.035,
                }
              : {
                  offsetX: 28,
                  offsetY: 10,
                  rotationY: 6,
                  rotationZ: 2,
                  scaleStep: 0.04,
                };

          cards.forEach((card, index) => {
            gsap.set(card, {
              ...stackPose(index, dimensions),
              zIndex: cards.length - index,
              transformOrigin: "center center",
            });
          });

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: () =>
                `+=${window.innerHeight * (cards.length - 1 + HOLD_PROGRESS)}`,
              pin: stage,
              pinSpacing: true,
              pinReparent: true,
              scrub: 0.6,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          cards.slice(0, -1).forEach((activeCard, index) => {
            const nextCard = cards[index + 1];
            const transitionStart = index + HOLD_PROGRESS;
            const activeCopy = activeCard.querySelector(
              "[data-insight-card-copy]"
            );

            timeline.to(
              activeCard,
              {
                x: () => -window.innerWidth * 0.6,
                z: -36,
                rotationZ: -8,
                rotationY: 25,
                scale: 1.05,
                filter: "brightness(0.48)",
                duration: TRANSITION_DURATION,
                ease: "power2.inOut",
                force3D: true,
              },
              transitionStart
            );
            timeline.to(
              activeCard,
              {
                opacity: 0,
                duration: TRANSITION_DURATION * 0.48,
                ease: "power1.in",
              },
              transitionStart + TRANSITION_DURATION * 0.52
            );
            if (activeCopy) {
              timeline.to(
                activeCopy,
                {
                  opacity: 0,
                  y: 8,
                  duration: TRANSITION_DURATION * 0.3,
                  ease: "power2.in",
                },
                transitionStart + TRANSITION_DURATION * 0.25
              );
            }

            timeline.to(
              nextCard,
              {
                ...stackPose(0, dimensions),
                duration: TRANSITION_DURATION,
                ease: "power3.out",
                force3D: true,
              },
              transitionStart
            );

            for (let backgroundIndex = index + 2; backgroundIndex < cards.length; backgroundIndex += 1) {
              timeline.to(
                cards[backgroundIndex],
                {
                  ...stackPose(backgroundIndex - index - 1, dimensions),
                  duration: TRANSITION_DURATION,
                  ease: "power3.out",
                  force3D: true,
                },
                transitionStart
              );
            }

            cards.forEach((card, cardIndex) => {
              const isPastCard = cardIndex <= index;
              const depthFromActive = cardIndex - index - 1;
              timeline.set(
                card,
                {
                  zIndex: isPastCard
                    ? 0
                    : cards.length - depthFromActive,
                },
                index + 1
              );
            });
          });

          timeline.to({}, { duration: HOLD_PROGRESS }, cards.length - 1);

          return () => {
            timeline.scrollTrigger?.kill();
            timeline.kill();
          };
        }
      );

      return () => media.revert();
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-x-clip border-y border-white/[0.08] bg-[#03060d] text-white"
      aria-labelledby="industry-insights-title"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-2 pt-20 sm:px-8 sm:pt-24 lg:px-10 lg:pt-28">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
            INFORMATION
          </p>
          <h2
            id="industry-insights-title"
            className="text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]"
          >
            How Is the{" "}
            <span className="text-blue-400">Digital Marketing</span> Industry{" "}
            <span className="text-blue-400">Evolving Globally</span>?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Explore the forces shaping digital marketing—from global
            advertising investment to search, video, and AI-powered
            personalization.
          </p>
        </motion.header>
      </div>

      <div
        ref={stageRef}
        className="sticky top-0 z-10 flex h-[100svh] min-h-[600px] items-center justify-center [perspective:1200px] motion-reduce:static motion-reduce:h-auto motion-reduce:min-h-0 motion-reduce:py-8"
        aria-label="Digital marketing industry insight cards"
      >
        <div className="relative h-full w-full max-w-[1200px] [transform-style:preserve-3d] motion-reduce:flex motion-reduce:h-auto motion-reduce:flex-col motion-reduce:items-center motion-reduce:gap-6">
          {industryInsights.map((insight, index) => (
            <article
              key={insight.title}
              data-insight-card
              aria-label={`${index + 1} of ${industryInsights.length}: ${insight.title}`}
              className="insight-deck-card absolute left-1/2 top-1/2 flex aspect-[3/4] w-[85vw] max-w-[360px] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[26px] border border-blue-200/20 bg-[#081225] shadow-[0_30px_90px_rgba(0,0,0,0.6)] [backface-visibility:hidden] motion-reduce:relative motion-reduce:left-auto motion-reduce:top-auto motion-reduce:mb-0 motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:transform-none"
            >
              <div className="relative h-[38%] shrink-0 overflow-hidden bg-gradient-to-br from-blue-950 via-slate-900 to-cyan-950">
                <img
                  src={insight.image}
                  alt={insight.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#081225] via-[#081225]/10 to-transparent"
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#050914]/80 px-3 py-1.5 text-[9px] font-semibold tracking-[0.16em] text-cyan-200 backdrop-blur-md sm:left-5 sm:top-5 sm:text-[10px]">
                  {insight.category}
                </span>
              </div>
              <div
                data-insight-card-copy
                className="flex min-h-0 flex-1 flex-col px-4 pb-4 pt-1 sm:px-5 sm:pb-5"
              >
                <h3 className="text-lg font-semibold leading-snug tracking-tight text-white sm:text-xl">
                  {insight.title}
                </h3>
                <p className="mt-2 overflow-hidden text-xs leading-[1.55] text-slate-300 sm:text-[13px] sm:leading-relaxed">
                  {insight.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
