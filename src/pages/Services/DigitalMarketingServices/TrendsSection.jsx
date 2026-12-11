import { useEffect, useState } from "react";

const trendItems = [
  {
    title: "AI-Based Digital Marketing",
    description:
      "Apply artificial intelligence to analyze consumer behaviour, personalize marketing campaigns, uncover useful insights, and improve marketing efficiency.",
    icon: "ai",
  },
  {
    title: "Generative & Answer Engine Optimization (GEO & AEO)",
    description:
      "Grow your brand presence on AI-driven search engines by creating quality, relevant, and structured content that answers consumer queries.",
    icon: "search",
  },
  {
    title: "Data-Driven Performance Marketing",
    description:
      "Apply smart marketing tactics based on analytics and continuous performance optimization of your marketing campaigns.",
    icon: "chart",
  },
  {
    title: "Personalized Customer Experiences",
    description:
      "Personalize messages and customer journeys using audience preferences, behavioural insights, and relevant content.",
    icon: "user",
  },
  {
    title: "Short Form Video & Social Media Marketing",
    description:
      "Generate interest through short-form video and platform-specific strategies that help your audience engage with your brand.",
    icon: "video",
  },
  {
    title: "Marketing Automation & Intelligent Workflows",
    description:
      "Improve efficiency by automating marketing tasks such as lead nurturing, email marketing, segmentation, and follow-up.",
    icon: "automation",
  },
  {
    title: "Omnichannel Marketing Strategies",
    description:
      "Create seamless customer experiences across search engines, social media, websites, email, and other advertising channels.",
    icon: "layers",
  },
  {
    title: "Privacy-First & First Party Audience Data Marketing",
    description:
      "Build stronger customer relationships through responsible data practices and the effective use of first-party audience data.",
    icon: "shield",
  },
];

function TrendIcon({ type }) {
  const paths = {
    ai: <><path d="M12 3v2M12 19v2M3 12h2m14 0h2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42m0-12.72-1.42 1.42m-9.88 9.88-1.42 1.42" /><circle cx="12" cy="12" r="5" /><path d="M10 12h4m-2-2v4" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5M8.5 10.8h4.6m-2.3-2.3v4.6" /></>,
    chart: <><path d="M4 19V5m0 14h17" /><path d="m7 15 4-4 3 2 6-7" /><path d="M16 6h4v4" /></>,
    user: <><circle cx="12" cy="8" r="3.2" /><path d="M5 20c.7-3.4 3.1-5.2 7-5.2s6.3 1.8 7 5.2" /><path d="M18 4v3m-1.5-1.5h3" /></>,
    video: <><rect x="3" y="5" width="13" height="14" rx="2" /><path d="m16 10 5-3v10l-5-3z" /><path d="m9 9 4 3-4 3z" /></>,
    automation: <><path d="M12 3v4m0 10v4M3 12h4m10 0h4" /><circle cx="12" cy="12" r="4" /><path d="m5 5 2 2m10 10 2 2m0-14-2 2M7 17l-2 2" /></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
    shield: <><path d="M12 3 20 6v5c0 5-3.4 8.3-8 10-4.6-1.7-8-5-8-10V6l8-3Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></>,
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-7 w-7 shrink-0"
    >
      {paths[type] || paths.ai}
    </svg>
  );
}

function TrendArtwork() {
  return (
    <div
      aria-hidden="true"
      className="relative grid min-h-[300px] h-full w-full place-items-center overflow-hidden rounded-[22px] border border-sky-300/25 bg-[radial-gradient(ellipse_at_52%_35%,rgba(34,103,139,0.42),transparent_56%),linear-gradient(145deg,#102b3b_0%,#102331_48%,#10151e_100%)] md:min-h-[550px]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_12%,rgba(86,160,193,0.16),transparent_35%),radial-gradient(circle_at_85%_82%,rgba(117,112,255,0.12),transparent_38%)]" />
      <svg
        viewBox="0 0 600 520"
        fill="none"
        className="absolute h-full w-[116%] max-w-none opacity-60"
      >
        <path
          d="M300 260 92 105M300 260 508 105M300 260 90 415M300 260 510 415M300 260V38M300 260v222"
          stroke="#5a8ca5"
          strokeWidth="2"
          strokeDasharray="7 8"
        />
        <circle cx="300" cy="260" r="118" stroke="#5a8ca5" strokeWidth="2" />
        <circle cx="300" cy="260" r="94" stroke="#5a8ca5" strokeWidth="2" />
        <rect x="35" y="55" width="116" height="100" rx="14" fill="#113041" fillOpacity=".45" stroke="#5a8ca5" strokeWidth="2" />
        <rect x="449" y="55" width="116" height="100" rx="14" fill="#113041" fillOpacity=".45" stroke="#5a8ca5" strokeWidth="2" />
        <rect x="35" y="365" width="116" height="100" rx="14" fill="#113041" fillOpacity=".45" stroke="#5a8ca5" strokeWidth="2" />
        <rect x="449" y="365" width="116" height="100" rx="14" fill="#113041" fillOpacity=".45" stroke="#5a8ca5" strokeWidth="2" />
        <path d="M76 104h34m-17-17v34M487 103h40m-20-20v40M77 414h38m-19-19v38M486 414h42M270 260h60M300 230v60" stroke="#5a8ca5" strokeWidth="2" />
        <circle cx="300" cy="260" r="13" fill="#9bbbd0" />
      </svg>
      <div className="absolute h-[55%] aspect-square rounded-full border border-sky-200/25" />
      <div className="absolute h-[70%] aspect-square rounded-full border border-dashed border-sky-200/20" />
      <div className="relative flex h-32 w-32 rotate-[-8deg] items-center justify-center gap-2 rounded-[28px] border border-sky-200/50 bg-[#0f2b3b]/90 shadow-[0_20px_70px_rgba(0,0,0,0.22)]">
        <span className="h-3 w-3 rounded-full bg-sky-200 shadow-[0_0_20px_rgba(155,187,208,0.7)]" />
        <span className="h-0.5 w-10 bg-sky-200/80" />
        <span className="h-2 w-2 rounded-full bg-sky-200/60" />
      </div>
      <div className="absolute bottom-6 right-7 flex flex-col gap-1 text-right text-[9px] tracking-[0.2em] text-sky-100/70">
        <span>CONNECTED</span>
        <span>DIGITAL ECOSYSTEM</span>
      </div>
    </div>
  );
}

export default function TrendsSection() {
  const [activeIndex, setActiveIndex] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const touchQuery = window.matchMedia("(hover: none), (pointer: coarse)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateTouch = () => setIsTouch(touchQuery.matches);
    const updateMotion = () => setReducedMotion(motionQuery.matches);

    updateTouch();
    updateMotion();

    touchQuery.addEventListener?.("change", updateTouch);
    motionQuery.addEventListener?.("change", updateMotion);

    return () => {
      touchQuery.removeEventListener?.("change", updateTouch);
      motionQuery.removeEventListener?.("change", updateMotion);
    };
  }, []);

  useEffect(() => {
    if (isPaused || reducedMotion || isTouch) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % trendItems.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [isPaused, reducedMotion, isTouch]);

  const handleMouseEnter = (index) => {
    if (isTouch || reducedMotion) return;
    setIsPaused(true);
    setActiveIndex(index);
  };

  const handleMouseLeave = () => {
    if (isTouch || reducedMotion) return;
    setActiveIndex((current) => (current + 1) % trendItems.length);
    setIsPaused(false);
  };

  const handleCardClick = (index) => {
    if (!isTouch) return;
    setActiveIndex((current) => (current === index ? -1 : index));
  };

  return (
    <section
      aria-labelledby="trends-title"
      className="w-full overflow-hidden bg-[#0d1017] px-5 py-20 text-[#f1f1f5] sm:px-6 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px]">
        <header className="mx-auto mb-10 max-w-[850px] text-center lg:mb-16">
          <p className="mb-4 text-[11px] font-bold tracking-[0.34em] text-[#9290ff]">
            T R E N D S
          </p>
          <h2
            id="trends-title"
            className="text-[clamp(30px,4.2vw,52px)] font-semibold leading-[1.12] tracking-[-0.045em]"
          >
            Top Digital Marketing Trends We Follow
          </h2>
          <p className="mx-auto mt-5 max-w-[760px] text-sm leading-7 text-[#aeb1c0] sm:text-base sm:leading-8">
            Digital marketing trends never stand still. To stay ahead of your
            competitors, you need not only to apply traditional marketing
            approaches but also to embrace new digital trends and technologies.
            Our expert team keeps pace with modern changes and applies new
            tools and methods to help brands adapt, reach their audience, and
            build meaningful digital experiences.
          </p>
        </header>

        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-[minmax(240px,0.85fr)_minmax(0,1.15fr)] lg:grid-cols-2 lg:gap-5">
          <div className="min-w-0">
            <TrendArtwork />
          </div>

          <div
            className="grid min-w-0 grid-cols-1 content-start items-start gap-3 sm:grid-cols-2 sm:gap-4"
            onMouseLeave={handleMouseLeave}
          >
            {trendItems.map((item, index) => {
              const isActive = activeIndex === index;

              return (
                <article
                  key={item.title}
                  onMouseEnter={() => handleMouseEnter(index)}
                  className={`group relative flex min-w-0 flex-col overflow-hidden rounded-[14px] border bg-[#15171f] transition-[background-color,border-color,box-shadow] duration-300 ease-in-out motion-reduce:transition-none ${
                    isActive
                      ? "border-[#9290ff] bg-[#1b1d29] shadow-[0_0_0_1px_rgba(146,144,255,0.08)]"
                      : "border-white/10 hover:border-white/20"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => handleCardClick(index)}
                    className="grid min-h-[112px] w-full grid-cols-[30px_minmax(0,1fr)] items-center gap-3 px-4 py-5 text-left sm:min-h-[145px] sm:gap-3.5 sm:px-5"
                  >
                    <span className="flex h-7 w-7 items-center justify-center text-[#9290ff]">
                      <TrendIcon type={item.icon} />
                    </span>
                    <span className="text-sm font-medium leading-[1.65] text-[#e8e8ef] sm:text-[15px]">
                      {item.title}
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
                      isActive
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p
                        className={`text-[13px] leading-[1.8] text-[#aeb1c0] transition-[transform,padding] duration-300 ease-in-out motion-reduce:transition-none sm:text-sm ${
                          isActive
                            ? "translate-y-0 px-4 pb-5 pt-0 sm:px-5 sm:pb-6"
                            : "-translate-y-1 px-4 pb-0 pt-0 sm:px-5"
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-[#9290ff] transition-[width] duration-300 ease-in-out motion-reduce:transition-none ${
                      isActive ? "w-1/2" : "w-0"
                    }`}
                  />
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
