import { ArrowDownRight, Wrench } from "lucide-react";

import { AuthorityFieldArt } from "@/components/authority-field-art";
import type { ReviewPageContent } from "@/lib/content";
import { Button } from "@/components/ui/button";

type HeroProps = {
  content: ReviewPageContent["hero"];
};

export function Hero({ content }: HeroProps) {
  return (
    <section className="relative overflow-hidden pb-8 pt-6 sm:pb-10 sm:pt-8">
      <div className="container-shell">
        <div className="surface hero-panel overflow-hidden p-6 sm:p-8 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(300px,0.95fr)] lg:items-center">
            <div className="relative z-10 max-w-4xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/88 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-sky-700 ring-1 ring-sky-100">
                <Wrench className="h-4 w-4" />
                {content.eyebrow}
              </div>
              <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl">
                {content.title}
              </h1>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
                {content.description}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <a href={content.primaryCtaHref}>
                    {content.primaryCtaLabel}
                    <ArrowDownRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <a href={content.secondaryCtaHref}>{content.secondaryCtaLabel}</a>
                </Button>
              </div>
              <div className="mt-6 rounded-2xl border border-sky-100 bg-white/82 px-4 py-3 text-sm leading-6 text-slate-600 shadow-[0_20px_60px_-45px_rgba(2,132,199,0.45)]">
                <span className="font-semibold text-slate-900">Коротко:</span> {content.note}
              </div>
            </div>

            <div className="relative hidden min-h-[360px] lg:block">
              <div className="hero-art-shell absolute inset-0 rounded-[32px]" />
              <AuthorityFieldArt
                seed={`${content.title}:${content.primaryCtaLabel}`}
                title={content.eyebrow}
                className="hero-art absolute inset-0"
              />
            </div>

            <div className="relative lg:hidden">
              <div className="hero-art-shell rounded-[28px]">
                <AuthorityFieldArt
                  seed={`${content.title}:${content.secondaryCtaLabel}`}
                  title={content.eyebrow}
                  className="hero-art-mobile h-[220px] w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
