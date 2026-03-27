import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import type { PublicService } from "@/types/service";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getDisplayPhone(service: PublicService) {
  return service.phoneTracking;
}

export function getTelHref(service: PublicService) {
  return `tel:${service.phoneTracking.replace(/\s+/g, "")}`;
}
