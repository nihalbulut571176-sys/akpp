"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import type { ReviewPageContent } from "@/lib/content";
import { Section } from "@/components/section";
import { cn } from "@/lib/utils";

type FAQProps = {
  content: ReviewPageContent["faq"];
};

export function FAQ({ content }: FAQProps) {
  const [openItem, setOpenItem] = useState<number>(0);

  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title={content.title}
      description={content.description}
    >
      <div className="space-y-3">
        {content.items.map((faq, index) => {
          const isOpen = openItem === index;

          return (
            <article key={faq.question} className="surface overflow-hidden">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                onClick={() => setOpenItem(isOpen ? -1 : index)}
                aria-expanded={isOpen}
              >
                <span className="text-base font-semibold text-slate-900">{faq.question}</span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-slate-500 transition-transform",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
              {isOpen ? (
                <div className="border-t border-slate-100 px-5 py-4 text-sm leading-7 text-slate-600 sm:px-6">
                  {faq.answer}
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </Section>
  );
}
