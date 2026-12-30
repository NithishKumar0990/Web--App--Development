import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "../components/Icons";
import LazyVideo from "../components/LazyVideo";
import Section from "../components/Section";
import { projectCategories, projects, type ProjectCategory } from "../data/projects";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <Section id="projects" title="Key Projects" eyebrow="Selected Work">
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {projectCategories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={isActive}
              className={`rounded-lg border px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                isActive
                  ? "border-[#C2410C] bg-[#C2410C] text-white"
                  : "border-[#E5E7EB] bg-white text-[#52525B] hover:border-[#111827] hover:text-[#111827]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="space-y-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 gap-8 rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 lg:grid-cols-12"
            >
              <div className="flex flex-col lg:col-span-5">
                <div className="mb-2 flex items-center gap-3">
                  <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#C2410C]">
                    {project.date}
                  </span>
                  <span className="rounded border border-[#E5E7EB] bg-[#FAFAF9] px-2 py-0.5 font-mono text-[11px] font-medium text-[#1D4ED8]">
                    {project.category}
                  </span>
                </div>

                <h3 className="mb-1.5 font-display text-2xl font-bold text-[#111827]">
                  {project.title}
                </h3>

                <p className="mb-5 text-sm font-medium text-[#52525B]">
                  {project.subtitle}
                </p>

                <div className="mb-6 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#E5E7EB] bg-[#FAFAF9] px-2 py-0.5 font-mono text-[11px] font-medium text-[#52525B]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(project.live || project.github) && (
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#C2410C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#9A3412]"
                      >
                        <ExternalLink size={14} aria-hidden="true" />
                        Live Demo
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-semibold text-[#111827] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                      >
                        <GitHubIcon size={14} />
                        Code
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-6 lg:col-span-7">
                {(project.video || project.image) && (
                  <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#FAFAF9]">
                    {project.video ? (
                      <LazyVideo
                        src={project.video}
                        title={`${project.title} preview`}
                        className="aspect-video w-full object-cover"
                      />
                    ) : (
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="aspect-video w-full object-cover"
                      />
                    )}
                  </div>
                )}

                <ul className="space-y-2.5">
                  {project.description.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex gap-3 text-sm leading-relaxed text-[#52525B]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#C2410C]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </Section>
  );
}
