import type { ReviewPageContent } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { FieldAccent } from "@/components/field-accent";
import { RatingPill } from "@/components/rating-pill";
import { Section } from "@/components/section";
import type { PublicService } from "@/types/service";

type ServiceAnchorTableProps = {
  services: PublicService[];
  highlightedId?: string | null;
  content: ReviewPageContent["quickPick"];
};

function getCellValue(
  service: PublicService,
  key: ReviewPageContent["quickPick"]["columns"][number]["key"]
) {
  switch (key) {
    case "bestFor":
      return service.bestFor[0];
    case "priceFrom":
      return service.priceFrom;
    case "evacuator":
      return service.evacuator ? "Есть" : "Нет";
    case "diagnosticFrom":
      return service.diagnosticFrom ?? "по прайсу";
    case "warranty":
      return service.warranty;
    default:
      return null;
  }
}

export function ServiceAnchorTable({
  services,
  highlightedId,
  content
}: ServiceAnchorTableProps) {
  return (
    <Section
      id="quick-pick"
      eyebrow="Быстрый выбор"
      title={content.title}
      description={content.description}
    >
      <div className="mb-5 flex items-end justify-between gap-4">
        <div className="flex justify-start">
          <Button asChild variant="secondary" size="sm">
            <a href={content.summaryHref}>{content.summaryLabel}</a>
          </Button>
        </div>
        <div className="hidden rounded-2xl border border-sky-100 bg-white/80 px-4 py-3 shadow-[0_24px_50px_-40px_rgba(14,165,233,0.35)] md:block">
          <FieldAccent
            seed={`${content.title}:quick-pick`}
            variant="table"
            className="h-[72px] w-[156px]"
          />
        </div>
      </div>

      <div className="hidden overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft md:block">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-5 py-4 font-semibold">Сервис</th>
              {content.columns.map((column) => (
                <th key={column.label} className="px-5 py-4 font-semibold">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {services.map((service) => (
              <tr
                key={service.id}
                className={highlightedId === service.id ? "bg-sky-50" : "bg-white"}
              >
                <td className="px-5 py-4">
                  <a
                    href={`#${service.id}`}
                    className="font-semibold text-slate-900 hover:text-sky-700"
                  >
                    {service.name}
                  </a>
                </td>
                {content.columns.map((column) => (
                  <td key={`${service.id}-${column.key}`} className="px-5 py-4 text-slate-600">
                    {column.key === "rating" ? (
                      <RatingPill rating={service.rating} />
                    ) : (
                      getCellValue(service, column.key)
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 md:hidden">
        {services.map((service) => (
          <article key={service.id} className="surface relative overflow-hidden p-4">
            <div className="pointer-events-none absolute right-0 top-0 opacity-60">
              <FieldAccent
                seed={`${service.id}:mobile-row`}
                variant="table"
                className="h-[70px] w-[110px] translate-x-5 -translate-y-2"
              />
            </div>
            <div className="relative flex items-start justify-between gap-3">
              <div>
                <a
                  href={`#${service.id}`}
                  className="text-base font-semibold text-slate-900 hover:text-sky-700"
                >
                  {service.name}
                </a>
                <p className="mt-1 text-sm text-slate-600">{service.bestFor[0]}</p>
              </div>
              <RatingPill rating={service.rating} />
            </div>
            <div className="relative mt-3 flex flex-wrap gap-2 text-sm text-slate-600">
              {content.columns
                .filter((column) => column.key !== "rating")
                .slice(0, 2)
                .map((column) => (
                  <span key={`${service.id}-${column.key}`}>
                    {column.label}: {getCellValue(service, column.key)}
                  </span>
                ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
