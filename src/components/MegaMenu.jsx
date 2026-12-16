import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export function ServicesMegaMenu({
  open,
  categories,
  cta,
  onNavigate,
  menuId = "desktop-services-mega-menu",
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCategory = categories[activeIndex] ?? categories[0];
  const hasSubServices = Boolean(activeCategory?.subServices?.length);

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          id={menuId}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-0 right-0 top-full z-[60] px-4 pt-2 sm:px-6"
        >
          <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-white/10 bg-[#060d1f] p-5 shadow-[0_28px_80px_rgba(2,6,23,0.85)]">
            <div className="grid grid-cols-[20%_30%_50%] items-stretch">
              {/* Left Section (20%): Consultation CTA Card */}
              <div className="pr-5">
                <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-blue-400/25 bg-gradient-to-br from-[#0d2b6b] via-[#133b94] to-[#081b4b] p-5 text-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-400/20 blur-2xl"
                  />
                  <div className="relative">
                    <h3 className="text-base font-semibold leading-snug text-white">
                      {cta.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-blue-100/85">
                      {cta.description}
                    </p>
                  </div>
                  <a
                    href={cta.to}
                    onClick={onNavigate}
                    className="relative mt-5 inline-flex w-full items-center justify-center rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-[#06122e] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50"
                  >
                    {cta.buttonLabel}
                  </a>
                </div>
              </div>

              {/* Middle Section (30%): Scrollable Main Service Categories */}
              <div
                data-lenis-prevent
                className="max-h-[380px] overflow-y-auto border-x border-white/10 px-4 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/15 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar]:w-1.5"
              >
                <ul className="space-y-1">
                  {categories.map((category, index) => {
                    const isActive = index === activeIndex;
                    const categoryHasChildren = Boolean(
                      category.subServices?.length
                    );

                    return (
                      <li key={category.id}>
                        <Link
                          to={category.to}
                          onMouseEnter={() => setActiveIndex(index)}
                          onFocus={() => setActiveIndex(index)}
                          onClick={onNavigate}
                          className={`flex items-center justify-between gap-2 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                            isActive
                              ? "bg-blue-600 text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)]"
                              : "text-slate-200 hover:bg-white/[0.06] hover:text-white"
                          }`}
                        >
                          <span className="truncate">{category.label}</span>
                          {categoryHasChildren && (
                            <ChevronRight
                              aria-hidden="true"
                              className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                                isActive
                                  ? "translate-x-0.5 text-white"
                                  : "text-slate-400"
                              }`}
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Right Section (50%): Dynamic Two-Column Sub-Services */}
              <div className="flex flex-col justify-between pl-6">
                <div>
                  <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                    <Link
                      to={activeCategory.to}
                      onClick={onNavigate}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-cyan-300"
                    >
                      {activeCategory.label}
                      <ArrowRight className="h-3.5 w-3.5 text-blue-400" />
                    </Link>
                  </div>

                  {hasSubServices ? (
                    <ul className="grid grid-cols-2 gap-2.5">
                      {activeCategory.subServices.map((sub) => (
                        <li key={sub.label}>
                          <Link
                            to={sub.to}
                            onClick={onNavigate}
                            className="flex min-h-11 items-center rounded-xl border border-transparent px-3.5 py-2.5 text-sm text-slate-300 transition-colors duration-200 hover:border-blue-400/25 hover:bg-white/[0.05] hover:text-white"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="rounded-xl border border-white/10 bg-[#091227] p-5">
                      <p className="text-sm leading-relaxed text-slate-300">
                        Explore our dedicated{" "}
                        <span className="font-medium text-white">
                          {activeCategory.label}
                        </span>{" "}
                        solutions tailored to your business goals.
                      </p>
                      <Link
                        to={activeCategory.to}
                        onClick={onNavigate}
                        className="mt-4 inline-flex items-center gap-2 rounded-full bg-blue-600/20 px-4 py-2 text-xs font-semibold text-blue-300 ring-1 ring-blue-400/30 transition-colors hover:bg-blue-600/30 hover:text-white"
                      >
                        View {activeCategory.label}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function HireDropdown({
  open,
  items,
  onOpen,
  onClose,
  onToggle,
  onNavigate,
}) {
  return (
    <div
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="desktop-hire-menu"
        onClick={onToggle}
        className="group flex cursor-pointer items-center gap-1 text-sm font-medium text-slate-200 transition-colors hover:text-blue-400"
      >
        Hire
        <ChevronDown
          className={`h-3.5 w-3.5 opacity-70 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="desktop-hire-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-0 top-full z-[60] w-[260px] pt-3"
          >
            <div className="rounded-2xl border border-white/10 bg-[#060d1f] p-2 shadow-2xl shadow-blue-950/40">
              {items.map((item) => (
                <a
                  key={item.label}
                  href={item.to}
                  onClick={onNavigate}
                  className="flex min-h-11 items-center rounded-xl px-3.5 text-sm font-medium text-slate-200 transition-colors hover:bg-blue-600/20 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MobileNavigationAccordion({
  categories,
  hireItems,
  onNavigate,
}) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [openCategoryId, setOpenCategoryId] = useState(null);
  const [hireOpen, setHireOpen] = useState(false);

  return (
    <div className="space-y-1">
      {/* Services Accordion */}
      <div>
        <button
          type="button"
          aria-expanded={servicesOpen}
          onClick={() => setServicesOpen((prev) => !prev)}
          className="flex min-h-11 w-full items-center justify-between rounded-lg px-3 text-left text-sm font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
        >
          Services
          <ChevronDown
            className={`h-4 w-4 opacity-70 transition-transform duration-200 ${
              servicesOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        <AnimatePresence initial={false}>
          {servicesOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="ml-3 mt-1 max-h-[52vh] space-y-1 overflow-y-auto border-l border-blue-400/20 pl-3"
            >
              {categories.map((category) => {
                const hasChildren = Boolean(category.subServices?.length);
                const isExpanded = openCategoryId === category.id;

                return (
                  <div key={category.id}>
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        to={category.to}
                        onClick={onNavigate}
                        className="flex min-h-10 flex-1 items-center rounded-lg px-2.5 text-sm text-slate-200 transition-colors hover:bg-blue-500/10 hover:text-white"
                      >
                        {category.label}
                      </Link>
                      {hasChildren && (
                        <button
                          type="button"
                          aria-label={`Toggle ${category.label} sub-services`}
                          aria-expanded={isExpanded}
                          onClick={() =>
                            setOpenCategoryId((prev) =>
                              prev === category.id ? null : category.id
                            )
                          }
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isExpanded ? "rotate-180 text-blue-400" : ""
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    <AnimatePresence initial={false}>
                      {hasChildren && isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.18 }}
                          className="ml-3 mt-0.5 space-y-0.5 overflow-hidden border-l border-white/10 pl-2.5"
                        >
                          {category.subServices.map((sub) => (
                            <Link
                              key={sub.label}
                              to={sub.to}
                              onClick={onNavigate}
                              className="flex min-h-9 items-center rounded-lg px-2.5 text-xs text-slate-300 transition-colors hover:bg-blue-500/10 hover:text-white"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Hire Accordion */}
      <div>
        <button
          type="button"
          aria-expanded={hireOpen}
          onClick={() => setHireOpen((prev) => !prev)}
          className="flex min-h-11 w-full items-center justify-between rounded-lg px-3 text-left text-sm font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
        >
          Hire
          <ChevronDown
            className={`h-4 w-4 opacity-70 transition-transform duration-200 ${
              hireOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        <AnimatePresence initial={false}>
          {hireOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.18 }}
              className="ml-3 mt-1 space-y-1 overflow-hidden border-l border-blue-400/20 pl-3"
            >
              {hireItems.map((item) => (
                <a
                  key={item.label}
                  href={item.to}
                  onClick={onNavigate}
                  className="flex min-h-10 items-center rounded-lg px-2.5 text-sm text-slate-300 transition-colors hover:bg-blue-500/10 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
