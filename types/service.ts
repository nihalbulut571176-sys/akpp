export type Coordinates = {
  lat: number;
  lng: number;
};

export type QuizScenario =
  | "stuck"
  | "budget"
  | "evacuator"
  | "specialized"
  | "nearest";

export type Service = {
  id: string;
  name: string;
  slug: string;
  site: string;
  verdict: string;
  shortTag: string;
  addresses: string[];
  districts: string[];
  coords: Coordinates[];
  phoneTracking: string;
  phoneReal: string;
  hours: string;
  priceFrom: string;
  priceSortValue: number;
  warranty: string;
  evacuator: boolean;
  weekend: boolean;
  installments: boolean;
  rating: number;
  ratingSourceUrl?: string;
  ratingSourceLabel?: string;
  specializations: string[];
  pros: string[];
  cons: string[];
  editorComment: string;
  bestFor: string[];
  quizMatches: QuizScenario[];
  notes?: string[];
};
