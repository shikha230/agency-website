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

const EASE = "ease-[cubic-bezier(.22,1,.36,1)]";

export default function WhyChooseReachmest() {
  const [active, setActive] = useState(null);
  const [wrapperH, setWrapperH] = useState(undefined);

  const wrapperRef = useRef(null);
  const stickyRef = useRef(null);
  const trackRef = useRef(null);
  const travel = useRef(0);   // px the track can move horizontally
  const target = useRef(0);   // where the scroll wants the track to be
  const current = useRef(0);  // where the track is now (eased)
  const raf = useRef(null);
  const nav = useRef(NAV_FALLBACK); // navbar height in px
  const [stageH, setStageH] = useState("calc(100vh - 80px)");

  /* ---------- measure: wrapper height = horizontal travel + exactly one stage ---------- */
  const measure = useCallback(() => {
    const track = trackRef.current;
    const sticky = stickyRef.current;
    if (!track || !sticky) return;
    nav.current = detectNav();
    const h = window.innerHeight - nav.current;
    setStageH(`${h}px`);
    travel.current = Math.max(0, track.scrollWidth - sticky.clientWidth);
    setWrapperH(travel.current + h);
    requestAnimationFrame(() => window.dispatchEvent(new Event("scroll"))); // re-evaluate pin state
  }, []);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    if (stickyRef.current) ro.observe(stickyRef.current);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, [measure]);

  /* ---------- vertical scroll -> horizontal movement ---------- */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const readTarget = () => {
      const wrap = wrapperRef.current;
      const sticky = stickyRef.current;
      if (!wrap || !sticky) return;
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

  /* keyboard: when a card gets focus, scroll the page so that card comes into view */
  const revealCard = (el) => {
    const sticky = stickyRef.current;
    const wrap = wrapperRef.current;
    if (!sticky || !wrap || !el) return;
    sticky.scrollLeft = 0;
    const want = Math.min(travel.current, Math.max(0, el.offsetLeft - (sticky.clientWidth - el.offsetWidth) / 2));
    const scrollable = wrap.offsetHeight - (window.innerHeight - nav.current);
    const y = window.scrollY + wrap.getBoundingClientRect().top - nav.current + (travel.current ? (want / travel.current) * scrollable : 0);
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section
      id="why-choose-reachmest"
      ref={wrapperRef}
      className="relative bg-black text-white"
      style={{ height: wrapperH }}
    >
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
        <div className="mt-4 min-h-0 flex-1 sm:mt-5">
          <ul
            ref={trackRef}
            className="m-0 flex h-full w-max list-none items-center gap-[clamp(16px,2vw,40px)] p-0 px-[4vw] will-change-transform"
          >
            {reasons.map((item, i) => {
              const open = active === i;
              const [titleLead, ...titleHighlight] = item.title.split(" ");
              return (
                <li
                  key={item.title}
                  data-card={i}
                  className="w-[76vw] shrink-0 sm:w-[48vw] lg:w-[30vw] lg:max-w-[540px]"
                >
                  <article
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") setActive(i);
                    }}
                    onPointerLeave={(event) => {
                      if (event.pointerType === "mouse") setActive((current) => (current === i ? null : current));
                    }}
                    className={`blue-backlight flex min-h-[7rem] cursor-default flex-col overflow-hidden rounded-[clamp(22px,3vw,40px)] border-2 border-[#168aff] bg-gradient-to-br from-[#062d78] via-[#020b1d] to-[#073ca8] px-4 py-3 shadow-[0_0_18px_rgba(22,138,255,.55),0_0_70px_rgba(0,83,255,.28)] outline-none transition-[background-color,border-color,box-shadow,filter] duration-500 ${EASE} motion-reduce:transition-none sm:px-5 focus-within:border-sky-300`}
                  >
                    {/* clickable heading */}
                    <div className={`flex items-center transition-[flex-basis] duration-500 ${EASE} motion-reduce:transition-none ${open ? "min-h-[2.5rem] flex-none sm:min-h-[3rem]" : "min-h-[2.5rem] flex-1 sm:min-h-[3rem]"}`}>
                      <h3 className="text-base font-semibold leading-snug tracking-tight text-white sm:text-lg">
                        <button
                          type="button"
                          aria-expanded={open}
                          aria-controls={`reason-description-${i}`}
                          onClick={(event) => {
                            if (event.detail === 0 || window.matchMedia("(hover: none)").matches) {
                              setActive((current) => (current === i ? null : i));
                            } else {
                              setActive(i);
                            }
                          }}
                          onFocus={(e) => revealCard(e.currentTarget.closest("li"))}
                          className="w-full text-left"
                        >
                          {titleLead}{" "}
                          <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-blue-500 bg-clip-text text-transparent">
                            {titleHighlight.join(" ")}
                          </span>
                        </button>
                      </h3>
                    </div>

                    <div
                      id={`reason-description-${i}`}
                      className={`min-h-0 overflow-hidden transition-[max-height,margin,opacity] duration-500 ${EASE} motion-reduce:transition-none ${open ? "mt-3 max-h-96 opacity-100" : "mt-0 max-h-0 opacity-0"}`}
                    >
                      <div>
                        <div className="h-px bg-white/10" />
                        <p className="mt-2 text-xs leading-5 text-slate-300 sm:text-sm sm:leading-6">
                          {item.description}
                        </p>
                        <div className="relative mt-2 min-h-20 flex-1 overflow-hidden rounded-2xl">
                          <ul className={`absolute inset-0 m-0 flex list-none flex-col justify-center gap-1 overflow-y-auto overscroll-contain rounded-2xl bg-[#2a2a2d] px-4 py-2 transition-opacity duration-500 ${EASE} motion-reduce:transition-none ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}>
                            {item.points.map((pt, k) => (
                              <li
                                key={pt}
                                style={{ transitionDelay: open ? `${80 + k * 70}ms` : "0ms" }}
                                className={`flex items-center gap-2.5 text-xs font-medium leading-5 text-white transition-[transform,opacity] duration-500 ${EASE} motion-reduce:transition-none sm:text-[.78rem] ${open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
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
    </section>
  );
}
