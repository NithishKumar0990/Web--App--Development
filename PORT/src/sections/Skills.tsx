import Section from "../components/Section";
import { skillGroups } from "../data/skills";

export default function Skills() {
  return (
    <Section id="skills" title="Technical Skills" eyebrow="Capabilities">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <article
            key={group.id}
            className="flex h-full flex-col rounded-xl border border-[#E5E7EB] bg-white p-6"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#C2410C]">
                {group.category}
              </span>
            </div>

            <h3 className="mb-2 font-display text-lg font-bold text-[#111827]">
              {group.title}
            </h3>

            <p className="mb-4 text-sm leading-relaxed text-[#52525B]">
              {group.summary}
            </p>

            <ul className="mb-5 space-y-2.5 border-t border-[#E5E7EB] pt-4 text-xs leading-relaxed text-[#52525B]">
              {group.highlights.map((item) => (
                <li key={item.name}>
                  <strong className="font-semibold text-[#111827]">{item.name}:</strong>{" "}
                  {item.detail}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
              {group.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded border border-[#E5E7EB] bg-[#FAFAF9] px-2 py-0.5 font-mono text-[11px] font-medium text-[#1D4ED8]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
