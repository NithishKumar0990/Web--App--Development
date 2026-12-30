import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Code2,
  Database,
  LineChart,
  Layers,
  Cpu,
  Terminal,
  ArrowUpRight,
  X,
} from "lucide-react";
import { SKILLS, type SkillItem } from "../data/portfolio";
import { Section } from "./Section";

const SKILL_ICONS: Record<string, typeof Code2> = {
  core: Code2,
  "data-de": Database,
  "bi-gis": LineChart,
  "ml-cv": Layers,
  domain: Cpu,
  fullstack: Terminal,
};

export function Skills() {
  const [activeSkill, setActiveSkill] = useState<SkillItem | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!activeSkill) return;

    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveSkill(null);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus();
    };
  }, [activeSkill]);

  return (
    <Section
      id="skills"
      title="Technical Skills"
      subtitle="Core data science, engineering, and full-stack capabilities. Select any area for detailed tools and context."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((skill) => {
          const Icon = SKILL_ICONS[skill.id] ?? Code2;
          return (
            <button
              key={skill.id}
              type="button"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setActiveSkill(skill);
              }}
              className="group flex h-full flex-col justify-between rounded-xl border border-rule bg-surface p-6 text-left transition-colors hover:border-accent/50 hover:bg-surface"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <h3 className="font-sans text-sm font-semibold text-ink">{skill.title}</h3>
                  </div>
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="text-ink-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  />
                </div>
                <p className="text-sm leading-relaxed text-ink-muted">{skill.summary}</p>
              </div>
              <span className="mt-5 text-xs font-medium text-accent">View breakdown</span>
            </button>
          );
        })}
      </div>

      {/* Accessible detail modal */}
      <AnimatePresence>
        {activeSkill && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveSkill(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-[2px]"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="skill-dialog-title"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-rule bg-surface p-6 shadow-xl sm:p-8"
            >
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setActiveSkill(null)}
                aria-label="Close dialog"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rule text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink"
              >
                <X size={18} aria-hidden="true" />
              </button>

              <div className="pr-10">
                <p className="text-xs font-semibold text-accent">Technical Capability</p>
                <h3
                  id="skill-dialog-title"
                  className="mt-1 text-xl font-bold text-ink sm:text-2xl"
                >
                  {activeSkill.fullTitle}
                </h3>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-b border-rule pb-5">
                {activeSkill.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md bg-surface-subtle px-2.5 py-1 font-mono text-xs text-ink"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="mt-5 space-y-4">
                {activeSkill.details.map((detail) => (
                  <div key={detail.heading}>
                    <h4 className="font-sans text-sm font-semibold text-ink">{detail.heading}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">{detail.body}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
