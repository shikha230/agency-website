import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import UnderlineText from "../../../components/UnderlineText";

/* Fallback height (px) of your fixed navbar. The component also tries to auto-detect it
   (first fixed/sticky <header> or <nav>). Use 0 if your navbar is not fixed. */
const NAV_FALLBACK = 80;

const detectNav = () => {
  const els = document.querySelectorAll("header, nav");
  for (const el of els) {
    const pos = getComputedStyle(el).position;
    if (pos === "fixed" || pos === "sticky") {
      const r = el.getBoundingClientRect();
      if (r.top <= 4 && r.height > 20 && r.height < 200) return Math.round(r.bottom);
    }
  }
  return NAV_FALLBACK;
};

const reasons = [
  {
    title: "Strategy-Led Marketing",
    description: "We invest heavily upfront in research to gain a deep understanding of your business and the problems it faces. This forms the foundation of every campaign we run.",
    points: ["Deep market research", "Audience & competitor insight", "Campaign roadmaps"],
  },
  {
    title: "Integrated Digital Expertise",
    description: "Reachmest is your one stop shop for integrated digital marketing and advertising. We service all areas of digital marketing from SEO, PPC and display to social media channels, content and development.",
    points: ["SEO, PPC & display", "Social media & content", "Web development"],
  },
  {
    title: "Data-Informed Decisions",
    description: "Make more informed marketing decisions using data and performance insights.",
    points: ["Live performance dashboards", "Conversion tracking", "Actionable reporting"],
  },
  {
    title: "Flexible Engagement Models",
    description: "Whether you’re looking for a one-off project or a long term partner, we’re flexible to your needs.",
    points: ["One-off projects", "Monthly retainers", "Dedicated teams"],
  },
  {
    title: "Creative and Technical Capabilities",
    description: "Combine engaging brand communication with the technical expertise needed to support digital performance.",
    points: ["Brand storytelling", "Design & UX", "Technical SEO & development"],
  },
  {
    title: "Transparent Communication",
    description: "We value transparency and regularly communicate with you about your marketing activities.",
    points: ["Regular status updates", "Clear reporting", "Single point of contact"],
  },
  {
    title: "Intelligent AI Solutions",
    description: "Leverage AI-powered solutions to automate processes, improve decision-making, and create smarter business experiences.",
    points: ["Process automation", "Predictive insights", "AI-powered assistants"],
  },
  {
    title: "Scalable Software Development",
    description: "Build customized, scalable software that streamlines workflows, improves efficiency, and supports business growth.",
    points: ["Custom web & mobile apps", "Scalable architecture", "Workflow automation"],
  },
  {
    title: "Connected IoT Technologies",
    description: "Connect devices and systems through IoT solutions that enable real-time monitoring, automation, and smarter operations.",
    points: ["Real-time monitoring", "Device connectivity", "Smart automation"],
  },
  {
    title: "Efficient DevOps Practices",
    description: "Streamline software delivery through automation and continuous integration to improve development speed and system reliability.",
    points: ["CI/CD pipelines", "Cloud automation", "Reliable, faster releases"],
  },
];

export default function WhyChooseReachmest() {
  const [active, setActive] = useState(null);
  const [wrapperH, setWrapperH] = useState(undefined);
  const [reducedMotion, setReducedMotion] = useState(false);

  const wrapperRef = useRef(null);
  const stickyRef = useRef(null);
  const trackRef = useRef(null);
  const accordionRowRef = useRef(null);
  const travel = useRef(0);   // px the track can move horizontally
  const target = useRef(0);   // where the scroll wants the track to be
  const current = useRef(0);  // where the track is now (eased)
  const raf = useRef(null);
  const nav = useRef(NAV_FALLBACK); // navbar height in px
  const [stageH, setStageH] = useState("calc(100vh - 80px)");

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    const onOutsideClick = (event) => {
      if (accordionRowRef.current && !accordionRowRef.current.contains(event.target)) {
        setActive(null);
      }
    };
    document.addEventListener("pointerdown", onOutsideClick);
    return () => document.removeEventListener("pointerdown", onOutsideClick);
  }, []);

  /* ---------- measure: wrapper height = horizontal travel + exactly one stage ---------- */
  const measure = useCallback(() => {
    const track = trackRef.current;
    const sticky = stickyRef.current;
    if (!track || !sticky) return;
    if (window.matchMedia("(max-width: 767px)").matches) {
      setWrapperH(undefined);
      setStageH("auto");
      travel.current = 0;
      track.style.transform = "none";
      return;
    }
    nav.current = detectNav();
    const h = window.innerHeight - nav.current;
    setStageH(`${h}px`);
    travel.current = Math.max(0, track.scrollWidth - sticky.clientWidth);
    setWrapperH(travel.current + h);
    requestAnimationFrame(() => window.dispatchEvent(new Event("scroll"))); // re-evaluate pin state
  }, []);

  useLayoutEffect(() => {
    const initialMeasure = requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    if (stickyRef.current) ro.observe(stickyRef.current);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(initialMeasure);
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  /* ---------- vertical scroll -> horizontal movement ---------- */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const readTarget = () => {
      const wrap = wrapperRef.current;
      const sticky = stickyRef.current;
      if (!wrap || !sticky) return;
      if (window.matchMedia("(max-width: 767px)").matches) {
        sticky.style.position = "relative";
        sticky.style.top = "0px";
        sticky.style.bottom = "auto";
        sticky.style.left = "0px";
        sticky.style.right = "auto";
        sticky.style.width = "100%";
        sticky.style.height = "auto";
        if (trackRef.current) trackRef.current.style.transform = "none";
        return;
      }
      const h = window.innerHeight - nav.current;
      const scrollable = wrap.offsetHeight - h;
      const top = wrap.getBoundingClientRect().top - nav.current;
      const p = scrollable > 0 ? Math.min(1, Math.max(0, -top / scrollable)) : 0;
      target.current = p * travel.current;

      /* JS pinning (works even if a parent has overflow:hidden, where CSS sticky breaks) */
      const st = sticky.style;
      if (top > 0) {                       // before the section: normal flow
        st.position = "relative"; st.top = "0px"; st.bottom = "auto"; st.left = "0px"; st.right = "auto"; st.width = "100%";
      } else if (-top < scrollable) {      // inside: pinned under the navbar
        st.position = "fixed"; st.top = `${nav.current}px`; st.bottom = "auto"; st.left = "0px"; st.right = "0px"; st.width = "auto";
      } else {                             // after: parked at the bottom of the section
        st.position = "absolute"; st.top = "auto"; st.bottom = "0px"; st.left = "0px"; st.right = "auto"; st.width = "100%";
      }
    };

    const tick = () => {
      const d = target.current - current.current;
      current.current = Math.abs(d) < 0.1 || reduced ? target.current : current.current + d * 0.14;
      if (trackRef.current) trackRef.current.style.transform = `translate3d(${-current.current}px,0,0)`;
      raf.current = Math.abs(target.current - current.current) >= 0.1 ? requestAnimationFrame(tick) : null;
    };

    const onScroll = () => {
      readTarget();
      if (!raf.current) raf.current = requestAnimationFrame(tick);
    };

    readTarget();
    current.current = target.current;
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = null;
    };
  }, []);

  return (
    <section
      id="why-choose-reachmest"
      ref={wrapperRef}
      className="relative bg-black text-white"
      style={{ height: wrapperH }}
    >
      <style>{`@keyframes reason-card-breathe { 0%, 100% { opacity: .5; transform: scale(.96); } 50% { opacity: .95; transform: scale(1.04); } } .reason-card-glow { animation: reason-card-breathe 3.2s ease-in-out infinite; } @media (prefers-reduced-motion: reduce) { .reason-card-glow { animation: none; opacity: .65; } }`}</style>
      {/* PINNED STAGE – heading on top, cards fill ALL remaining height (no empty black area) */}
      <div
        ref={stickyRef}
        className="isolate z-10 flex flex-col overflow-hidden bg-black pb-5 pt-5 sm:pb-6 sm:pt-6"
        style={{ position: "relative", height: stageH }}
      >
        {/* heading (stays pinned while the cards move) */}
        <header className="shrink-0 px-[4vw]">
          <h2
            style={{ textShadow: "0 4px 24px rgba(0, 0, 0, 0.65)" }}
            className="max-w-[1400px] text-left text-3xl font-medium leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[42px]"
          >
            Why Global Brands Choose{" "}
            <UnderlineText className="text-[#3b82f6]">Reachmest</UnderlineText>
          </h2>
          <p className="mt-2 max-w-[1400px] text-sm leading-6 text-slate-300 sm:text-base">
            Reachmest brings strategy, technology and marketing execution together to support businesses through various stages of growth. Our differentiator is building practical and actionable solutions to your challenges, goals and objectives in mind.
          </p>
        </header>

        {/* horizontal track – takes the rest of the screen */}
        <div className="mt-4 min-h-0 flex-1 sm:mt-5 max-md:flex-none">
          <div ref={accordionRowRef} className="min-h-[260px] md:min-h-[260px]">
          <ul
            ref={trackRef}
            className="m-0 flex h-full min-h-[260px] w-max list-none items-end gap-[clamp(20px,2.4vw,48px)] p-0 px-[4vw] will-change-transform max-md:h-auto max-md:w-full max-md:flex-col max-md:items-stretch max-md:gap-4 max-md:px-5 max-md:py-5"
          >
            {reasons.map((item, i) => {
              const open = active === i;
              const [titleLead, ...titleHighlight] = item.title.split(" ");
              return (
                <li
                  key={item.title}
                  data-card={i}
                  className="relative isolate w-[400px] shrink-0 self-end max-md:w-full"
                >
                  <span
                    aria-hidden="true"
                    className="reason-card-glow pointer-events-none absolute z-0 rounded-[24px]"
                    style={{
                      inset: "-36px -56px",
                      background: "radial-gradient(ellipse at center, rgba(37, 99, 235, .34) 0%, rgba(37, 99, 235, .18) 62%, transparent 92%)",
                      filter: "blur(26px)",
                      animationDelay: `${i * 130}ms`,
                    }}
                  />
                  <article
                    role="button"
                    tabIndex={0}
                    aria-expanded={open}
                    aria-controls={`reason-description-${i}`}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") setActive(i);
                    }}
                    onPointerLeave={(event) => {
                      if (event.pointerType === "mouse") {
                        setActive((current) => (current === i ? null : current));
                      }
                    }}
                    onClick={() => {
                      if (window.matchMedia("(hover: none)").matches) {
                        setActive((current) => (current === i ? null : i));
                      }
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setActive((current) => (current === i ? null : i));
                      }
                    }}
                    className={`relative z-10 grid w-full cursor-pointer grid-cols-1 overflow-hidden border px-3 py-2 shadow-[0_8px_24px_rgba(0,0,0,.2)] outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:px-4 ${open ? "border-white/20 bg-[#111827]" : "border-white/10 bg-[#0b0e17]"}`}
                    style={{
                      gridTemplateRows: open ? "auto 1fr" : "auto 0fr",
                      minHeight: open ? undefined : "90px",
                      borderRadius: open ? "28px" : "10px",
                      transition: reducedMotion
                        ? "none"
                        : `grid-template-rows ${open ? "500ms 0ms" : "500ms 300ms"} cubic-bezier(0.4, 0, 0.2, 1), border-radius ${open ? "500ms 0ms" : "500ms 300ms"} cubic-bezier(0.4, 0, 0.2, 1), background-color 500ms cubic-bezier(0.4, 0, 0.2, 1), border-color 500ms cubic-bezier(0.4, 0, 0.2, 1)`,
                    }}
                  >
                    {/* Keep the title row fixed while the content row expands above the shared baseline. */}
                    <div className="flex min-h-[2rem] items-center">
                      <h3 className="text-lg font-normal leading-snug tracking-tight text-[#FFFFFF] sm:text-xl">
                        <span>
                          {titleLead}{" "}
                          <span className="text-[#FFFFFF]">
                            {titleHighlight.join(" ")}
                          </span>
                        </span>
                      </h3>
                    </div>

                    <div
                      id={`reason-description-${i}`}
                      className="min-h-0 overflow-hidden"
                      style={{
                        opacity: open ? 1 : 0,
                        transform: open ? "translateY(0)" : "translateY(10px)",
                        transition: reducedMotion ? "none" : `opacity 300ms ${open ? "80ms" : "0ms"}, transform 300ms ${open ? "80ms" : "0ms"}`,
                      }}
                    >
                      <div>
                        <div className="h-px bg-white/10" style={{ opacity: open ? 1 : 0, transform: open ? "translateY(0)" : "translateY(10px)", transition: reducedMotion ? "none" : `opacity 300ms ${open ? "0ms" : "0ms"}, transform 300ms ${open ? "0ms" : "0ms"}` }} />
                        <p className="mt-1 text-xs leading-4 text-slate-300" style={{ opacity: open ? 1 : 0, transform: open ? "translateY(0)" : "translateY(10px)", transition: reducedMotion ? "none" : `opacity 300ms ${open ? "80ms" : "0ms"}, transform 300ms ${open ? "80ms" : "0ms"}` }}>
                          {item.description}
                        </p>
                        <div className="relative mt-2 min-h-20 flex-1 overflow-hidden rounded-2xl" style={{ opacity: open ? 1 : 0, transform: open ? "translateY(0)" : "translateY(10px)", transition: reducedMotion ? "none" : `opacity 300ms ${open ? "160ms" : "0ms"}, transform 300ms ${open ? "160ms" : "0ms"}` }}>
                          <ul className="absolute inset-0 m-0 flex list-none flex-col justify-center gap-1 overflow-y-auto overscroll-contain rounded-none bg-[#2a2a2d] px-4 py-2">
                            {item.points.map((pt) => (
                              <li
                                key={pt}
                                className="flex items-center gap-2.5 text-xs font-medium leading-5 text-white sm:text-[.78rem]"
                              >
                                <span className="size-1.5 shrink-0 rounded-full bg-white" />
                                {pt}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
