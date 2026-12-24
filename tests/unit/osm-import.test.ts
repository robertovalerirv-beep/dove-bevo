import { describe, expect, it } from "vitest";
import { buildDataset, ImportError, type OsmFeature } from "../../scripts/osm-import/osm.ts";
import type { CellFile, Place } from "../../src/shared/api-types";

const point = (id: string, lat: number, lon: number, tags: Record<string, string>): OsmFeature => ({
  type: "Feature",
  id,
  geometry: { type: "Point", coordinates: [lon, lat] },
  properties: tags,
});

// A 0.002° square around (45.4650, 9.1900): centroid (45.465, 9.19).
const square = (id: string, tags: Record<string, string>): OsmFeature => ({
  type: "Feature",
  id,
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [9.189, 45.464],
        [9.191, 45.464],
        [9.191, 45.466],
        [9.189, 45.466],
        [9.189, 45.464],
      ],
    ],
  },
  properties: tags,
});

const milano = point("n10282", 45.4642, 9.19, { place: "city", name: "Milano" });
const sesto = point("n555", 45.5363, 9.2328, { place: "town", name: "Sesto San Giovanni" });
const village = point("n777", 45.47, 9.2, { place: "village", name: "Borgo" });
const features = [
  milano,
  sesto,
  village,
  point("n1", 45.46421, 9.19001, {
    amenity: "bar",
    name: "Bar Duomo",
    "addr:street": "Piazza del Duomo",
    "addr:housenumber": "1",
  }),
  point("n2", 45.4643, 9.1902, { amenity: "pub", name: "The Pub" }),
  point("n3", 45.4644, 9.1903, { amenity: "bar" }), // no name: excluded
  point("n4", 45.4645, 9.1904, { amenity: "restaurant", name: "Trattoria" }), // not a bar
  square("w99", { amenity: "bar", name: "Caffè Area" }),
  point("n6", 45.4646, 9.1905, { amenity: "cafe", name: "Caffè Escluso" }), // cafes are not imported
  { ...square("r42", { amenity: "nightclub", name: "Club" }), id: "r42" },
  point("n5", 41.9028, 12.4964, { amenity: "biergarten", name: "Lontano" }), // > 15 km from places
];

const parse = (files: Map<string, string>, path: string): unknown => {
  const text = files.get(path);
  expect(text, path).toBeDefined();
  return JSON.parse(text ?? "");
};

describe("OSM import (M1-02)", () => {
  const files = buildDataset(features, "20261010");

  it("writes cell files in the D-11 format with correct keys", () => {
    const cell = parse(files, "v/u0nd9.json") as CellFile;
    expect(cell.c).toEqual([[10282, "Milano"]]);
    expect(cell.v).toEqual([
      ["n1", "Bar Duomo", 1, 45.46421, 9.19001, "Piazza del Duomo 1", 0],
      ["n2", "The Pub", 2, 45.4643, 9.1902, "", 0],
      ["r42", "Club", 4, 45.465, 9.19, "", 0],
      ["w99", "Caffè Area", 1, 45.465, 9.19, "", 0],
    ]);
  });

  it("uses -1 when no city or town is within 15 km", () => {
    const rome = [...files.entries()].find(([path]) => path.startsWith("v/sr2"));
    const cell = JSON.parse(rome?.[1] ?? "{}") as CellFile;
    expect(cell.c).toEqual([]);
    expect(cell.v[0]?.[6]).toBe(-1);
  });

  it("lists every bar by cell in bars.json, the same ones as the cell files", () => {
    const listed = parse(files, "bars.json") as Record<string, string[]>;
    expect(listed["u0nd9"]).toEqual(["n1", "n2", "r42", "w99"]);
    const cells = [...files.keys()].filter((path) => path.startsWith("v/"));
    expect(Object.keys(listed).map((cell) => `v/${cell}.json`)).toEqual(cells);
  });

  it("keeps the cafes confirmed by hand, with kind 0, and no other cafe (ADR 0059)", () => {
    const kept = buildDataset(
      [
        milano,
        point("n14110635202", 45.4528077, 9.2009443, { amenity: "cafe", name: "My Home Café" }),
        point("n6539942448", 45.4890164, 9.1873667, { amenity: "cafe", name: "Lucky bar" }),
        square("w211927698", { amenity: "cafe", name: "Special Coffee" }),
        point("n6", 45.4646, 9.1905, { amenity: "cafe", name: "Caffè Escluso" }),
      ],
      "20261010",
    );
    const listed = parse(kept, "bars.json") as Record<string, string[]>;
    expect(listed).toEqual({ u0nd9: ["n14110635202", "w211927698"], u0ndc: ["n6539942448"] });
    const cell = parse(kept, "v/u0ndc.json") as CellFile;
    expect(cell.v).toEqual([["n6539942448", "Lucky bar", 0, 45.48902, 9.18737, "", 0]]);
  });

  it("writes places.json with only cities and towns, by bar count", () => {
    expect(parse(files, "places.json") as Place[]).toEqual([
      [10282, "Milano", 45.4642, 9.19, 4],
      [555, "Sesto San Giovanni", 45.5363, 9.2328, 0],
    ]);
  });

  it("writes the ODbL license file", () => {
    expect(files.get("LICENSE.txt")).toMatch(/OpenStreetMap contributors/);
    expect(files.get("LICENSE.txt")).toMatch(/ODbL/);
  });

  it("fails above the file-count limit", () => {
    expect(() => buildDataset(features, "x", { maxFiles: 2 })).toThrow(ImportError);
  });

  it("fails when a file is larger than the size limit", () => {
    expect(() => buildDataset(features, "x", { maxFileBytes: 100 })).toThrow(/too large/);
  });
});

// SPEC 5.1 (1.14, ADR 0043): an entry that does not validate is skipped and reported; the import
// fails only when more than MAX_SKIPPED (25) entries were skipped, so one OSM edit cannot stop a deploy.
describe("invalid OSM entries are skipped and reported", () => {
  const good = [milano, point("n1", 45.4642, 9.19, { amenity: "bar", name: "Bar Duomo" })];
  const bad = (i: number) =>
    point(`n${String(100 + i)}`, 45.47, 9.2, { amenity: "bar", name: "x".repeat(121) });
  type Skipped = { kind: string; key: string; reason: string };
  const run = (extra: OsmFeature[], limits = {}) => {
    const skipped: Skipped[] = [];
    const files = buildDataset([...good, ...extra], "x", limits, (s: Skipped) => skipped.push(s));
    return { files, skipped };
  };
  const names = (files: Map<string, string>): string[] =>
    [...files]
      .filter(([path]) => path.startsWith("v/"))
      .flatMap(([, text]) => (JSON.parse(text) as CellFile).v.map((v) => v[1]));

  it("skips a name over 120 characters, keeps the others and tells which one", () => {
    const { files, skipped } = run([bad(1)]);
    expect(names(files)).toEqual(["Bar Duomo"]);
    expect(skipped).toHaveLength(1);
    expect(skipped[0]).toMatchObject({ kind: "bar", key: "n101" });
    expect(skipped[0]?.reason).toMatch(/name longer than 120/);
  });

  it("skips a bar outside Italy", () => {
    const paris = point("n9", 48.8566, 2.3522, { amenity: "bar", name: "Paris" });
    const { files, skipped } = run([paris]);
    expect(names(files)).toEqual(["Bar Duomo"]);
    expect(skipped[0]?.reason).toMatch(/outside Italy/);
  });

  it("skips a city or town with an invalid name too", () => {
    const longCity = point("n300", 45.5, 9.3, { place: "town", name: "y".repeat(121) });
    const { files, skipped } = run([longCity]);
    expect(skipped[0]).toMatchObject({ kind: "place", key: "n300" });
    const places = JSON.parse(files.get("places.json") ?? "[]") as Place[];
    expect(places.map((p) => p[1])).toEqual(["Milano"]);
  });

  it("works without a report callback", () => {
    expect(() => buildDataset([...good, bad(1)], "x")).not.toThrow();
  });

  it("accepts exactly 25 skipped entries and fails from the 26th", () => {
    const many = (n: number) => Array.from({ length: n }, (_, i) => bad(i));
    expect(run(many(25)).skipped).toHaveLength(25);
    expect(() => run(many(26))).toThrow(ImportError);
    expect(() => run(many(26))).toThrow(/26 .*skipped.*more than 25/);
  });

  it("takes the threshold from the limits", () => {
    expect(() => run([bad(1), bad(2)], { maxSkipped: 1 })).toThrow(/more than 1/);
    expect(run([bad(1), bad(2)], { maxSkipped: 2 }).skipped).toHaveLength(2);
  });

  it("keeps the other limits blocking (files, size)", () => {
    expect(() => run([bad(1)], { maxFiles: 1 })).toThrow(/files/);
    expect(() => run([bad(1)], { maxFileBytes: 10 })).toThrow(/too large/);
  });
});

describe("osmium area ids", () => {
  it("maps area ids back to the OSM way or relation (a = 2·way, 2·relation + 1)", () => {
    const files = buildDataset(
      [
        milano,
        { ...square("x", { amenity: "bar", name: "Area da via" }), id: "a200" },
        { ...square("x", { amenity: "nightclub", name: "Area da relazione" }), id: "a401" },
      ],
      "20261010",
    );
    const cell = JSON.parse(files.get("v/u0nd9.json") ?? "{}") as CellFile;
    expect(cell.v.map((v) => v[0])).toEqual(["r200", "w100"]);
  });
});
