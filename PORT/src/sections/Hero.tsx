import { motion } from "framer-motion";
import { FileText, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { GitHubIcon, LinkedInIcon } from "../components/Icons";
import { profile } from "../data/profile";

export default function Hero() {
  return (
    <section className="border-b border-[#E5E7EB] pb-16 pt-28 md:pb-20 md:pt-32">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
          className="order-2 lg:order-1 lg:col-span-7"
        >
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-[#C2410C]">
            {profile.eyebrow}
          </p>

          <h1 className="mb-5 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#111827] sm:text-5xl">
            {profile.headline}
            <span className="mt-2 block text-xl font-semibold text-[#52525B] sm:text-2xl">
              {profile.subheadline}
            </span>
          </h1>

          <p className="mb-8 max-w-2xl text-base leading-relaxed text-[#52525B] sm:text-lg">
            {profile.summary}
          </p>

          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {profile.domains.map((domain) => (
              <div
                key={domain.title}
                className="rounded-xl border border-[#E5E7EB] bg-white p-5"
              >
                <div className="mb-2 flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      domain.accent === "terracotta" ? "bg-[#C2410C]" : "bg-[#1D4ED8]"
                    }`}
                  />
                  <h2 className="font-display text-sm font-bold text-[#111827]">
                    {domain.title}
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-[#52525B]">
                  {domain.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#C2410C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412]"
            >
              <FileText size={16} aria-hidden="true" />
              View Resume
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-5 py-3 text-sm font-semibold text-[#111827] transition-colors hover:border-[#111827]"
            >
              <Mail size={16} aria-hidden="true" />
              Contact Me
            </Link>

            <div className="flex items-center gap-1 sm:ml-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#52525B] transition-colors hover:border-[#111827] hover:text-[#111827]"
              >
                <GitHubIcon size={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#52525B] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                <LinkedInIcon size={18} />
              </a>
            </div>
          </div>

          <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-[#52525B]">
            <MapPin size={14} className="text-[#C2410C]" aria-hidden="true" />
            {profile.location}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
        >
          <div className="w-full max-w-[260px] overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-sm sm:max-w-[320px] lg:max-w-[380px]">
            <img
              src={profile.portraitUrl}
              alt={profile.name}
              fetchPriority="high"
              loading="eager"
              className="aspect-square w-full rounded-xl object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
