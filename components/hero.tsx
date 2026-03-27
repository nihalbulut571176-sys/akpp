import Link from "next/link";
import { ArrowDownRight, Wrench } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-8 pt-6 sm:pb-10 sm:pt-8">
      <div className="container-shell">
        <div className="surface overflow-hidden bg-hero-grid p-6 sm:p-8 lg:p-12">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-sky-700 ring-1 ring-sky-100">
              <Wrench className="h-4 w-4" />
              Редакционный обзор сервисов
            </div>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl">
              Ремонт АКПП в Минске — где реально чинить в 2026 году
            </h1>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
              Сразу показываем суть: карта с ближайшими точками, быстрый выбор по
              сценарию и подробные карточки сервисов без длинного вступления.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="#service-map">
                  Смотреть карту
                  <ArrowDownRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="#quick-pick">Быстрый выбор</Link>
              </Button>
            </div>
            <div className="mt-6 rounded-2xl border border-sky-100 bg-white/80 px-4 py-3 text-sm leading-6 text-slate-600">
              <span className="font-semibold text-slate-900">Коротко:</span> сравнили цены,
              отметили плюсы и минусы, добавили карту и сценарии выбора, чтобы человек
              быстрее дошел до звонка.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
