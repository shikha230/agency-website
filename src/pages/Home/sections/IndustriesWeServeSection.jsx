import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const featuredIndustry = {
  name: "Healthcare",
  image:
    "https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg?auto=compress&cs=tinysrgb&w=1000",
};

const industryColumns = [
  [
    {
      name: "Finance",
      image:
        "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      name: "Real Estate",
      image:
        "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ],
  [
    {
      name: "Retail",
      image:
        "https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      name: "Education",
      image:
        "https://images.pexels.com/photos/4145153/pexels-photo-4145153.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ],
  [
    {
      name: "Sports",
      image:
        "https://images.pexels.com/photos/2803158/pexels-photo-2803158.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      name: "Travel",
      image:
        "https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ],
];

function IndustryCard({ item, isActive, onEnter, onLeave, className = "" }) {
  return (
    <article
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 transition-all duration-[350ms] ease-out ${
        isActive
          ? "z-20 scale-[1.05] ring-2 ring-blue-500/75 shadow-[0_22px_48px_rgba(37,99,235,0.28)]"
          : "z-0 scale-100 ring-1 ring-slate-900/10"
      } ${className}`}
    >
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-[350ms] ease-out group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-[350ms] ${
          isActive
            ? "bg-gradient-to-t from-black/85 via-black/25 to-blue-950/15"
            : "bg-gradient-to-t from-black/80 via-black/20 to-transparent"
        }`}
      />
      <h3 className="pointer-events-none absolute bottom-4 left-5 z-10 text-lg font-semibold tracking-tight text-white sm:text-xl">
        {item.name}
      </h3>
    </article>
  );
}

export default function IndustriesWeServeSection() {
  const trackRef = useRef(null);
  const [hoveredName, setHoveredName] = useState(null);

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * 300,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="industries"
      className="relative overflow-x-clip border-t border-white/[.08] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header with Left Title & Right Navigation Arrows */}
        <header className="mb-8 flex items-center justify-between gap-4 sm:mb-10">
          <h2 className="text-3xl font-medium leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Industries We Serve
          </h2>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll industries left"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-[#0b0e17] text-slate-300 transition-colors hover:border-blue-400/50 hover:bg-[#0b1220] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll industries right"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-[#0b0e17] text-slate-300 transition-colors hover:border-blue-400/50 hover:bg-[#0b1220] hover:text-white"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>
        </header>

        {/* Horizontal Bento Track (Padding allows hover scale without clipping) */}
        <div
          ref={trackRef}
          className="-mx-2 flex gap-4 overflow-x-auto px-2 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5"
        >
          {/* Featured Large Box (Healthcare) */}
          <IndustryCard
            item={featuredIndustry}
            isActive={hoveredName === featuredIndustry.name}
            onEnter={() => setHoveredName(featuredIndustry.name)}
            onLeave={() => setHoveredName(null)}
            className="h-[340px] w-[300px] shrink-0 sm:h-[420px] sm:w-[400px] lg:w-[430px]"
          />

          {/* 2-Row Columns for Remaining Industries */}
          {industryColumns.map((column, colIdx) => (
            <div
              key={colIdx}
              className="flex w-[240px] shrink-0 flex-col gap-4 sm:w-[270px] sm:gap-5 lg:w-[290px]"
            >
              {column.map((item) => (
                <IndustryCard
                  key={item.name}
                  item={item}
                  isActive={hoveredName === item.name}
                  onEnter={() => setHoveredName(item.name)}
                  onLeave={() => setHoveredName(null)}
                  className="h-[162px] w-full sm:h-[200px]"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
