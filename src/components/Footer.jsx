const footerLinks = [
  { label: "Services", href: "/services/digital-marketing" },
  { label: "SEO Services", href: "/#seo-services" },
  { label: "Why Reachmest", href: "/#why-choose-reachmest" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#02040a] text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-7 sm:flex-row sm:items-center sm:justify-between">
        <a href="/" className="text-sm font-bold tracking-tight text-white" aria-label="Reachmest home">
          REACH<span className="text-blue-400">MEST</span>
        </a>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-xs">
          {footerLinks.map((link) => (
            <a key={link.label} href={link.href} className="transition-colors hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>
        <p className="m-0 text-xs">© {new Date().getFullYear()} Reachmest. All rights reserved.</p>
      </div>
    </footer>
  );
}
