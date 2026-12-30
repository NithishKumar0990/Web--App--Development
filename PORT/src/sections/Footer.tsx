import React from "react";
import { ArrowUp, FileText, Mail } from "lucide-react";
import { profile } from "../data/profile";

type LenisWindow = Window & {
  lenis?: { scrollTo: (target: number) => void } | null;
};

export default function Footer() {
  const handleBackToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const lenis = (window as unknown as LenisWindow).lenis;
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="mt-16 border-t border-[#E5E7EB] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[#E5E7EB] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-md border border-[#E5E7EB] bg-[#FAFAF9] px-3 py-1 font-mono text-xs font-medium text-[#C2410C]">
              <span className="h-2 w-2 rounded-full bg-[#C2410C]" aria-hidden="true" />
              Available for opportunities
            </span>

            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
              {profile.footerHeadline}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#52525B] sm:text-base">
              {profile.footerCopy}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#C2410C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412]"
            >
              <Mail size={15} aria-hidden="true" />
              Email Me
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-[#FAFAF9] px-4 py-2.5 text-sm font-semibold text-[#111827] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <FileText size={15} aria-hidden="true" />
              View Resume
            </a>
            <a
              href="#top"
              onClick={handleBackToTop}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-semibold text-[#52525B] transition-colors hover:border-[#111827] hover:text-[#111827]"
            >
              <ArrowUp size={15} aria-hidden="true" />
              Top
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-sm text-[#52525B] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <a href={`tel:${profile.phone.replace(/\s+/g, "")}`} className="hover:text-[#111827]">
              {profile.phone}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1D4ED8]"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1D4ED8]"
            >
              LinkedIn
            </a>
            <span className="font-mono text-xs text-[#52525B]">{profile.footerTagline}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
