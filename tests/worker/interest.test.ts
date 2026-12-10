import { createScheduledController, type D1Migration } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import { beforeEach, describe, expect, it } from "vitest";
import type { InterestList, VenueReport } from "../../src/shared/api-types";
import { romeDay } from "../../src/worker/lib/day";
import worker from "../../src/worker/index";
import { accessJwt, ORIGIN } from "./access-jwt";

// Interest in each public bar for the admin (SPEC 1.21, ADR 0054): MI-01…MI-04.
const CELL = "u0nd9";
const VESTA = "n10013246997"; // fixture cell u0nd9
const BISTROT = "n10081337586";
const { TEST_MIGRATIONS } = env as unknown as { TEST_MIGRATIONS: D1Migration[] };

let requests = 0;
const nextIp = () => {
  requests += 1;
  return `10.${String(Math.floor(requests / 250) % 250)}.${String(requests % 250)}.7`;
};
const beacon = (events: unknown[], ip = nextIp()) =>
  exports.default.fetch(`${ORIGIN}/api/events`, {
    method: "POST",
    headers: { Origin: ORIGIN, "Content-Type": "text/plain;charset=UTF-8", "CF-Connecting-IP": ip },
    body: JSON.stringify({ events }),
  });
const admin = async (path: string, jwt: string | null = null) =>
  exports.default.fetch(`${ORIGIN}/api/admin/${path}`, {
    headers: {
      "CF-Connecting-IP": nextIp(),
      ...(jwt === null ? {} : { "Cf-Access-Jwt-Assertion": jwt }),
    },
  });
const daily = async () =>
  (
    await env.DB.prepare(
      "SELECT venue_key, cell, views, directions, from_search, from_link FROM venue_daily ORDER BY venue_key",
    ).all()
  ).results;
const dayBefore = (days: number) =>
  new Date(Date.parse(`${romeDay()}T12:00:00Z`) - days * 86_400_000).toISOString().slice(0, 10);

beforeEach(async () => {
  await env.DB.batch(
    [
      "venue_daily",
      "metrics_daily",
      "dedup",
      "counters",
      "venues_hidden",
      "venues_user",
      "venues_verified",
      "prices_current",
      "price_obs",
    ].map((t) => env.DB.prepare(`DELETE FROM ${t}`)),
  );
});

describe("counting the interest in a bar (MI-01)", () => {
  it("counts an opening, its origin and «Indicazioni» per bar, without the key in metrics_daily", async () => {
    const response = await beacon([
      { e: "venue_viewed", p: { venue: VESTA, cell: CELL, from: "search" } },
      { e: "directions", p: { venue: VESTA, cell: CELL } },
      { e: "venue_viewed", p: { venue: BISTROT, cell: CELL, from: "link" } },
    ]);
    expect(response.status).toBe(204);
    expect(await daily()).toEqual([
      { venue_key: VESTA, cell: CELL, views: 1, directions: 1, from_search: 1, from_link: 0 },
      { venue_key: BISTROT, cell: CELL, views: 1, directions: 0, from_search: 0, from_link: 1 },
    ]);
    const props = (
      await env.DB.prepare("SELECT event, prop, n FROM metrics_daily ORDER BY event").all()
    ).results;
    expect(props).toEqual([
      { event: "directions", prop: "-", n: 1 },
      { event: "venue_viewed", prop: "-", n: 2 },
    ]);
    expect(JSON.stringify(props)).not.toContain(CELL);
  });

  it("the address is kept only as a day-salted HMAC in dedup, never in venue_daily", async () => {
    const ip = "198.51.100.77";
    await beacon([{ e: "venue_viewed", p: { venue: VESTA, cell: CELL } }], ip);
    const rows = (
      await env.DB.prepare("SELECT k, day FROM dedup").all<{ k: string; day: string }>()
    ).results;
    expect(rows).toHaveLength(1);
    expect(rows[0]?.k).toMatch(/^[0-9a-f]{32}$/);
    expect(rows[0]?.day).toBe(romeDay());
    const all = JSON.stringify([rows, await daily()]);
    expect(all).not.toContain(ip);
    expect(all).not.toContain("198.51.100");
  });

  it("one address counts once per bar, kind and day; another address counts again", async () => {
    const same = "198.51.100.40";
    const open = [{ e: "venue_viewed", p: { venue: VESTA, cell: CELL } }];
    await beacon(open, same);
    await beacon(open, same);
    await beacon([...open, ...open], nextIp());
    await beacon([{ e: "directions", p: { venue: VESTA, cell: CELL } }], same);
    await beacon([{ e: "directions", p: { venue: VESTA, cell: CELL } }], same);
    expect(await daily()).toEqual([
      { venue_key: VESTA, cell: CELL, views: 2, directions: 1, from_search: 0, from_link: 0 },
    ]);
  });

  it("does not count a bar that is not in that cell, an invented key, a hidden or unapproved bar", async () => {
    const pending = await env.DB.prepare(
      "INSERT INTO venues_user (name, kind, lat, lon, cell, status) VALUES ('Bar Nuovo', 1, 45.47, 9.18, ?1, 'pending') RETURNING id",
    )
      .bind(CELL)
      .first<{ id: number }>();
    await env.DB.prepare(
      "INSERT INTO venues_hidden (venue_key, cell, name, day) VALUES (?1, ?2, 'Bistrot Italia', '2026-10-01')",
    )
      .bind(BISTROT, CELL)
      .run();
    for (const p of [
      { venue: VESTA, cell: "u0nd8" },
      { venue: "n999999999", cell: CELL },
      { venue: BISTROT, cell: CELL },
      { venue: `u${String(pending?.id)}`, cell: CELL },
    ])
      expect((await beacon([{ e: "venue_viewed", p }])).status).toBe(204);
    expect(await daily()).toEqual([]);
  });

  it("refuses with 400 a bar property where it does not belong", async () => {
    for (const events of [
      [{ e: "directions" }],
      [{ e: "directions", p: { venue: VESTA } }],
      [{ e: "directions", p: { venue: VESTA, cell: CELL, from: "search" } }],
      [{ e: "venue_viewed", p: { cell: CELL } }],
      [{ e: "venue_viewed", p: { venue: VESTA, cell: "aaaaa" } }],
      [{ e: "venue_viewed", p: { venue: VESTA, cell: CELL, from: "map" } }],
      [{ e: "app_open", p: { from: "link" } }],
      [{ e: "venue_viewed", p: { from: "search" } }],
      [{ e: "price_added", p: { cell: CELL } }],
    ])
      expect((await beacon(events)).status, JSON.stringify(events)).toBe(400);
    expect(await daily()).toEqual([]);
  });

  it("stores no identifier: only day, bar, cell and sums (MI-04)", async () => {
    await beacon([{ e: "venue_viewed", p: { venue: VESTA, cell: CELL } }], "198.51.100.77");
    const cols = (
      await env.DB.prepare("PRAGMA table_info(venue_daily)").all<{ name: string }>()
    ).results.map((c) => c.name);
    expect(cols).toEqual([
      "day",
      "venue_key",
      "cell",
      "views",
      "directions",
      "from_search",
      "from_link",
    ]);
    expect(JSON.stringify(await daily())).not.toContain("198.51.100.77");
  });

  it("the nightly cleanup keeps 400 days", async () => {
    await env.DB.prepare(
      "INSERT INTO venue_daily (day, venue_key, cell, views) VALUES (?1, 'n1', ?3, 1), (?2, 'n2', ?3, 1)",
    )
      .bind(dayBefore(400), dayBefore(401), CELL)
      .run();
    await worker.scheduled(createScheduledController(), env);
    expect((await daily()).map((r) => r.venue_key)).toEqual(["n1"]);
  });

  it("migration 0019 keeps the openings of the verified bars counted until now", async () => {
    const migration = TEST_MIGRATIONS.find((m) => m.name.startsWith("0019"));
    const copy = migration?.queries.find((q) => q.includes("INSERT INTO venue_daily"));
    expect(copy).toBeDefined();
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO venues_verified (venue_key, cell, name, hours) VALUES (?1, ?2, 'Vesta', '[[],[],[],[],[],[],[]]')",
      ).bind(VESTA, CELL),
      env.DB.prepare(
        "INSERT INTO metrics_daily (day, event, prop, n) VALUES ('2026-11-01', 'venue_viewed', ?1, 6), ('2026-11-01', 'venue_viewed', 'venue:n42', 3), ('2026-11-01', 'venue_viewed', '-', 9)",
      ).bind(`venue:${VESTA}`),
    ]);
    await env.DB.prepare(copy ?? "").run();
    expect(await daily()).toEqual([
      { venue_key: VESTA, cell: CELL, views: 6, directions: 0, from_search: 0, from_link: 0 },
    ]);
  });
});

describe("admin: bars most opened (MI-02)", () => {
  it("answers 403 without a valid Access JWT", async () => {
    expect((await admin("interest")).status).toBe(403);
    expect((await admin(`venue/${VESTA}`)).status).toBe(403);
  });

  it("lists the public bars by openings, with the period and the bars that have a price", async () => {
    await env.DB.batch([
      env.DB.prepare(
        `INSERT INTO venue_daily (day, venue_key, cell, views, directions, from_search, from_link)
         VALUES (?1, ?3, ?5, 2, 1, 1, 0), (?2, ?3, ?5, 3, 0, 0, 1), (?1, ?4, ?5, 9, 2, 0, 0),
                (?6, 'n42', ?5, 50, 0, 0, 0)`,
      ).bind(romeDay(), dayBefore(40), VESTA, BISTROT, CELL, dayBefore(100)),
      env.DB.prepare(
        "INSERT INTO prices_current (venue_key, drink, hh, cell, city, price_cents, observed_on, confirmations, status, source) VALUES (?1, 'spritz', 0, ?2, NULL, 700, '2026-11-01', 0, 'active', 'manual')",
      ).bind(BISTROT, CELL),
    ]);
    const jwt = await accessJwt();
    const res30 = await admin("interest", jwt);
    expect(res30.status).toBe(200);
    expect(res30.headers.get("Cache-Control")).toBe("no-store");
    const list30 = await res30.json<InterestList>();
    expect(list30.since).toBe(dayBefore(29));
    expect(list30.rows).toEqual([
      [BISTROT, CELL, 9, 2, 0, 0],
      [VESTA, CELL, 2, 1, 1, 0],
    ]);
    expect(list30.priced).toEqual([BISTROT]);
    const list90 = await (await admin("interest?days=90", jwt)).json<InterestList>();
    expect(list90.rows[1]).toEqual([VESTA, CELL, 5, 1, 1, 1]);
    expect((await admin("interest?days=7", jwt)).status).toBe(400);
  });

  it("leaves out a bar the admin has hidden since", async () => {
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO venue_daily (day, venue_key, cell, views) VALUES (?1, ?2, ?3, 4)",
      ).bind(romeDay(), VESTA, CELL),
      env.DB.prepare(
        "INSERT INTO venues_hidden (venue_key, cell, name, day) VALUES (?1, ?2, 'Vesta', '2026-10-01')",
      ).bind(VESTA, CELL),
    ]);
    const list = await (await admin("interest", await accessJwt())).json<InterestList>();
    expect(list.rows).toEqual([]);
  });
});

describe("admin: at most 300 bars in the list (MI-02)", () => {
  it("keeps the 300 most opened bars and leaves out the rest", async () => {
    const values = Array.from(
      { length: 305 },
      (_, i) => `(?1, 'n${String(900000 + i)}', ?2, ${String(i + 1)}, 0, 0, 0)`,
    );
    await env.DB.prepare(
      `INSERT INTO venue_daily (day, venue_key, cell, views, directions, from_search, from_link) VALUES ${values.join(", ")}`,
    )
      .bind(romeDay(), CELL)
      .run();
    const list = await (await admin("interest", await accessJwt())).json<InterestList>();
    expect(list.rows).toHaveLength(300);
    expect(list.rows[0]?.[2]).toBe(305);
    expect(list.rows.at(-1)?.[2]).toBe(6);
  });
});

describe("admin: report of one bar (MI-03)", () => {
  it("gives the months, the last 30 days against the 30 before, and the prices entered", async () => {
    const today = romeDay();
    await env.DB.batch([
      env.DB.prepare(
        `INSERT INTO venue_daily (day, venue_key, cell, views, directions, from_search, from_link)
         VALUES (?1, ?4, ?5, 3, 1, 1, 1), (?2, ?4, ?5, 2, 0, 1, 0), (?3, ?4, ?5, 5, 2, 0, 0)`,
      ).bind(today, dayBefore(45), dayBefore(200), VESTA, CELL),
      env.DB.prepare(
        "INSERT INTO price_obs (venue_key, drink, hh, price_cents, observed_on, source, status) VALUES (?1, 'spritz', 0, 700, ?2, 'manual', 'active'), (?1, 'negroni', 0, 900, ?3, 'manual', 'active')",
      ).bind(VESTA, today, dayBefore(120)),
    ]);
    const response = await admin(`venue/${VESTA}`, await accessJwt());
    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    const report = await response.json<VenueReport>();
    expect(report.last30).toEqual([3, 1, 1, 1]);
    expect(report.previous30).toEqual([2, 0, 1, 0]);
    expect(report.first).toBe(dayBefore(200));
    expect(report.entered).toBe(2);
    expect(report.entered90).toBe(1);
    expect(report.months.map((m) => m[0])).toEqual(
      [...new Set([today, dayBefore(45), dayBefore(200)].map((d) => d.slice(0, 7)))]
        .sort()
        .reverse(),
    );
    expect(report.months.reduce((t, m) => t + m[1], 0)).toBe(10);
  });

  it("a bar without data answers zeros, and a malformed key 400", async () => {
    const jwt = await accessJwt();
    const report = await (await admin(`venue/${BISTROT}`, jwt)).json<VenueReport>();
    expect(report).toEqual({
      months: [],
      last30: [0, 0, 0, 0],
      previous30: [0, 0, 0, 0],
      first: null,
      entered: 0,
      entered90: 0,
    });
    expect((await admin("venue/x1", jwt)).status).toBe(400);
  });
});
