export type Coordinates = {
  lat: number;
  lng: number;
};

export type ServiceType = "akpp" | "cvt" | "mkpp" | "dsg";

export type QuizScenario =
  | "stuck"
  | "budget"
  | "evacuator"
  | "specialized"
  | "nearest";

export type RawService = {
  id: string;
  name: string;
  slug: string;
  site: string;
  service_types: ServiceType[];
  verdict: string;
  short_tag: string;
  addresses: string[];
  districts: string[];
  coords: Coordinates[];
  phone_tracking: string;
  phone_real: string;
  hours: string;
  price_from: string;
  price_sort_value: number;
  warranty: string;
  evacuator: boolean;
  evacuator_note?: string;
  weekend: boolean;
  weekend_label?: string;
  installments: boolean;
  installments_label?: string;
  rating: number;
  specializations: string[];
  pros: string[];
  cons: string[];
  editor_comment: string;
  best_for: string[];
  quiz_matches: QuizScenario[];
  notes?: string[];
  diagnostic_from?: string;
  replacement_from?: string;
  mechatronic_from?: string;
  clutch_from?: string;
};

export type PublicService = {
  id: string;
  name: string;
  slug: string;
  site: string;
  serviceTypes: ServiceType[];
  verdict: string;
  shortTag: string;
  addresses: string[];
  districts: string[];
  coords: Coordinates[];
  phoneTracking: string;
  hours: string;
  priceFrom: string;
  priceSortValue: number;
  warranty: string;
  evacuator: boolean;
  evacuatorNote?: string;
  weekend: boolean;
  weekendLabel?: string;
  installments: boolean;
  installmentsLabel?: string;
  rating: number;
  specializations: string[];
  pros: string[];
  cons: string[];
  editorComment: string;
  bestFor: string[];
  quizMatches: QuizScenario[];
  notes?: string[];
  diagnosticFrom?: string;
  replacementFrom?: string;
  mechatronicFrom?: string;
  clutchFrom?: string;
};

export type PrivateService = PublicService & {
  phoneReal: string;
};
