import type { EmpireRouteKind } from '../types';

export const EMPIRE_ROUTE_COLORS: Record<EmpireRouteKind, [number, number, number]> = {
  conquest: [218, 91, 82],
  administration: [234, 164, 71],
  trade_exchange: [58, 181, 174],
  religion_language: [160, 119, 211],
  coerced_movement: [204, 105, 145],
  extraction: [184, 132, 73],
  successor_legacy: [91, 151, 217],
};
