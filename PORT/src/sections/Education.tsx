import { GraduationCap } from "lucide-react";
import Section from "../components/Section";
import { educationList } from "../data/education";

export default function Education() {
  const featured = educationList.find((item) => item.featured);
  const secondary = educationList.filter((item) => !item.featured);

  return (
    <Section id="education" title="Education" eyebrow="Academic Background">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {featured && (
          <article className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
            <div>
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#C2410C]">
                  {featured.period}
                </span>
                <GraduationCap size={20} className="text-[#1D4ED8]" aria-hidden="true" />
              </div>
              <h3 className="mb-2 font-display text-xl font-bold text-[#111827]">
                {featured.degree}
              </h3>
              <p className="text-sm font-medium text-[#52525B]">
                {featured.institution}
              </p>
              <p className="mt-1 font-mono text-xs text-[#52525B]">
                {featured.location}
              </p>
            </div>

            <div className="mt-6 border-t border-[#E5E7EB] pt-4">
              <span className="inline-block rounded border border-[#E5E7EB] bg-[#FAFAF9] px-3 py-1 font-mono text-xs font-semibold text-[#111827]">
                {featured.score}
              </span>
            </div>
          </article>
        )}

        <div className="flex flex-col justify-center gap-4">
          {secondary.map((edu) => (
            <article
              key={edu.id}
              className="rounded-2xl border border-[#E5E7EB] bg-white p-6"
            >
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-medium text-[#C2410C]">
                  {edu.degree}
                </span>
                <span className="font-mono text-xs text-[#52525B]">
                  {edu.location} · {edu.period}
                </span>
              </div>
              <p className="text-sm font-semibold text-[#111827]">
                {edu.institution}
              </p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
