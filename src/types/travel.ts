export type City =
  | "Минск"
  | "Брест"
  | "Гродно"
  | "Витебск"
  | "Гомель"
  | "Могилёв"
  | "Полоцк"
  | "Несвиж"
  | "Мир";

export type RouteTheme = "замки" | "природа" | "история" | "микс";
export type TransportMode = "авто" | "автобус" | "поезд";

export type RoutePlace = {
  id: string;
  name: string;
  city: string;
  description: string;
  tip?: string;
};

export type TravelRoute = {
  id: string;
  from: City;
  to: City;
  theme: RouteTheme;
  title: string;
  summary: string;
  durationSuggestionDays: number;
  distanceKm: number;
  transportOptions: TransportMode[];
  stops: RoutePlace[];
};

export type TripDraft = {
  from: City;
  to: City;
  theme: RouteTheme;
  days: number;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  transport: TransportMode;
};

export type TripProject = {
  id: string;
  name: string;
  routeId: string;
  draft: TripDraft;
  checkedStopIds: string[];
  createdAt: string;
  updatedAt: string;
};
