import { ArrowRight } from "lucide-react";

const baseClasses =
  "group relative inline-flex max-w-full min-h-11 items-center gap-3 overflow-hidden rounded-full py-1.5 pl-5 pr-1.5 text-left no-underline transition-colors duration-[350ms] delay-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta-blue motion-reduce:transition-none";

const variantClasses = {
  light: "bg-white text-[#111] hover:text-white focus-visible:text-white",
  dark: "bg-white text-[#111] ring-1 ring-white/40 hover:text-white focus-visible:text-white",
};

export default function CtaArrow({
  href,
  onClick,
  type = "button",
  variant = "light",
  children,
  target,
  rel,
  className = "",
  ...props
}) {
  const dark = variant === "dark";
  const classes = `${baseClasses} ${variantClasses[dark ? "dark" : "light"]} ${className}`;

  const content = (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 ${dark ? "bg-cta-blue" : "bg-cta-blue"} [clip-path:inset(0_0_0_100%)] transition-[clip-path] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:[clip-path:inset(0_0_0_0)] group-focus-visible:[clip-path:inset(0_0_0_0)] motion-reduce:transition-none`}
      />
      <span className="relative z-10 min-w-0 break-words">{children}</span>
      <span
        className={`relative z-10 grid size-[30px] shrink-0 place-items-center rounded-full ${dark ? "bg-cta-blue text-white" : "bg-cta-blue text-white"}`}
      >
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-45 group-hover:scale-90 group-focus-visible:-rotate-45 group-focus-visible:scale-90 motion-reduce:transition-none motion-reduce:transform-none"
        />
      </span>
    </>
  );

  if (href !== undefined && href !== null) {
    return (
      <a href={href} onClick={onClick} target={target} rel={rel} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {content}
    </button>
  );
}
