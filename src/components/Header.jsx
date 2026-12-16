import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, PhoneCall, X } from "lucide-react";
import {
  hireMenuItems,
  megaMenuCta,
  servicesMegaMenu,
} from "../data/navigationMenu";
import {
  HireDropdown,
  MobileNavigationAccordion,
  ServicesMegaMenu,
} from "./MegaMenu";

const navItems = [
  { label: "Expertise", href: "/#expertise-capabilities" },
  { label: "Why Reachmest", href: "/#why-choose-reachmest" },
];

function ConsultationLink({ onClick }) {
  return (
    <motion.a
      href="/#contact"
      onClick={onClick}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-br from-[#0d2b6b] via-blue-700 to-[#0f347d] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_8px_25px_rgba(29,78,216,0.45)] ring-1 ring-blue-400/50 transition-shadow hover:shadow-[0_12px_34px_rgba(6,182,212,0.45)]"
    >
      Free Consultation
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15">
        <PhoneCall className="h-3 w-3" />
      </span>
    </motion.a>
  );
}

export default function Header() {
  const headerRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hireOpen, setHireOpen] = useState(false);

  const closeAllMenus = () => {
    setServicesOpen(false);
    setHireOpen(false);
    setMobileMenu(false);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const closeMenuAtDesktop = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenu(false);
        setServicesOpen(false);
        setHireOpen(false);
      }
    };
    window.addEventListener("resize", closeMenuAtDesktop);
    return () => window.removeEventListener("resize", closeMenuAtDesktop);
  }, []);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setServicesOpen(false);
        setHireOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setHireOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => {
        setServicesOpen(false);
        setHireOpen(false);
      }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-[#030712]/90 py-3.5 shadow-2xl shadow-blue-950/30 backdrop-blur-xl"
          : "bg-gradient-to-b from-black/85 via-black/45 to-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
        <a
          href="/"
          className="group flex items-center gap-2.5"
          aria-label="Reachmest home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-tr from-blue-600 to-cyan-400 text-xl font-black tracking-tighter text-white shadow-lg shadow-blue-600/40 transition-all duration-300 group-hover:rotate-6 group-hover:scale-105">
            R
          </span>
          <span className="text-lg font-bold uppercase tracking-tight text-white sm:text-xl">
            REACH<span className="text-blue-400">MEST</span>
          </span>
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 text-sm font-medium text-slate-200 lg:flex"
        >
          <button
            type="button"
            aria-expanded={servicesOpen}
            aria-haspopup="true"
            aria-controls="desktop-services-mega-menu"
            onMouseEnter={() => {
              setHireOpen(false);
              setServicesOpen(true);
            }}
            onClick={() => {
              setHireOpen(false);
              setServicesOpen((prev) => !prev);
            }}
            className={`group flex cursor-pointer items-center gap-1 text-sm font-medium transition-colors ${
              servicesOpen
                ? "text-blue-400"
                : "text-slate-200 hover:text-blue-400"
            }`}
          >
            Services
            <ChevronDown
              className={`h-3.5 w-3.5 opacity-70 transition-transform duration-300 ${
                servicesOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <HireDropdown
            open={hireOpen}
            items={hireMenuItems}
            onOpen={() => {
              setServicesOpen(false);
              setHireOpen(true);
            }}
            onClose={() => setHireOpen(false)}
            onToggle={() => {
              setServicesOpen(false);
              setHireOpen((prev) => !prev);
            }}
            onNavigate={closeAllMenus}
          />

          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onMouseEnter={() => {
                setServicesOpen(false);
                setHireOpen(false);
              }}
              className="group flex items-center gap-1 transition-colors hover:text-blue-400"
            >
              {item.label}
              <ChevronDown className="h-3.5 w-3.5 opacity-70 transition-transform duration-300 group-hover:rotate-180" />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3.5 lg:flex">
          <a
            href="/#hire-experts"
            className="rounded-full border border-blue-500/40 bg-blue-950/30 px-4 py-2 text-xs font-semibold tracking-wide text-slate-200 transition-all hover:border-blue-400 hover:bg-blue-900/50"
          >
            Hire Dedicated Team
          </a>
          <ConsultationLink />
        </div>

        <button
          type="button"
          aria-label={
            mobileMenu ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={mobileMenu}
          onClick={() => {
            if (mobileMenu) {
              closeAllMenus();
            } else {
              setMobileMenu(true);
            }
          }}
          className="p-2 text-slate-200 hover:text-white lg:hidden"
        >
          {mobileMenu ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Full-Width Desktop Mega Menu */}
      <div className="hidden lg:block">
        <ServicesMegaMenu
          open={servicesOpen}
          categories={servicesMegaMenu}
          cta={megaMenuCta}
          onNavigate={closeAllMenus}
        />
      </div>

      {/* Mobile & Tablet Accordion Menu */}
      <AnimatePresence initial={false}>
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-2 border-b border-blue-900/50 bg-[#060d1f]/95 px-6 py-5 backdrop-blur-xl lg:hidden"
          >
            <MobileNavigationAccordion
              categories={servicesMegaMenu}
              hireItems={hireMenuItems}
              onNavigate={closeAllMenus}
            />
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeAllMenus}
                className="flex min-h-11 items-center rounded-lg px-3 text-sm text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <div className="px-3 pt-2">
              <ConsultationLink onClick={closeAllMenus} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
