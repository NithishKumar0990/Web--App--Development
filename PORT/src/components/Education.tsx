import { EDUCATION } from "../data/portfolio";
import { Section } from "./Section";

export function Education() {
  return (
    <Section id="education" title="Education">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <article className="flex flex-col justify-between rounded-xl border border-rule bg-surface p-6 sm:p-8">
          <div>
            <p className="text-xs font-semibold text-accent">{EDUCATION.degree.period}</p>
            <h3 className="mt-2 text-xl font-bold text-ink">{EDUCATION.degree.program}</h3>
            <p className="mt-1 text-base font-medium text-ink-muted">
              {EDUCATION.degree.institution}
            </p>
            <p className="text-sm text-ink-muted">{EDUCATION.degree.location}</p>
          </div>
          <div className="mt-6">
            <span className="inline-flex rounded-md bg-ink px-3 py-1 font-mono text-sm font-medium text-white">
              CGPA: {EDUCATION.degree.cgpa}
            </span>
          </div>
        </article>

        <div className="flex flex-col justify-center divide-y divide-rule rounded-xl border border-rule bg-surface px-6 sm:px-8">
          {EDUCATION.schools.map((school) => (
            <div key={school.institution} className="py-6">
              <p className="font-mono text-xs font-medium text-accent">{school.level}</p>
              <h3 className="mt-1 text-base font-bold text-ink">{school.institution}</h3>
              <p className="mt-1 text-sm text-ink-muted">
                {school.location} · {school.period}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
