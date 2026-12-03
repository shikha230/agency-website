import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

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
    image: "/images/why-reachmest/strategy-led-marketing.jpg", // <- apni image ka path yahan daalein
    description: "We invest heavily upfront in research to gain a deep understanding of your business and the problems it faces. This forms the foundation of every campaign we run.",
    points: ["Deep market research", "Audience & competitor insight", "Campaign roadmaps"],
  },
  {
    title: "Integrated Digital Expertise",
    image: "/images/why-reachmest/integrated-digital-expertise.jpg", // <- apni image ka path yahan daalein
    description: "Reachmest is your one stop shop for integrated digital marketing and advertising. We service all areas of digital marketing from SEO, PPC and display to social media channels, content and development.",
    points: ["SEO, PPC & display", "Social media & content", "Web development"],
  },
  {
    title: "Data-Informed Decisions",
    image: "/images/why-reachmest/data-informed-decisions.jpg", // <- apni image ka path yahan daalein
    description: "Make more informed marketing decisions using data and performance insights.",
    points: ["Live performance dashboards", "Conversion tracking", "Actionable reporting"],
  },
  {
    title: "Flexible Engagement Models",
    image: "/images/why-reachmest/flexible-engagement-models.jpg", // <- apni image ka path yahan daalein
    description: "Whether you’re looking for a one-off project or a long term partner, we’re flexible to your needs.",
    points: ["One-off projects", "Monthly retainers", "Dedicated teams"],
  },
  {
    title: "Creative and Technical Capabilities",
    image: "/images/why-reachmest/creative-technical-capabilities.jpg", // <- apni image ka path yahan daalein
    description: "Combine engaging brand communication with the technical expertise needed to support digital performance.",
    points: ["Brand storytelling", "Design & UX", "Technical SEO & development"],
  },
  {
    title: "Transparent Communication",
    image: "/images/why-reachmest/transparent-communication.jpg", // <- apni image ka path yahan daalein
    description: "We value transparency and regularly communicate with you about your marketing activities.",
    points: ["Regular status updates", "Clear reporting", "Single point of contact"],
  },
  {
    title: "Intelligent AI Solutions",
    image: "/images/why-reachmest/intelligent-ai-solutions.jpg", // <- apni image ka path yahan daalein
    description: "Leverage AI-powered solutions to automate processes, improve decision-making, and create smarter business experiences.",
    points: ["Process automation", "Predictive insights", "AI-powered assistants"],
  },
  {
    title: "Scalable Software Development",
    image: "/images/why-reachmest/scalable-software-development.jpg", // <- apni image ka path yahan daalein
    description: "Build customized, scalable software that streamlines workflows, improves efficiency, and supports business growth.",
    points: ["Custom web & mobile apps", "Scalable architecture", "Workflow automation"],
  },
  {
    title: "Connected IoT Technologies",
    image: "/images/why-reachmest/connected-iot-technologies.jpg", // <- apni image ka path yahan daalein
    description: "Connect devices and systems through IoT solutions that enable real-time monitoring, automation, and smarter operations.",
    points: ["Real-time monitoring", "Device connectivity", "Smart automation"],
  },
  {
    title: "Efficient DevOps Practices",
    image: "/images/why-reachmest/efficient-devops-practices.jpg", // <- apni image ka path yahan daalein
    description: "Streamline software delivery through automation and continuous integration to improve development speed and system reliability.",
    points: ["CI/CD pipelines", "Cloud automation", "Reliable, faster releases"],
  },
];

const EASE = "ease-[cubic-bezier(.22,1,.36,1)]";

export default function WhyChooseReachmest() {
  const [active, setActive] = useState(null); // card that is open (hover / focus / tap)
  const [wrapperH, setWrapperH] = useState(undefined);

  const wrapperRef = useRef(null);
  const stickyRef = useRef(null);
  const trackRef = useRef(null);
  const travel = useRef(0);   // px the track can move horizontally
  const target = useRef(0);   // where the scroll wants the track to be
  const current = useRef(0);  // where the track is now (eased)
  const raf = useRef(null);
  const pointer = useRef(null); // last mouse position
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

    // keeps hover live while cards slide under a resting cursor
    const syncHover = () => {
      const p = pointer.current;
      if (!p) return;
      const card = document.elementFromPoint(p.x, p.y)?.closest?.("[data-card]");
      const next = card ? Number(card.dataset.card) : null;
      setActive((cur) => (cur === next ? cur : next));
    };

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
      syncHover();
      raf.current = Math.abs(target.current - current.current) >= 0.1 ? requestAnimationFrame(tick) : null;
    };

    const onScroll = () => {
      readTarget();
      if (!raf.current) raf.current = requestAnimationFrame(tick);
    };

    const onMove = (e) => { if (e.pointerType === "mouse") pointer.current = { x: e.clientX, y: e.clientY }; };
    const onLeaveWindow = () => { pointer.current = null; };

    readTarget();
    current.current = target.current;
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeaveWindow);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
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

  const isTouch = () => window.matchMedia("(hover: none)").matches;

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
            <span className="text-[#3b82f6]">Reachmest</span>
          </h2>
          <p className="mt-2 max-w-[1400px] text-sm leading-6 text-slate-300 sm:text-base">
            Reachmest brings strategy, technology and marketing execution together to support businesses through various stages of growth. Our differentiator is building practical and actionable solutions to your challenges, goals and objectives in mind.
          </p>
        </header>

        {/* horizontal track – takes the rest of the screen */}
        <div className="mt-4 min-h-0 flex-1 sm:mt-5">
          <ul
            ref={trackRef}
            className="m-0 flex h-full w-max list-none items-stretch gap-[clamp(16px,2vw,40px)] p-0 px-[4vw] will-change-transform"
          >
            {reasons.map((item, i) => {
              const open = active === i;
              return (
                <li
                  key={item.title}
                  data-card={i}
                  className="h-full w-[82vw] shrink-0 sm:w-[52vw] lg:w-[34vw] lg:max-w-[620px]"
                >
                  <article
                    tabIndex={0}
                    aria-expanded={open}
                    onPointerEnter={(e) => { if (e.pointerType === "mouse") setActive(i); }}
                    onPointerLeave={(e) => { if (e.pointerType === "mouse") setActive((cur) => (cur === i ? null : cur)); }}
                    onFocus={(e) => { setActive(i); revealCard(e.currentTarget.parentElement); }}
                    onBlur={() => setActive((cur) => (cur === i ? null : cur))}
                    onClick={() => { if (isTouch()) setActive((cur) => (cur === i ? null : i)); }}
                    className={`flex h-full cursor-default flex-col overflow-hidden rounded-[28px] border px-6 pb-5 pt-5 outline-none transition-[background-color,border-color] duration-500 ${EASE} motion-reduce:transition-none sm:px-7 ${open ? "border-white/10 bg-[#1c1c1f]" : "border-white/[.05] bg-[#161618]"} focus-visible:border-purple-300/60`}
                  >
                    {/* title + arrow button */}
                    <div className="flex min-h-[3rem] shrink-0 items-start justify-between gap-4 sm:min-h-[3.4rem]">
                      <h3 className="text-lg font-semibold leading-snug tracking-tight text-white sm:text-xl">{item.title}</h3>
                      <span
                        aria-hidden="true"
                        className={`grid size-11 shrink-0 place-items-center rounded-full border transition-all duration-500 ${EASE} motion-reduce:transition-none ${open ? "border-transparent bg-gradient-to-br from-purple-500 to-fuchsia-500 shadow-[0_8px_26px_rgba(168,85,247,.45)]" : "border-white/25 bg-transparent"}`}
                      >
                        <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M7 17 17 7M9 7h8v8" />
                        </svg>
                      </span>
                    </div>

                    {/* divider */}
                    <div className="mt-4 h-px shrink-0 bg-white/10" />

                    {/* description – always visible, clamped to 3 lines */}
                    <p className="mt-4 line-clamp-3 shrink-0 text-sm leading-6 text-slate-300 sm:text-[.95rem]">
                      {item.description}
                    </p>

                    {/* bottom panel – fills the rest of the card: visual by default, bullet list on hover */}
                    <div className="relative mt-3 min-h-24 flex-1 overflow-hidden rounded-2xl">
                      {/* default visual */}
                      <div
                        aria-hidden="true"
                        className={`absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(168,85,247,.45),transparent_55%),radial-gradient(circle_at_80%_90%,rgba(217,70,239,.30),transparent_55%),#0d0d12] transition-all duration-500 ${EASE} motion-reduce:transition-none ${open ? "scale-105 opacity-0" : "scale-100 opacity-100"}`}
                      >
                        <span className="absolute inset-0 grid place-items-center break-all px-4 text-center text-[11px] leading-4 text-white/35">
                          {item.image}
                        </span>
                        <img
                          src={item.image}
                          alt=""
                          loading="lazy"
                          draggable={false}
                          onError={(e) => { e.currentTarget.style.display = "none"; }}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      </div>

                      {/* hover list */}
                      <ul
                        className={`absolute inset-0 m-0 flex list-none flex-col justify-center gap-1 overflow-y-auto overscroll-contain rounded-2xl bg-[#2a2a2d] px-4 py-2 transition-opacity duration-500 ${EASE} motion-reduce:transition-none ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
                      >
                        {item.points.map((pt, k) => (
                          <li
                            key={pt}
                            style={{ transitionDelay: open ? `${80 + k * 70}ms` : "0ms" }}
                            className={`flex items-center gap-3 text-[.82rem] font-medium leading-5 text-white transition-[transform,opacity] duration-500 ${EASE} motion-reduce:transition-none ${open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
                          >
                            <span className="size-1.5 shrink-0 rounded-full bg-white" />
                            {pt}
                          </li>
                        ))}
                      </ul>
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
