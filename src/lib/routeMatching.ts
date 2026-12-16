import { ROUTES } from "../data/routes";
import type { City, RouteTheme, TravelRoute } from "../types/travel";

export function getCities(): City[] {
  const set = new Set<City>();
  for (const r of ROUTES) {
    set.add(r.from);
    set.add(r.to);
  }
  // keep a friendly order
  const order: City[] = ["Минск", "Брест", "Гродно", "Витебск", "Гомель", "Могилёв", "Полоцк", "Несвиж", "Мир"];
  return order.filter((c) => set.has(c));
}

export function getThemes(): RouteTheme[] {
  return ["замки", "природа", "история", "микс"];
}

export function findRoute(params: { from: City; to: City; theme: RouteTheme }): TravelRoute | undefined {
  const exact = ROUTES.find((r) => r.from === params.from && r.to === params.to && r.theme === params.theme);
  if (exact) return exact;
  return ROUTES.find((r) => r.from === params.from && r.to === params.to);
}

export function getRouteById(id: string): TravelRoute | undefined {
  return ROUTES.find((r) => r.id === id);
}
