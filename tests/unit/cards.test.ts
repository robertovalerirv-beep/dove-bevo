import { describe, expect, it as test } from "vitest";
import type { PriceRow } from "../../src/shared/api-types";
import { cardBars, CARDS_MAX, rulerAt } from "../../src/app/lib/cards";

// MP-02, MP-05 (SPEC 1.25, D-39): which bars become cards and in which order; the ruler of the zone.

const VIEW = { south: 45, north: 46, west: 9, east: 10 };
const bar = (
  key: string,
  prices: [string, 0 | 1, number, string, (0 | 1)?][],
  at = [45.5, 9.5],
) => ({
  key,
  name: `Bar ${key}`,
  lat: at[0] ?? 0,
  lon: at[1] ?? 0,
  verified: false,
  prices: prices.map(([drink, hh, cents, day, q = 0]): PriceRow => [
    key,
    drink,
    hh,
    cents,
    day,
    0,
    q,
  ]),
});
const keys = (list: { venue: { key: string } }[]) => list.map((c) => c.venue.key);

describe("cardBars", () => {
  test("only bars of the view with a price of the chosen drinks, cheapest first", () => {
    const list = cardBars(
      [
        bar("a", [["spritz", 0, 900, "2026-12-01"]]),
        bar("b", [["spritz", 0, 600, "2026-12-01"]]),
        bar("none", []),
        bar("other", [["negroni", 0, 500, "2026-12-01"]]),
        bar("review", [["spritz", 0, 100, "2026-12-01", 1]]),
        bar("far", [["spritz", 0, 300, "2026-12-01"]], [47, 9.5]),
      ],
      VIEW,
      ["spritz"],
      null,
    );
    expect(keys(list)).toEqual(["b", "a"]);
  });

  test("the same price: the most recent first; a verified bar has no precedence", () => {
    const list = cardBars(
      [
        { ...bar("verified", [["spritz", 0, 800, "2026-12-20"]]), verified: true },
        bar("old", [["spritz", 0, 700, "2026-11-01"]]),
        bar("new", [["spritz", 0, 700, "2026-12-01"]]),
      ],
      VIEW,
      ["spritz"],
      null,
    );
    expect(keys(list)).toEqual(["new", "old", "verified"]);
  });

  test("at most twenty, the chosen one among them wherever it is", () => {
    const many = Array.from({ length: 30 }, (_, i) =>
      bar(String(i), [["spritz", 0, 500 + i, "2026-12-01"]]),
    );
    expect(cardBars(many, VIEW, ["spritz"], null)).toHaveLength(CARDS_MAX);
    const withChosen = keys(cardBars(many, VIEW, ["spritz"], "28"));
    expect(withChosen).toHaveLength(CARDS_MAX);
    expect(withChosen.at(-1)).toBe("28");
  });

  test("with more drinks the cheapest of them decides", () => {
    const list = cardBars(
      [
        bar("a", [
          ["spritz", 0, 900, "2026-12-01"],
          ["water", 0, 100, "2026-12-01"],
        ]),
        bar("b", [["spritz", 0, 600, "2026-12-01"]]),
      ],
      VIEW,
      ["spritz", "water"],
      null,
    );
    expect(list.map((c) => c.row[3])).toEqual([100, 600]);
  });
});

describe("rulerAt", () => {
  test("from the cheapest to the dearest, never past the ends", () => {
    const range = { min: 400, max: 900 };
    expect(rulerAt(400, range)).toBe(0);
    expect(rulerAt(650, range)).toBe(0.5);
    expect(rulerAt(100, range)).toBe(0);
    expect(rulerAt(5000, range)).toBe(1);
  });
  test("one price for the whole zone sits in the middle", () => {
    expect(rulerAt(500, { min: 500, max: 500 })).toBe(0.5);
  });
});
