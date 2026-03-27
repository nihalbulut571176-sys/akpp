import type { ReviewPageContent } from "@/lib/content";
import { Section } from "@/components/section";

type RecommendationSummaryProps = {
  content: ReviewPageContent["recommendation"];
};

export function RecommendationSummary({ content }: RecommendationSummaryProps) {
  return (
    <Section
      id="recommendation-summary"
      eyebrow="Итог"
      title={content.title}
      description={content.description}
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {content.items.map((item) => (
          <article key={item.title} className="surface p-5">
            <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
