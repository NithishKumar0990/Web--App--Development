import { BookOpen, ExternalLink, Globe } from "lucide-react";
import { LANGUAGES, PUBLICATION } from "../data/portfolio";
import { Section } from "./Section";

export function Publication() {
  return (
    <Section id="publication" title="Publication & Languages">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <h3 className="mb-4 flex items-center gap-2 font-sans text-sm font-semibold text-ink">
            <BookOpen size={16} aria-hidden="true" className="text-accent" />
            Publication
          </h3>
          <a
            href={PUBLICATION.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-xl border border-rule bg-surface p-6 transition-colors hover:border-accent/50"
          >
            <p className="text-base font-bold text-ink transition-colors group-hover:text-accent">
              {PUBLICATION.title}
            </p>
            <span className="mt-2 inline-flex items-center gap-1.5 text-sm text-ink-muted">
              <Globe size={14} aria-hidden="true" />
              {PUBLICATION.label}
              <ExternalLink size={13} aria-hidden="true" className="text-accent" />
            </span>
          </a>
        </div>

        <div>
          <h3 className="mb-4 flex items-center gap-2 font-sans text-sm font-semibold text-ink">
            <Globe size={16} aria-hidden="true" className="text-accent" />
            Languages
          </h3>
          <div className="flex flex-wrap gap-3">
            {LANGUAGES.map((entry) => (
              <div
                key={entry.lang}
                className="rounded-xl border border-rule bg-surface px-5 py-4"
              >
                <p className="text-base font-bold leading-none text-ink">{entry.lang}</p>
                <p className="mt-1.5 text-xs font-medium text-ink-muted">{entry.level}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
