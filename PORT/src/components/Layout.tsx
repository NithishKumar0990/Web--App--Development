import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, FileText, ArrowUp } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "../data/portfolio";
import { cn } from "../utils/cn";

function scrollToTarget(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const handleSectionLink = (e: React.MouseEvent<HTMLAnchorElement>, sectionId?: string) => {
    if (!sectionId) return;
    e.preventDefault();
    setIsMenuOpen(false);

    if (location.pathname === "/") {
      scrollToTarget(sectionId);
      window.history.replaceState(null, "", `/#${sectionId}`);
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-200",
        isScrolled
          ? "border-b border-rule bg-paper/95 backdrop-blur-sm"
          : "border-b border-transparent bg-paper"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          to="/"
          onClick={(e) => {
            if (location.pathname === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="whitespace-nowrap font-display text-base font-bold tracking-tight text-ink transition-colors hover:text-accent"
        >
          {PROFILE.name}
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex lg:gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive =
              !item.sectionId &&
              (location.pathname === item.href ||
                (item.href === "/blog" && location.pathname.startsWith("/blog")));

            return (
              <Link
                key={item.label}
                to={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={(e) => handleSectionLink(e, item.sectionId)}
                className={cn(
                  "text-sm font-medium transition-colors",
                  isActive ? "text-accent" : "text-ink-muted hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-rule bg-surface px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-ink/30 hover:bg-surface-subtle"
          >
            <FileText size={15} aria-hidden="true" />
            Resume
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-rule bg-surface text-ink transition-colors hover:bg-surface-subtle lg:hidden"
        >
          {isMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {isMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-rule bg-surface px-5 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                !item.sectionId &&
                (location.pathname === item.href ||
                  (item.href === "/blog" && location.pathname.startsWith("/blog")));

              return (
                <Link
                  key={item.label}
                  to={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(e) => handleSectionLink(e, item.sectionId)}
                  className={cn(
                    "rounded-lg px-3 py-3 text-base font-medium transition-colors",
                    isActive
                      ? "bg-accent-soft text-accent"
                      : "text-ink-muted hover:bg-surface-subtle hover:text-ink"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-rule bg-paper px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface-subtle"
            >
              <FileText size={16} aria-hidden="true" />
              View Resume (PDF)
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-rule bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Let’s build something impactful together.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">{PROFILE.footerCopy}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink/90"
              >
                Contact Me
              </Link>
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-rule bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-subtle"
              >
                View Resume
              </a>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
              >
                <ArrowUp size={15} aria-hidden="true" />
                Top
              </button>
            </div>
          </div>

          <div className="flex flex-col items-start gap-2 text-sm text-ink-muted md:items-end">
            <a href={`mailto:${PROFILE.email}`} className="transition-colors hover:text-accent">
              {PROFILE.email}
            </a>
            <a href={PROFILE.phoneHref} className="transition-colors hover:text-accent">
              {PROFILE.phone}
            </a>
            <div className="mt-1 flex items-center gap-4">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink transition-colors hover:text-accent"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink transition-colors hover:text-accent"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-rule pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {PROFILE.name}</p>
          <p>AI · Data Science · Full-Stack Engineering</p>
        </div>
      </div>
    </footer>
  );
}

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-paper text-ink">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <div id="main-content" className="flex flex-1 flex-col">
        {children}
      </div>
      <Footer />
    </div>
  );
}
