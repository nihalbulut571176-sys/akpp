import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  children: ReactNode;
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  className,
  children
}: SectionProps) {
  return (
    <section id={id} className={cn("section-gap scroll-mt-24", className)}>
      <div className="container-shell">
        <div className="mb-6 max-w-3xl sm:mb-8">
          {eyebrow ? (
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-3 text-base leading-7 text-slate-600">{description}</p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
