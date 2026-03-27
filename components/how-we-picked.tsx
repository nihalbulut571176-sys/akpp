import type { ReviewPageContent } from "@/lib/content";
import { Section } from "@/components/section";

type HowWePickedProps = {
  content: ReviewPageContent["methodology"];
};

export function HowWePicked({ content }: HowWePickedProps) {
  return (
    <Section
      id="methodology"
      eyebrow="Методология"
      title={content.title}
      description={content.description}
    >
      <div className="surface p-5 sm:p-6">
        {content.paragraphs.map((paragraph, index) => (
          <p
            key={paragraph}
            id={index === 0 ? "rating-explainer" : undefined}
            className={index === 0 ? "text-sm leading-7 text-slate-600" : "mt-3 text-sm leading-7 text-slate-600"}
          >
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  );
}
