// The cards of the map (SPEC 1.25, D-39): which bars, in which order, and where a price sits between
// the cheapest and the dearest of its zone. Pure, so it is tested without a browser.
import type { PriceRow } from "../../shared/api-types";
import { bestPrice } from "../../shared/prices";

/** At most this many cards: past the cheapest twenty the «Elenco» is the better tool. */
export const CARDS_MAX = 20;

/** What the cards need of a bar (the full `Venue` lives in data.ts, which needs Vite). */
interface Bar {
  key: string;
  name: string;
  lat: number;
  lon: number;
  prices: PriceRow[];
}

interface Bounds {
  south: number;
  north: number;
  west: number;
  east: number;
}

export interface CardBar<V> {
  venue: V;
  row: PriceRow;
}

const inside = (v: Bar, b: Bounds) =>
  v.lat >= b.south && v.lat <= b.north && v.lon >= b.west && v.lon <= b.east;

/**
 * The bars of the view with a price of the chosen drinks, cheapest first (on a tie the most recent
 * price, then the name): price alone decides, a verified bar has no precedence here. `picked` stays
 * in the list even past the twentieth (it takes the last place) or just outside the view, so its card
 * is never pulled away.
 */
export function cardBars<V extends Bar>(
  venues: readonly V[],
  view: Bounds,
  drinks: readonly string[],
  picked: string | null,
): CardBar<V>[] {
  const priced: CardBar<V>[] = [];
  for (const venue of venues) {
    if (venue.key !== picked && !inside(venue, view)) continue;
    const row = bestPrice(venue, drinks);
    if (row) priced.push({ venue, row });
  }
  priced.sort(
    (a, b) =>
      a.row[3] - b.row[3] ||
      b.row[4].localeCompare(a.row[4]) ||
      a.venue.name.localeCompare(b.venue.name, "it"),
  );
  const at = priced.findIndex((c) => c.venue.key === picked);
  const late = at >= CARDS_MAX ? priced.slice(at, at + 1) : [];
  return [...priced.slice(0, CARDS_MAX - late.length), ...late];
}

/** Where a price sits from the cheapest (0) to the dearest (1) of the zone, never past the ends. */
export function rulerAt(cents: number, range: { min: number; max: number }): number {
  if (range.max <= range.min) return 0.5;
  return Math.min(1, Math.max(0, (cents - range.min) / (range.max - range.min)));
}
