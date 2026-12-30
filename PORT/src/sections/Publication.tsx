import { BookOpen, ExternalLink, Globe } from "lucide-react";
import Section from "../components/Section";
import { languages, publication } from "../data/profile";

export default function Publication() {
  return (
    <Section id="publication" title="Publication & Languages" eyebrow="Credentials">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
          <div className="mb-4 flex items-center gap-2.5 text-[#111827]">
            <BookOpen size={18} className="text-[#C2410C]" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold">Research Publication</h3>
          </div>

          <a
            href={publication.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-xl border border-[#E5E7EB] bg-[#FAFAF9] p-5 transition-colors hover:border-[#1D4ED8]"
          >
            <p className="mb-2 text-base font-bold text-[#111827] transition-colors group-hover:text-[#1D4ED8]">
              {publication.journal}
            </p>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#52525B]">
              <Globe size={13} aria-hidden="true" />
              {publication.displayUrl}
              <ExternalLink size={13} aria-hidden="true" />
            </span>
          </a>
        </article>

        <article className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
          <div className="mb-4 flex items-center gap-2.5 text-[#111827]">
            <Globe size={18} className="text-[#1D4ED8]" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold">Languages</h3>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {languages.map((item) => (
              <div
                key={item.lang}
                className="rounded-xl border border-[#E5E7EB] bg-[#FAFAF9] p-4"
              >
                <p className="font-display text-base font-bold text-[#111827]">
                  {item.lang}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#52525B]">
                  {item.level}
                </p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </Section>
  );
}
