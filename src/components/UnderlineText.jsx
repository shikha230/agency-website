import WaveUnderline from "./WaveUnderline";

export default function UnderlineText({ children, className = "" }) {
  return (
    <span className={`wave-underline-text relative ${className}`}>
      {children}
      <WaveUnderline
        className="pointer-events-none absolute left-0 top-[calc(100%+0.02em)] h-[0.5em] w-full overflow-visible"
      />
    </span>
  );
}
