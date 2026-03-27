"use client";

import { Sparkles } from "lucide-react";

import type { ReviewPageContent } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/section";
import type { PublicService, QuizScenario } from "@/types/service";
import { cn } from "@/lib/utils";

type ServiceQuizProps = {
  services: PublicService[];
  selectedScenario: QuizScenario | null;
  onSelect: (scenario: QuizScenario) => void;
  onReset: () => void;
  onNavigateToService?: (serviceId: string) => void;
  content: ReviewPageContent["quiz"];
};

const defaultScenarioLabels: Record<QuizScenario, string> = {
  stuck: "Машина не едет",
  budget: "Нужен бюджетный вариант",
  evacuator: "Нужен сервис с эвакуатором",
  specialized: "Нужна узкая специализация",
  nearest: "Хочу выбрать ближайший сервис"
};

export function ServiceQuiz({
  services,
  selectedScenario,
  onSelect,
  onReset,
  onNavigateToService,
  content
}: ServiceQuizProps) {
  const scenarioLabels = {
    ...defaultScenarioLabels,
    ...content.scenarioLabels
  };

  const matchedServices = selectedScenario
    ? services.filter((service) => service.quizMatches.includes(selectedScenario)).slice(0, 3)
    : [];

  return (
    <Section
      id="quiz"
      eyebrow="Быстрый подбор"
      title={content.title}
      description={content.description}
    >
      <div className="surface p-5 sm:p-6">
        <div className="flex flex-wrap gap-3">
          {Object.entries(scenarioLabels).map(([key, label]) => {
            const isActive = selectedScenario === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelect(key as QuizScenario)}
                className={cn(
                  "rounded-full border px-4 py-3 text-left text-sm font-semibold shadow-sm",
                  isActive
                    ? "border-sky-700 bg-sky-700 text-white"
                    : "border-slate-200 bg-white text-slate-800 hover:border-sky-300 hover:bg-sky-50"
                )}
                aria-pressed={isActive}
              >
                {label}
              </button>
            );
          })}
          <Button variant="ghost" onClick={onReset}>
            Сбросить выбор
          </Button>
        </div>

        {selectedScenario ? (
          <div className="mt-5 rounded-2xl border border-sky-100 bg-sky-50/80 p-4">
            <div className="flex items-start gap-3">
              <Sparkles className="mt-0.5 h-5 w-5 text-sky-700" />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Под ваш сценарий чаще выбирают:
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {matchedServices.map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => onNavigateToService?.(service.id)}
                      className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50"
                    >
                      {service.name}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Карточки ниже будут подсвечены. Если нужен быстрый переход, можно нажать на любое название в этой подсказке.
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </Section>
  );
}
