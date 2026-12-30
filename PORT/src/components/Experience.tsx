import { EXPERIENCES } from "../data/portfolio";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section
      id="experience"
      title="Internships & Training"
      subtitle="All experience details are visible across desktop, keyboard, and touch devices."
    >
      <div className="relative space-y-10 border-l border-rule pl-6 sm:pl-8">
        {EXPERIENCES.map((exp) => (
          <article key={exp.id} className="relative">
            {/* Timeline dot */}
            <span
              aria-hidden="true"
              className="absolute -left-[30px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-paper bg-accent sm:-left-[38px]"
            />

            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h3 className="text-lg font-bold text-ink">{exp.role}</h3>
                <p className="text-sm font-semibold text-accent">{exp.organization}</p>
              </div>
              <p className="text-xs font-medium text-ink-muted sm:text-sm">
                {exp.period} | {exp.location}
              </p>
            </div>

            <p className="mt-3 max-w-[70ch] text-sm leading-relaxed text-ink-muted">
              {exp.summary}
            </p>

            <ul className="mt-3 max-w-[70ch] space-y-2 text-sm leading-relaxed text-ink-muted">
              {exp.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-rule"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
