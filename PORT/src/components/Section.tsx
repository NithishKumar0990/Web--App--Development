import React from "react";
import { cn } from "../utils/cn";

interface SectionProps {
  id: string;
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
  className?: string;
}

export default function Section({ id, title, eyebrow, children, className }: SectionProps) {
  return (
    <section id={id} className={cn("py-14 md:py-20", className)}>
      <div className="mx-auto w-full">
        <div className="mb-10 flex items-center gap-4">
          <div>
            {eyebrow && (
              <p className="mb-1 font-mono text-xs font-medium uppercase tracking-wider text-[#C2410C]">
                {eyebrow}
              </p>
            )}
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
              {title}
            </h2>
          </div>
          <div className="h-px flex-grow bg-[#E5E7EB]" />
        </div>
        {children}
      </div>
    </section>
  );
}
