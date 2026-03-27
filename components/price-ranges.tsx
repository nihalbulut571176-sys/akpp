import type { ReviewPageContent } from "@/lib/content";
import { Section } from "@/components/section";

type PriceRangesProps = {
  content: ReviewPageContent["prices"];
};

export function PriceRanges({ content }: PriceRangesProps) {
  return (
    <Section
      id="prices"
      eyebrow="Цены"
      title={content.title}
      description={content.description}
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {content.items.map((item) => (
          <article key={item.title} className="surface p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-sky-700">
              {item.title}
            </p>
            <p className="mt-3 text-2xl font-semibold text-slate-950">{item.price}</p>
            <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
          </article>
        ))}
      </div>
      <p className="mt-5 text-sm leading-6 text-slate-500">{content.disclaimer}</p>
    </Section>
  );
}
