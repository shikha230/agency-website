import { useCallback, useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const ICONS = {
  presence: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
    </>
  ),
  leads: <path d="M4 5h16l-6 7.5V19l-4 2v-8.5z" />,
  measurement: <path d="M4 20h16M7 20v-6M12 20V6M17 20v-9" />,
  competition: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" />
    </>
  ),
  growth: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  conversion: <path d="M5 3l14 7-6 2-2 6z" />,
};

const ITEMS = [
  {
    tag: "Presence",
    icon: "presence",
    color: "#38bdf8",
    title: "You Need Your Business to Have a Stronger Online Presence",
    text: "The website or brand is currently not getting the attention of enough potential customers. Search engine optimization, content marketing and social media allow a business to get more visibility.",
  },
  {
    tag: "Leads",
    icon: "leads",
    color: "#a78bfa",
    title: "You Require More Qualified Leads for Your Business",
    text: "You need to have constant inquiries and customers who are interested in your products or services. The targeted campaigns, optimized landing pages and conversion strategies will help you to attract more leads.",
  },
  {
    tag: "Measurement",
    icon: "measurement",
    color: "#fbbf24",
    title: "Your Marketing Activities Lack Clear Measurement",
    text: "You do marketing activities but do not know how effective they are. The analytical, conversion and reporting techniques will help you to see what needs improvement.",
  },
  {
    tag: "Competition",
    icon: "competition",
    color: "#34d399",
    title: "Your Competitors Are Winning Market Share",
    text: "Your competitors are getting more traction, traffic and inquiries from prospective customers. Competitor analysis, keyword optimization and strategic marketing campaigns assist in building up your market presence.",
  },
  {
    tag: "Growth",
    icon: "growth",
    color: "#f472b6",
    title: "You Need to Grow Your Business",
    text: "You wish to enter into new markets, offer new services or attract more customers. Scalable digital marketing strategies can be useful for growing your business.",
  },
  {
    tag: "Conversion",
    icon: "conversion",
    color: "#fb7185",
    title: "Your Website Traffic Is Not Converting",
    text: "Traffic comes to your website but does not convert to customers. Improvement in content, landing pages and other elements can increase conversions on your website.",
  },
];

/* ------------------------------------------------------------------ */
/*  Orbit tuning – tweak these to change the feel of the arc           */
/* ------------------------------------------------------------------ */

const SPEED = 0.13; // card spacings travelled per second
const GAP = 1.1; // spacing = card width * GAP
const ARC_DROP = 22; // px each card sinks per (distance from centre)²
const ARC_TILT = 5; // deg of z-rotation per card of distance from centre
const ARC_YAW = 6; // deg of 3D y-rotation per card of distance from centre
const ARC_DEPTH = 36; // px pushed back per (distance)²
const EASE = 5; // higher = snappier pause / resume

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ------------------------------------------------------------------ */
/*  Tailwind class groups (kept here so the JSX stays readable)        */
/* ------------------------------------------------------------------ */

const EASE_OUT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const STAGE_MASK =
  "[-webkit-mask-image:linear-gradient(90deg,transparent,#000_9%,#000_91%,transparent)] [mask-image:linear-gradient(90deg,transparent,#000_9%,#000_91%,transparent)] " +
  "max-[600px]:[-webkit-mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)] max-[600px]:[mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)]";

const CARD_ACTIVE =
  "data-[active=true]:-translate-y-2 data-[active=true]:scale-[1.04] " +
  "data-[active=true]:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9),0_0_0_1px_color-mix(in_srgb,var(--c)_60%,transparent),0_0_50px_-10px_color-mix(in_srgb,var(--c)_45%,transparent)] " +
  "focus-visible:-translate-y-2 focus-visible:scale-[1.04] " +
  "focus-visible:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9),0_0_0_1px_color-mix(in_srgb,var(--c)_60%,transparent),0_0_50px_-10px_color-mix(in_srgb,var(--c)_45%,transparent)]";

const DESC_OPEN =
  "group-data-[active=true]:grid-rows-[1fr] group-data-[active=true]:opacity-100 group-data-[active=true]:translate-y-0 " +
  "group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100 group-focus-visible:translate-y-0";

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function WhenItMatters() {
  const stageRef = useRef(null);
  const itemRefs = useRef([]);
  const activeRef = useRef(null);
  const [active, setActive] = useState(null);

  const activate = useCallback((i) => {
    activeRef.current = i;
    setActive(i);
  }, []);

  /* ---- orbital animation (direct DOM writes, no re-render per frame) ---- */
  useEffect(() => {
    const stage = stageRef.current;
    const items = itemRefs.current.filter(Boolean);
    const N = items.length;
    if (!stage || !N) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cardW = 300;
    let spacing = 330;
    let L = N * spacing;
    let offset = 0;
    let speedFactor = 1; // 1 = running, 0 = paused (eased)
    let last = performance.now();
    let visible = true;
    let raf = 0;

    const measure = () => {
      cardW = items[0].offsetWidth;
      spacing = cardW * GAP;
      L = N * spacing;
    };

    const draw = () => {
      for (let i = 0; i < N; i++) {
        // wrap each card into [-L/2, L/2) so the loop is seamless
        let p = (((i * spacing - offset) % L) + L) % L;
        if (p > L / 2) p -= L;

        const u = p / spacing; // distance from centre in "cards"
        const x = p - cardW / 2; // cards are anchored at left:50%
        const y = u * u * ARC_DROP;
        const z = -u * u * ARC_DEPTH;
        const rz = clamp(u * ARC_TILT, -20, 20);
        const ry = clamp(u * ARC_YAW, -24, 24);
        const fade = clamp(1 - (Math.abs(u) - 2.3) * 1.4, 0, 1);

        const el = items[i];
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(
          2
        )}px) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
        el.style.opacity = fade.toFixed(3);
        el.style.visibility = fade === 0 ? "hidden" : "visible";
        el.style.zIndex = activeRef.current === i ? 100 : 50 - Math.round(Math.abs(u) * 5);
      }
    };

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (visible) {
        const target = activeRef.current === null ? 1 : 0;
        speedFactor += (target - speedFactor) * (1 - Math.exp(-dt * EASE));
        if (target === 0 && speedFactor < 0.002) speedFactor = 0; // settle fully
        if (!reduce) offset += SPEED * spacing * speedFactor * dt;
        draw();
      }
      raf = requestAnimationFrame(tick);
    };

    measure();
    draw();
    raf = requestAnimationFrame(tick);

    const ro = new ResizeObserver(() => {
      measure();
      draw();
    });
    ro.observe(stage);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        last = performance.now();
      },
      { threshold: 0 }
    );
    io.observe(stage);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  /* ---- touch: tapping outside a card closes it and resumes ---- */
  useEffect(() => {
    const onDown = (e) => {
      if (e.pointerType === "mouse") return;
      if (!e.target.closest?.("[data-wim-card]")) activate(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [activate]);

  return (
    <section
      aria-labelledby="wim-title"
      className="relative overflow-hidden bg-[#050507] pt-[clamp(64px,9vw,120px)] pb-[clamp(48px,6vw,80px)] text-white antialiased [font-family:Inter,'Plus_Jakarta_Sans',system-ui,-apple-system,'Segoe_UI',Roboto,sans-serif]"
    >
      {/* ---------- heading ---------- */}
      <div className="mx-auto max-w-[760px] px-5 text-center">
        <p className="mb-[18px] inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.34em] text-white/60 min-[601px]:text-xs min-[601px]:tracking-[0.5em]">
          <span
            aria-hidden="true"
            className="h-[7px] w-[7px] rounded-full bg-rose-400 shadow-[0_0_12px_#fb7185]"
          />
          When it matters
        </p>

        <h2
          id="wim-title"
          className="m-0 text-[clamp(30px,5vw,56px)] font-bold leading-[1.08] tracking-[-0.02em]"
        >
          When Is Digital Marketing{" "}
          <em className="bg-clip-text not-italic text-transparent [-webkit-background-clip:text] [background-image:linear-gradient(90deg,#38bdf8,#a78bfa_55%,#f472b6)]">
            the Right Investment?
          </em>
        </h2>

        <p className="mx-auto mt-5 max-w-[620px] text-[clamp(15px,1.6vw,17px)] leading-[1.65] text-white/60">
          When a company needs to build its online presence, reach the target audience and grow,
          then this type of marketing becomes the right choice. The following signs show when the
          business should implement digital marketing.
        </p>
      </div>

      {/* ---------- orbit stage ---------- */}
      <div
        ref={stageRef}
        className={`relative mx-auto mt-[clamp(28px,4vw,56px)] h-[580px] max-w-[1600px] py-2.5 max-[600px]:h-[590px] [perspective:1600px] [perspective-origin:50%_40%] ${STAGE_MASK}`}
      >
        {ITEMS.map((item, i) => {
          const isActive = active === i;
          return (
            <div
              key={item.tag}
              ref={(el) => (itemRefs.current[i] = el)}
              style={{ "--c": item.color }}
              className="absolute left-1/2 top-6 h-[430px] w-[clamp(250px,24vw,360px)] [transform-style:preserve-3d] will-change-[transform,opacity] max-[900px]:w-[clamp(250px,36vw,320px)] max-[600px]:h-[440px] max-[600px]:w-[268px]"
            >
              <article
                data-wim-card
                data-active={isActive}
                tabIndex={0}
                aria-expanded={isActive}
                onPointerEnter={(e) => e.pointerType === "mouse" && activate(i)}
                onPointerLeave={(e) => e.pointerType === "mouse" && activate(null)}
                onPointerUp={(e) => e.pointerType !== "mouse" && activate(isActive ? null : i)}
                onFocus={(e) => e.currentTarget.matches(":focus-visible") && activate(i)}
                onBlur={() => activeRef.current === i && activate(null)}
                className={`group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-3xl bg-[#2b3044] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.06)] outline-none transition-[transform,box-shadow] duration-500 ${EASE_OUT} [-webkit-tap-highlight-color:transparent] motion-reduce:transition-none ${CARD_ACTIVE}`}
              >
                {/* visual (stands in for a photo) */}
                <div className="relative min-h-24 flex-auto overflow-hidden [background:radial-gradient(120%_140%_at_15%_0%,color-mix(in_srgb,var(--c)_38%,#20253a)_0%,#20253a_70%)]">
                  <div className="absolute -bottom-[60%] -left-1/5 -right-1/5 h-full blur-[10px] [background:radial-gradient(closest-side,color-mix(in_srgb,var(--c)_30%,transparent),transparent)]" />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-3.5 left-5 z-[1] text-[clamp(76px,8vw,104px)] font-extrabold leading-none tracking-[-0.04em] text-transparent opacity-85 [-webkit-text-stroke:1.5px_color-mix(in_srgb,var(--c)_70%,transparent)]"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-4 z-[1] grid h-[42px] w-[42px] place-items-center rounded-[14px] border border-white/10 bg-white/[0.08] backdrop-blur-[6px] [color:var(--c)]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-[22px] w-[22px]"
                    >
                      {ICONS[item.icon]}
                    </svg>
                  </span>
                </div>

                {/* text */}
                <div className="flex-none bg-[#2b3044] px-[22px] pb-[22px] pt-[18px] max-[600px]:px-[18px] max-[600px]:pb-5 max-[600px]:pt-4">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] [color:var(--c)]">
                    Sign {String(i + 1).padStart(2, "0")} · {item.tag}
                  </p>
                  <h3 className="m-0 text-[clamp(17px,1.5vw,20px)] font-bold leading-tight tracking-[-0.01em] text-white">
                    {item.title}
                  </h3>

                  {/* description: collapsed until hover / focus / tap */}
                  <div
                    className={`grid translate-y-2 grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity,transform] duration-500 ${EASE_OUT} motion-reduce:transition-none ${DESC_OPEN}`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="m-0 pt-3 text-[14.5px] leading-[1.6] text-white/70 max-[600px]:text-sm">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>

      <p className="mt-2 text-center text-xs tracking-[0.08em] text-white/35">
        Hover a card to pause &amp; read · tap on mobile
      </p>
    </section>
  );
}