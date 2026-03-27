"use client";

import { Phone } from "lucide-react";

import { Button } from "@/components/ui/button";

type StickyCallBarProps = {
  phone: string;
  label: string;
};

export function StickyCallBar({ phone, label }: StickyCallBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-2xl backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-7xl items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
            Быстрый звонок
          </p>
          <p className="truncate text-sm text-slate-600">{label}</p>
        </div>
        <Button asChild className="shrink-0">
          <a href={`tel:${phone.replace(/\s+/g, "")}`} aria-label={`Позвонить: ${phone}`}>
            <Phone className="h-4 w-4" />
            {phone}
          </a>
        </Button>
      </div>
    </div>
  );
}
