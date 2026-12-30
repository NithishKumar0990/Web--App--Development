import type { ReactNode } from "react";
import { cn } from "../utils/cn";

type SectionProps = {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, title, subtitle, children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("scroll-mt-24 border-t border-rule py-16 md:py-24", className)}
    >
      <div className="mb-10 flex flex-col gap-2 md:mb-12">
        <h2
          id={`${id}-heading`}
          className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
        >
          {title}
        </h2>
        {subtitle && (
          <p className="max-w-[65ch] text-base leading-relaxed text-ink-muted">{subtitle}</p>
        )}
      </div>
      {children}
    </section>
  );
}
