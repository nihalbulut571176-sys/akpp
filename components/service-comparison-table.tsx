import type { ReviewPageContent } from "@/lib/content";
import { formatComparisonValue } from "@/lib/content";
import { FieldAccent } from "@/components/field-accent";
import { Section } from "@/components/section";
import type { PublicService } from "@/types/service";

type ServiceComparisonTableProps = {
  services: PublicService[];
  content: ReviewPageContent["comparison"];
};

export function ServiceComparisonTable({
  services,
  content
}: ServiceComparisonTableProps) {
  return (
    <Section
      id="comparison"
      eyebrow="Сравнение"
      title={content.title}
      description={content.description}
    >
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-r from-sky-50/70 via-transparent to-amber-50/40" />
        <div className="pointer-events-none absolute right-3 top-3 hidden opacity-80 lg:block">
          <FieldAccent
            seed={`${content.title}:comparison`}
            variant="comparison"
            className="h-[88px] w-[184px]"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-[820px] text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-5 py-4 font-semibold text-slate-700">Параметр</th>
                {services.map((service) => (
                  <th key={service.id} className="px-5 py-4 font-semibold text-slate-900">
                    {service.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {content.rows.map((row) => (
                <tr key={row.label} className="border-t border-slate-100">
                  <td className="px-5 py-4 font-medium text-slate-700">{row.label}</td>
                  {services.map((service) => (
                    <td key={`${service.id}-${row.label}`} className="px-5 py-4 text-slate-600">
                      {formatComparisonValue(service, row.key)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  );
}
