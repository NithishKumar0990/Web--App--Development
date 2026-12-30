import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Menu, X } from "lucide-react";
import { navItems, profile } from "../data/profile";

type LenisWindow = Window & {
  lenis?: {
    scrollTo: (target: HTMLElement | number, opts?: { offset?: number; immediate?: boolean }) => void;
  } | null;
};

export default function Navbar() {
  const location = useLocation();
  const isBlogPage = location.pathname.startsWith("/blog");
  const isHomePage = location.pathname === "/";

  const visibleItems = isBlogPage
    ? navItems.filter((item) => item.label === "Profile" || item.label === "Blog")
    : navItems;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId?: string,
    isMobile = false
  ) => {
    const lenis = (window as unknown as LenisWindow).lenis;
    if (isMobile) setIsMenuOpen(false);

    if (sectionId) {
      if (isHomePage) {
        e.preventDefault();
        const targetEl = document.getElementById(sectionId);
        if (targetEl) {
          if (lenis) {
            lenis.scrollTo(targetEl, { offset: -80 });
          } else {
            targetEl.scrollIntoView({ behavior: "smooth" });
          }
        }
      }
    } else if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 z-50 w-full border-b transition-colors duration-200 ${
          isScrolled
            ? "border-[#E5E7EB] bg-[#FAFAF9]/95 backdrop-blur-sm"
            : "border-[#E5E7EB]/70 bg-[#FAFAF9]/90 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            onClick={(e) => handleNavClick(e, "top")}
            className="whitespace-nowrap font-display text-base font-bold tracking-tight text-[#111827] transition-colors hover:text-[#C2410C]"
          >
            {profile.name}
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
            {visibleItems.map((item) => {
              const isActive =
                (item.href === "/blog" && isBlogPage) ||
                (item.href === "/contact" && location.pathname === "/contact");

              return item.sectionId ? (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.sectionId)}
                  className="text-sm font-medium text-[#52525B] transition-colors hover:text-[#111827]"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={(e) => handleNavClick(e)}
                  className={`text-sm font-medium transition-colors ${
                    isActive ? "text-[#C2410C]" : "text-[#52525B] hover:text-[#111827]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs font-semibold text-[#111827] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <FileText size={14} aria-hidden="true" />
              Resume
            </a>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827]"
            >
              <FileText size={13} aria-hidden="true" />
              Resume
            </a>
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#111827] transition-colors hover:bg-[#F4F4F5]"
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-[#111827]/30 md:hidden"
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="fixed left-0 top-16 z-50 w-full border-b border-[#E5E7EB] bg-white px-4 py-4 shadow-sm md:hidden"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {visibleItems.map((item) =>
                  item.sectionId ? (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.sectionId, true)}
                      className="rounded-lg px-3 py-2.5 text-base font-medium text-[#111827] transition-colors hover:bg-[#FAFAF9] hover:text-[#C2410C]"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      key={item.label}
                      to={item.href}
                      onClick={(e) => handleNavClick(e, undefined, true)}
                      className="rounded-lg px-3 py-2.5 text-base font-medium text-[#111827] transition-colors hover:bg-[#FAFAF9] hover:text-[#C2410C]"
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
