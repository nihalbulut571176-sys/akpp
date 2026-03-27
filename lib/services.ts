import rawServices from "@/data/services.minsk.json";
import type {
  PrivateService,
  PublicService,
  RawService,
  ServiceType
} from "@/types/service";

function normalizeService(raw: RawService): PrivateService {
  return {
    id: raw.id,
    name: raw.name,
    slug: raw.slug,
    site: raw.site,
    serviceTypes: raw.service_types,
    verdict: raw.verdict,
    shortTag: raw.short_tag,
    addresses: raw.addresses,
    districts: raw.districts,
    coords: raw.coords,
    phoneTracking: raw.phone_tracking,
    phoneReal: raw.phone_real,
    hours: raw.hours,
    priceFrom: raw.price_from,
    priceSortValue: raw.price_sort_value,
    warranty: raw.warranty,
    evacuator: raw.evacuator,
    evacuatorNote: raw.evacuator_note,
    weekend: raw.weekend,
    weekendLabel: raw.weekend_label,
    installments: raw.installments,
    installmentsLabel: raw.installments_label,
    rating: raw.rating,
    specializations: raw.specializations,
    pros: raw.pros,
    cons: raw.cons,
    editorComment: raw.editor_comment,
    bestFor: raw.best_for,
    quizMatches: raw.quiz_matches,
    notes: raw.notes,
    diagnosticFrom: raw.diagnostic_from,
    replacementFrom: raw.replacement_from,
    mechatronicFrom: raw.mechatronic_from,
    clutchFrom: raw.clutch_from
  };
}

function toPublicService(service: PrivateService): PublicService {
  return {
    id: service.id,
    name: service.name,
    slug: service.slug,
    site: service.site,
    serviceTypes: service.serviceTypes,
    verdict: service.verdict,
    shortTag: service.shortTag,
    addresses: service.addresses,
    districts: service.districts,
    coords: service.coords,
    phoneTracking: service.phoneTracking,
    hours: service.hours,
    priceFrom: service.priceFrom,
    priceSortValue: service.priceSortValue,
    warranty: service.warranty,
    evacuator: service.evacuator,
    evacuatorNote: service.evacuatorNote,
    weekend: service.weekend,
    weekendLabel: service.weekendLabel,
    installments: service.installments,
    installmentsLabel: service.installmentsLabel,
    rating: service.rating,
    specializations: service.specializations,
    pros: service.pros,
    cons: service.cons,
    editorComment: service.editorComment,
    bestFor: service.bestFor,
    quizMatches: service.quizMatches,
    notes: service.notes,
    diagnosticFrom: service.diagnosticFrom,
    replacementFrom: service.replacementFrom,
    mechatronicFrom: service.mechatronicFrom,
    clutchFrom: service.clutchFrom
  };
}

const normalizedServices = (rawServices as RawService[]).map(normalizeService);

export function getServicesByType(serviceType: ServiceType) {
  return normalizedServices.filter((service) => service.serviceTypes.includes(serviceType));
}

export function getPublicServicesByType(serviceType: ServiceType) {
  return getServicesByType(serviceType).map(toPublicService);
}
