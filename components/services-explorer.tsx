"use client";

import { useMemo, useState, useTransition } from "react";

import type { ReviewPageContent } from "@/lib/content";
import { FAQ } from "@/components/faq";
import { HowWePicked } from "@/components/how-we-picked";
import { PriceRanges } from "@/components/price-ranges";
import { RecommendationSummary } from "@/components/recommendation-summary";
import { Section } from "@/components/section";
import { ServiceAnchorTable } from "@/components/service-anchor-table";
import { ServiceCard } from "@/components/service-card";
import { ServiceComparisonTable } from "@/components/service-comparison-table";
import { ServiceMap } from "@/components/service-map";
import { ServiceQuiz } from "@/components/service-quiz";
import { StickyCallBar } from "@/components/sticky-call-bar";
import { formatDistance, getDistanceMap } from "@/lib/maps";
import { getDisplayPhone } from "@/lib/utils";
import type { Coordinates, PublicService, QuizScenario } from "@/types/service";

type ServicesExplorerProps = {
  services: PublicService[];
  content: ReviewPageContent;
};

function rankServices(
  services: PublicService[],
  scenario: QuizScenario | null,
  userCoords: Coordinates | null
) {
  const distanceMap = userCoords ? getDistanceMap(services, userCoords) : null;

  return [...services].sort((a, b) => {
    const aMatch = scenario ? Number(a.quizMatches.includes(scenario)) : 0;
    const bMatch = scenario ? Number(b.quizMatches.includes(scenario)) : 0;

    if (aMatch !== bMatch) {
      return bMatch - aMatch;
    }

    if (userCoords && distanceMap) {
      const aDistance = distanceMap.get(a.id) ?? Number.POSITIVE_INFINITY;
      const bDistance = distanceMap.get(b.id) ?? Number.POSITIVE_INFINITY;

      if (aDistance !== bDistance) {
        return aDistance - bDistance;
      }
    }

    return b.rating - a.rating || a.priceSortValue - b.priceSortValue;
  });
}

export function ServicesExplorer({ services, content }: ServicesExplorerProps) {
  const [selectedScenario, setSelectedScenario] = useState<QuizScenario | null>(null);
  const [userCoords, setUserCoords] = useState<Coordinates | null>(null);
  const [isPending, startTransition] = useTransition();

  const distanceMap = useMemo(
    () => (userCoords ? getDistanceMap(services, userCoords) : null),
    [services, userCoords]
  );

  const rankedServices = useMemo(
    () => rankServices(services, selectedScenario, userCoords),
    [services, selectedScenario, userCoords]
  );

  const highlightedIds = useMemo(() => {
    if (!selectedScenario) {
      return new Set<string>();
    }

    return new Set(
      rankedServices
        .filter((service) => service.quizMatches.includes(selectedScenario))
        .map((service) => service.id)
    );
  }, [rankedServices, selectedScenario]);

  const nearestServiceId = useMemo(() => {
    if (!distanceMap) {
      return null;
    }

    const closest = rankedServices.find((service) => distanceMap.has(service.id));
    return closest?.id ?? null;
  }, [distanceMap, rankedServices]);

  const requestLocation = () => {
    if (!navigator.geolocation) {
      return;
    }

    startTransition(() => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserCoords({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setSelectedScenario((current) => current ?? "nearest");
        },
        () => {
          setUserCoords(null);
        },
        {
          enableHighAccuracy: false,
          timeout: 8000,
          maximumAge: 120000
        }
      );
    });
  };

  return (
    <>
      <ServiceMap
        services={services}
        userCoords={userCoords}
        onRequestLocation={requestLocation}
        nearestServiceId={nearestServiceId}
        content={content.map}
      />
      <HowWePicked content={content.methodology} />
      <ServiceAnchorTable
        services={rankedServices}
        highlightedId={nearestServiceId}
        content={content.quickPick}
      />
      <Section
        id="services-list"
        eyebrow="Карточки сервисов"
        title={content.cards.title}
        description={isPending ? content.cards.pendingDescription : content.cards.description}
      >
        <div className="space-y-4">
          {rankedServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              isHighlighted={highlightedIds.has(service.id) || nearestServiceId === service.id}
              distanceLabel={
                distanceMap?.has(service.id)
                  ? `Примерно ${formatDistance(distanceMap.get(service.id) ?? 0)}`
                  : null
              }
            />
          ))}
        </div>
      </Section>
      <RecommendationSummary content={content.recommendation} />
      <ServiceQuiz
        services={services}
        selectedScenario={selectedScenario}
        onSelect={(scenario) => {
          setSelectedScenario(scenario);
        }}
        onReset={() => setSelectedScenario(null)}
        onNavigateToService={(serviceId) => {
          document.getElementById(serviceId)?.scrollIntoView({ behavior: "smooth" });
        }}
        content={content.quiz}
      />
      <PriceRanges content={content.prices} />
      <ServiceComparisonTable services={services} content={content.comparison} />
      <FAQ content={content.faq} />
      <StickyCallBar
        phone={getDisplayPhone(rankedServices[0] ?? services[0])}
        label={`Сейчас выше в списке: ${(rankedServices[0] ?? services[0]).name}`}
      />
    </>
  );
}
