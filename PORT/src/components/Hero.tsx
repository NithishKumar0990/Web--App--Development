import { Link } from "react-router-dom";
import { Mail, MapPin, FileText } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./Icons";

export function Hero() {
  return (
    <section
      id="profile"
      aria-labelledby="hero-heading"
      className="pb-16 pt-10 md:pb-24 md:pt-16"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Text column FIRST on mobile so headline + CTAs sit above the fold */}
        <div className="lg:col-span-7">
          <p className="text-sm font-semibold text-accent">{PROFILE.eyebrow}</p>

          <h1
            id="hero-heading"
            className="mt-3 text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]"
          >
            {PROFILE.headline}
            <span className="mt-1 block text-2xl font-semibold tracking-tight text-ink-muted sm:text-3xl">
              {PROFILE.subheadline}
            </span>
          </h1>

          <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-ink-muted sm:text-lg">
            {PROFILE.intro}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {PROFILE.pillars.map((pillar) => (
              <div key={pillar.title} className="border-l-2 border-accent pl-4">
                <h2 className="font-sans text-sm font-semibold text-ink">{pillar.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink/90"
            >
              <Mail size={16} aria-hidden="true" />
              Contact Me
            </Link>
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-rule bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/30 hover:bg-surface-subtle"
            >
              <FileText size={16} aria-hidden="true" />
              Resume PDF
            </a>

            <div className="flex items-center gap-1 pl-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in new tab)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink"
              >
                <GitHubIcon size={19} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in new tab)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink"
              >
                <LinkedInIcon size={19} />
              </a>
            </div>
          </div>

          <p className="mt-6 inline-flex items-center gap-1.5 text-sm text-ink-muted">
            <MapPin size={15} aria-hidden="true" />
            {PROFILE.location}
          </p>
        </div>

        {/* Portrait column — clean un-rotated crop, explicit dimensions for zero CLS */}
        <div className="flex justify-start lg:col-span-5 lg:justify-end">
          <div className="w-full max-w-[260px] overflow-hidden rounded-2xl border border-rule bg-surface sm:max-w-[320px] lg:max-w-[380px]">
            <img
              src={PROFILE.heroImage}
              alt={`Portrait of ${PROFILE.name}`}
              width={800}
              height={840}
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className="aspect-square w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
