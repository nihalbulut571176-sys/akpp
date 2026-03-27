import type { PublicService, QuizScenario, ServiceType } from "@/types/service";

import { akppPage } from "@/lib/page-content/akpp";
import { cvtPage } from "@/lib/page-content/cvt";
import { dsgPage } from "@/lib/page-content/dsg";
import { mkppPage } from "@/lib/page-content/mkpp";

export type FaqItem = {
  question: string;
  answer: string;
};

export type PriceRangeItem = {
  title: string;
  price: string;
  text: string;
};

export type RecommendationItem = {
  title: string;
  text: string;
};

export type QuickPickColumnKey =
  | "bestFor"
  | "priceFrom"
  | "evacuator"
  | "rating"
  | "diagnosticFrom"
  | "warranty";

export type ComparisonRowKey =
  | "pointsCount"
  | "evacuator"
  | "weekend"
  | "installments"
  | "priceFrom"
  | "warranty"
  | "diagnosticFrom"
  | "repairFrom"
  | "replacementFrom"
  | "specialization"
  | "mechatronicFrom"
  | "clutchFrom";

export type ReviewPageContent = {
  serviceType: ServiceType;
  path: string;
  metadata: {
    title: string;
    description: string;
    ogTitle: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    note: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
  };
  map: {
    title: string;
    description: string;
    panelTitle: string;
    panelDescription: string;
    fallbackText: string;
    markerNote: string;
    routeNote: string;
    ariaLabel: string;
  };
  methodology: {
    title: string;
    description: string;
    paragraphs: string[];
  };
  quickPick: {
    title: string;
    description: string;
    summaryHref: string;
    summaryLabel: string;
    columns: Array<{ key: QuickPickColumnKey; label: string }>;
  };
  cards: {
    title: string;
    description: string;
    pendingDescription: string;
  };
  recommendation: {
    title: string;
    description: string;
    items: RecommendationItem[];
  };
  quiz: {
    title: string;
    description: string;
    scenarioLabels?: Partial<Record<QuizScenario, string>>;
  };
  prices: {
    title: string;
    description: string;
    items: PriceRangeItem[];
    disclaimer: string;
  };
  comparison: {
    title: string;
    description: string;
    rows: Array<{ label: string; key: ComparisonRowKey }>;
  };
  faq: {
    title: string;
    description: string;
    items: FaqItem[];
  };
  footerUpdatedAt: string;
};

export function formatComparisonValue(service: PublicService, key: ComparisonRowKey) {
  switch (key) {
    case "pointsCount":
      return String(service.addresses.length);
    case "evacuator":
      return service.evacuatorNote ? `Да, ${service.evacuatorNote}` : service.evacuator ? "Да" : "Нет";
    case "weekend":
      return service.weekendLabel ?? (service.weekend ? "Да" : "Нет");
    case "installments":
      return service.installmentsLabel ?? (service.installments ? "Да" : "Нет");
    case "priceFrom":
      return service.priceFrom;
    case "warranty":
      return service.warranty;
    case "diagnosticFrom":
      return service.diagnosticFrom ?? "по прайсу";
    case "repairFrom":
      return service.priceFrom;
    case "replacementFrom":
      return service.replacementFrom ?? "по прайсу";
    case "specialization":
      return service.specializations.join(", ");
    case "mechatronicFrom":
      return service.mechatronicFrom ?? "по прайсу";
    case "clutchFrom":
      return service.clutchFrom ?? "по прайсу";
    default:
      return "";
  }
}

export const reviewPages: Record<ServiceType, ReviewPageContent> = {
  akpp: akppPage,
  cvt: cvtPage,
  mkpp: mkppPage,
  dsg: dsgPage
};
