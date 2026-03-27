import { Clock3, MapPinned, Phone, ShieldCheck, Truck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RatingPill } from "@/components/rating-pill";
import { cn, getDisplayPhone, getTelHref } from "@/lib/utils";
import type { PublicService } from "@/types/service";

type ServiceCardProps = {
  service: PublicService;
  isHighlighted?: boolean;
  distanceLabel?: string | null;
};

export function ServiceCard({
  service,
  isHighlighted,
  distanceLabel
}: ServiceCardProps) {
  return (
    <article
      id={service.id}
      className={cn(
        "surface scroll-mt-28 p-5 sm:p-6",
        isHighlighted && "ring-2 ring-sky-500 ring-offset-2 ring-offset-slate-50"
      )}
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-2xl font-semibold text-slate-950">{service.name}</h3>
            <RatingPill rating={service.rating} />
            <Badge className="bg-amber-50 text-amber-900 ring-amber-200">
              {service.shortTag}
            </Badge>
            {distanceLabel ? (
              <Badge className="bg-sky-50 text-sky-900 ring-sky-200">{distanceLabel}</Badge>
            ) : null}
          </div>
          <p className="mt-3 text-lg font-semibold leading-7 text-slate-900">
            {service.verdict}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <Button asChild className="min-w-[220px]">
            <a href={getTelHref(service)} aria-label={`Позвонить в ${service.name}`}>
              <Phone className="h-4 w-4" />
              {getDisplayPhone(service)}
            </a>
          </Button>
          <Button asChild variant="secondary" className="min-w-[220px]">
            <a href="#service-map">Показать на карте</a>
          </Button>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl bg-slate-50 p-4">
          <MapPinned className="h-4 w-4 text-sky-700" />
          <p className="mt-2 text-sm font-semibold text-slate-900">Адреса</p>
          <ul className="mt-2 space-y-1 text-sm leading-6 text-slate-600">
            {service.addresses.map((address) => (
              <li key={address}>{address}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4">
          <Clock3 className="h-4 w-4 text-sky-700" />
          <p className="mt-2 text-sm font-semibold text-slate-900">График и цена</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">{service.hours}</p>
          <p className="mt-2 text-sm font-semibold text-slate-900">{service.priceFrom}</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4">
          <ShieldCheck className="h-4 w-4 text-sky-700" />
          <p className="mt-2 text-sm font-semibold text-slate-900">Гарантия и профиль</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">{service.warranty}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {service.specializations.map((specialization) => (
              <Badge key={specialization}>{specialization}</Badge>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4">
          <Truck className="h-4 w-4 text-sky-700" />
          <p className="mt-2 text-sm font-semibold text-slate-900">Удобство</p>
          <ul className="mt-2 space-y-1 text-sm leading-6 text-slate-600">
            <li>
              {service.evacuator
                ? service.evacuatorNote
                  ? `Есть эвакуатор: ${service.evacuatorNote}`
                  : "Есть эвакуатор"
                : "Эвакуатор не заявлен"}
            </li>
            <li>{service.weekendLabel ?? (service.weekend ? "Принимают в выходные" : "Выходные без приема")}</li>
            <li>{service.installmentsLabel ?? (service.installments ? "Есть рассрочка" : "Рассрочка не заявлена")}</li>
          </ul>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[0.9fr_0.9fr_1.2fr]">
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4">
          <p className="text-sm font-semibold text-slate-900">Плюсы</p>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
            {service.pros.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-rose-100 bg-rose-50/60 p-4">
          <p className="text-sm font-semibold text-slate-900">Минусы</p>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
            {service.cons.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-sm font-semibold text-slate-900">Редакционный комментарий</p>
          <p className="mt-3 text-sm leading-7 text-slate-600">{service.editorComment}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {service.bestFor.map((item) => (
              <Badge key={item} className="bg-sky-50 text-sky-900 ring-sky-200">
                {item}
              </Badge>
            ))}
          </div>
          {service.notes?.length ? (
            <p className="mt-4 text-xs leading-5 text-slate-500">{service.notes.join(" ")}</p>
          ) : null}
        </div>
      </div>
    </article>
  );
}
