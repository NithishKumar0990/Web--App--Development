import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "../data/portfolio";
import { Section } from "./Section";
import { GitHubIcon } from "./Icons";
import { LazyVideo } from "./LazyVideo";
import { cn } from "../utils/cn";

const CATEGORIES: ProjectCategory[] = ["All", "AI & ML", "Full-Stack", "IoT & CV"];

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <Section
      id="projects"
      title="Selected Projects"
      subtitle="Applied systems spanning full-stack web architecture, computer vision, geospatial pipelines, and embedded robotics."
    >
      {/* Subtle interactive filter (Option C accent) */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-10 flex flex-wrap gap-2"
      >
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-ink text-white"
                  : "border border-rule bg-surface text-ink-muted hover:border-ink/30 hover:text-ink"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-rule border-y border-rule">
        {filteredProjects.map((project) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12"
          >
            {/* Meta column */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 text-xs font-medium text-ink-muted">
                <span>{project.date}</span>
                <span aria-hidden="true">·</span>
                <span className="text-accent">{project.category}</span>
              </div>

              <h3 className="mt-2 text-2xl font-bold text-ink">{project.title}</h3>
              <p className="mt-1.5 text-sm font-medium text-ink-muted">{project.subtitle}</p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-surface-subtle px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {(project.live || project.github) && (
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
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
                      className="inline-flex items-center gap-1.5 rounded-lg border border-rule bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-surface-subtle"
                    >
                      <GitHubIcon size={15} />
                      Source Code
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Content & media column */}
            <div className="flex flex-col gap-6 lg:col-span-8">
              <ul className="space-y-2.5 text-sm leading-relaxed text-ink-muted">
                {project.description.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Subtle TechnicianMatcher scoring weight visualization */}
              {project.weights && (
                <div className="rounded-xl border border-rule bg-surface p-4">
                  <p className="mb-3 font-mono text-xs font-medium text-ink">
                    TechnicianMatcher scoring weights
                  </p>
                  <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-surface-subtle">
                    {project.weights.map((w, i) => {
                      const shades = [
                        "bg-blue-700",
                        "bg-blue-500",
                        "bg-blue-400",
                        "bg-blue-200",
                      ];
                      return (
                        <div
                          key={w.label}
                          style={{ width: `${w.value}%` }}
                          className={shades[i % shades.length]}
                          title={`${w.label}: ${w.value}%`}
                        />
                      );
                    })}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink-muted">
                    {project.weights.map((w) => (
                      <span key={w.label} className="font-mono">
                        {w.label}: <strong className="text-ink">{w.value}%</strong>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {(project.video || project.image) && (
                <div className="max-w-lg">
                  {project.video ? (
                    <LazyVideo src={project.video} title={`${project.title} demo video`} />
                  ) : (
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      width={1875}
                      height={788}
                      loading="lazy"
                      decoding="async"
                      className="w-full rounded-xl border border-rule bg-surface-subtle object-cover"
                    />
                  )}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
