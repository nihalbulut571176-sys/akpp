import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import type { Service } from "@/types/service";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getDisplayPhone(service: Service) {
  return service.phoneTracking;
}

export function getTelHref(service: Service) {
  return `tel:${service.phoneTracking.replace(/\s+/g, "")}`;
}

export function formatBoolLabel(value: boolean, trueLabel = "Да", falseLabel = "Нет") {
  return value ? trueLabel : falseLabel;
}

export function getRatingHref(service: Service) {
  return service.ratingSourceUrl ?? "/remont-akpp-minsk#rating-explainer";
}

export function getRatingLabel(service: Service) {
  return service.ratingSourceLabel ?? "Редакционный рейтинг на основе методологии";
}
