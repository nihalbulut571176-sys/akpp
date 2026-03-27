import type { Service } from "@/types/service";
import { formatBoolLabel } from "@/lib/utils";
import { Section } from "@/components/section";

type ServiceComparisonTableProps = {
  services: Service[];
};

const rows = [
  {
    label: "Количество точек",
    render: (service: Service) => String(service.addresses.length)
  },
  {
    label: "Эвакуатор",
    render: (service: Service) => formatBoolLabel(service.evacuator, "Есть", "Нет")
  },
  {
    label: "Работа в выходные",
    render: (service: Service) => formatBoolLabel(service.weekend, "Да", "Нет")
  },
  {
    label: "DSG/вариатор",
    render: (service: Service) =>
      service.specializations.some((item) => item === "DSG" || item === "Вариатор")
        ? "Да"
        : "Нет"
  },
  {
    label: "Рассрочка",
    render: (service: Service) => formatBoolLabel(service.installments, "Да", "Нет")
  },
  {
    label: "Цена от",
    render: (service: Service) => service.priceFrom
  },
  {
    label: "Гарантия",
    render: (service: Service) => service.warranty
  }
];

export function ServiceComparisonTable({
  services
}: ServiceComparisonTableProps) {
  return (
    <Section
      id="comparison"
      eyebrow="Сравнение"
      title="Итоговая сравнительная таблица"
      description="Если нужно быстро сопоставить сервисы по базовым параметрам, удобнее всего сделать это в одном блоке."
    >
      <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-soft">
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
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-slate-100">
                <td className="px-5 py-4 font-medium text-slate-700">{row.label}</td>
                {services.map((service) => (
                  <td key={`${service.id}-${row.label}`} className="px-5 py-4 text-slate-600">
                    {row.render(service)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
