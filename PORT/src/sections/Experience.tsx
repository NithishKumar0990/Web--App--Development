import { ChevronRight } from "lucide-react";
import Section from "../components/Section";
import { experiences } from "../data/experience";

export default function Experience() {
  return (
    <Section id="experience" title="Internships & Training" eyebrow="Experience">
      <div className="relative space-y-6 border-l border-[#E5E7EB] pl-6 sm:pl-8">
        {experiences.map((exp) => (
          <article
            key={exp.id}
            className="relative rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8"
          >
            <span
              className="absolute -left-[31px] top-8 h-3 w-3 rounded-full border-2 border-[#FAFAF9] bg-[#C2410C] sm:-left-[39px]"
              aria-hidden="true"
            />

            <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
              <div>
                <h3 className="font-display text-lg font-bold text-[#111827]">
                  {exp.role}
                </h3>
                <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#1D4ED8]">
                  {exp.organization}
                </p>
              </div>
              <span className="inline-block self-start rounded border border-[#E5E7EB] bg-[#FAFAF9] px-2.5 py-1 font-mono text-xs font-medium text-[#52525B]">
                {exp.period} · {exp.location}
              </span>
            </div>

            <p className="mb-4 text-sm leading-relaxed text-[#111827]">
              {exp.summary}
            </p>

            <ul className="space-y-2.5 border-t border-[#E5E7EB] pt-4">
              {exp.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex gap-2.5 text-sm leading-relaxed text-[#52525B]"
                >
                  <ChevronRight
                    size={16}
                    className="mt-0.5 flex-shrink-0 text-[#C2410C]"
                    aria-hidden="true"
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
