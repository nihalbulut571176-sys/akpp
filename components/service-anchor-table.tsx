import Link from "next/link";
import type { Service } from "@/types/service";
import { Button } from "@/components/ui/button";
import { RatingPill } from "@/components/rating-pill";
import { Section } from "@/components/section";
import { getRatingHref, getRatingLabel } from "@/lib/utils";

type ServiceAnchorTableProps = {
  services: Service[];
  highlightedId?: string | null;
};

export function ServiceAnchorTable({
  services,
  highlightedId
}: ServiceAnchorTableProps) {
  return (
    <Section
      id="quick-pick"
      eyebrow="Быстрый выбор"
      title="Сначала можно сузить список в один экран"
      description="Каждая строка ведет к подробной карточке ниже. Если нужен только итог, можно сразу перейти к короткой выжимке."
    >
      <div className="mb-4 flex justify-start">
        <Button asChild variant="secondary" size="sm">
          <Link href="#recommendation-summary">Короткая выжимка</Link>
        </Button>
      </div>
      <div className="hidden overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft md:block">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              {["Сервис", "Лучший для", "Цена от", "Эвакуатор", "Рейтинг"].map((head) => (
                <th key={head} className="px-5 py-4 font-semibold">
                  {head}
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
                  <a href={`#${service.id}`} className="font-semibold text-slate-900 hover:text-sky-700">
                    {service.name}
                  </a>
                </td>
                <td className="px-5 py-4 text-slate-600">{service.bestFor[0]}</td>
                <td className="px-5 py-4 font-medium text-slate-900">{service.priceFrom}</td>
                <td className="px-5 py-4 text-slate-600">{service.evacuator ? "Есть" : "Нет"}</td>
                <td className="px-5 py-4">
                  <RatingPill
                    rating={service.rating}
                    href={getRatingHref(service)}
                    label={getRatingLabel(service)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 md:hidden">
        {services.map((service) => (
          <a
            key={service.id}
            href={`#${service.id}`}
            className="surface block p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-base font-semibold text-slate-900">{service.name}</p>
                <p className="mt-1 text-sm text-slate-600">{service.bestFor[0]}</p>
              </div>
              <RatingPill
                rating={service.rating}
                href={getRatingHref(service)}
                label={getRatingLabel(service)}
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-2 text-sm text-slate-600">
              <span>{service.priceFrom}</span>
              <span>•</span>
              <span>{service.evacuator ? "Есть эвакуатор" : "Без эвакуатора"}</span>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
