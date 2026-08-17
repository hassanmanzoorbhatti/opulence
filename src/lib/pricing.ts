import type { VehicleKey } from "./fleet";
import { FLEET } from "./fleet";

// Pricing is hourly. Journey totals are confirmed by the team after a booking
// arrives — we deliberately do not guess distances or quote a fixed fare.

const AIRPORT_KEYWORDS = [
  "airport",
  "man airport",
  "mcr airport",
  "ringway",
  "john lennon",
  "lpl airport",
  "heathrow",
  "gatwick",
  "terminal 1",
  "terminal 2",
  "terminal 3",
];

function normalize(s: string) {
  return " " + s.toLowerCase().trim() + " ";
}

/** Used only to decide whether to show the flight-number field. */
export function isAirport(text: string): boolean {
  if (!text) return false;
  const t = normalize(text);
  return AIRPORT_KEYWORDS.some((k) => t.includes(k));
}

/** Hourly rate (£) for a vehicle. */
export function hourlyRate(vehicleKey: VehicleKey): number {
  return FLEET.find((v) => v.key === vehicleKey)?.from ?? 0;
}
