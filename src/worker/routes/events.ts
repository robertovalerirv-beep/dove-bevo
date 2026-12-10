// POST /api/events — anonymous counters only (SPEC 12, D-06). No session and no JSON content type,
// because sendBeacon sends text/plain; Origin, rate limit, a 2 KB body and a closed schema protect it.
import { Hono } from "hono";
import { z } from "zod";
import { findDrink } from "../../shared/catalog";
import {
  DAY_BUCKETS,
  EVENT_NAMES,
  EVENTS_BODY_LIMIT,
  MAX_EVENTS,
  VIEW_SOURCES,
} from "../../shared/events";
import { CELL_PATTERN } from "../../shared/venue";
import { romeDay } from "../lib/day";
import {
  addInterest,
  addMetrics,
  claimMany,
  releaseClaims,
  verifiedCells,
  type InterestAdd,
} from "../lib/db";
import { ApiError } from "../lib/errors";
import { readBody } from "../lib/guards";
import { hmacHex } from "../lib/hmac";
import { publicVenueName } from "../lib/venues";
import { clientIp, consumeEventQuota } from "../lib/quota";
import type { AppEnv } from "../types";
import { VenueKey } from "./venues";

const Props = z.strictObject({
  day_bucket: z.enum(DAY_BUCKETS).optional(),
  source: z.literal("manual").optional(),
  drink: z
    .string()
    .max(32)
    .refine((d) => findDrink(d) !== undefined)
    .optional(),
  /** Only on venue_viewed and directions (SPEC 1.21): counted per bar in venue_daily, never here. */
  venue: VenueKey.optional(),
  cell: z.string().regex(CELL_PATTERN).optional(),
  from: z.enum(VIEW_SOURCES).optional(),
});
const Body = z.strictObject({
  events: z
    .array(z.strictObject({ e: z.enum(EVENT_NAMES), p: Props.optional() }))
    .min(1)
    .max(MAX_EVENTS),
});

/** Props that name a bar: they go to venue_daily, never to metrics_daily. */
const BAR_PROPS = new Set(["venue", "cell", "from"]);

export const events = new Hono<AppEnv>();

events.post("/", async (c) => {
  const bytes = await readBody(c, EVENTS_BODY_LIMIT);
  let data: unknown;
  try {
    data = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    throw new ApiError("bad_request");
  }
  const parsed = Body.safeParse(data);
  if (!parsed.success) throw new ApiError("bad_request");
  for (const { e, p } of parsed.data.events) {
    const barEvent = e === "venue_viewed" || e === "directions";
    if ((p?.venue || p?.cell) && !barEvent) throw new ApiError("bad_request");
    if (p?.cell && !p.venue) throw new ApiError("bad_request");
    if (p?.from && (e !== "venue_viewed" || !p.venue)) throw new ApiError("bad_request");
    if (e === "directions" && !(p?.venue && p.cell)) throw new ApiError("bad_request");
  }
  // Only a valid body counts against the day's cap; a refused one costs nothing.
  const ip = clientIp(c.req.raw);
  await consumeEventQuota(c.env, ip, parsed.data.events.length);
  const day = romeDay();

  // Interest per bar (SPEC 1.21, ADR 0054). An app built before it sends the key of a verified bar
  // without its cell: the cell is the one the admin saved.
  const keyed = parsed.data.events.flatMap(({ e, p }) =>
    p?.venue ? [{ e, venue: p.venue, cell: p.cell, from: p.from }] : [],
  );
  const known = await verifiedCells(c.env.DB, [
    ...new Set(keyed.filter((k) => !k.cell).map((k) => k.venue)),
  ]);
  // Counted only for a bar the map shows in that cell, so nobody can fill venue_daily with invented
  // keys; one read of the static file or of D1 per bar of the beacon.
  const isPublic = new Map<string, boolean>();
  const counted: { e: string; venue: string; cell: string; from?: string }[] = [];
  for (const k of keyed) {
    const cell = k.cell ?? known.get(k.venue);
    if (!cell) continue;
    const id = `${k.venue}|${cell}`;
    if (!isPublic.has(id)) isPublic.set(id, (await publicVenueName(c.env, k.venue, cell)) !== null);
    if (isPublic.get(id)) counted.push({ ...k, cell });
  }
  // Each address counts once per bar, kind and day: a day-salted HMAC in dedup, gone within 48 h.
  const claims = await Promise.all(
    counted.map((k) => hmacHex(c.env.HASH_KEY, [day, "interest", k.e, ip, k.venue])),
  );
  const fresh = await claimMany(c.env.DB, [...new Set(claims)], day);
  const isNew = new Map([...new Set(claims)].map((key, i) => [key, fresh[i] ?? false]));
  const bars = new Map<string, InterestAdd>();
  counted.forEach((k, i) => {
    const claim = claims[i] ?? "";
    if (!isNew.get(claim)) return;
    isNew.set(claim, false); // twice in one beacon: once
    const row = bars.get(k.venue) ?? {
      key: k.venue,
      cell: k.cell,
      views: 0,
      directions: 0,
      search: 0,
      link: 0,
    };
    if (k.e === "directions") row.directions += 1;
    else {
      row.views += 1;
      if (k.from === "search") row.search += 1;
      if (k.from === "link") row.link += 1;
    }
    bars.set(k.venue, row);
  });

  const counts = new Map<string, number>();
  const add = (event: string, prop: string) =>
    counts.set(`${event}\u0000${prop}`, (counts.get(`${event}\u0000${prop}`) ?? 0) + 1);
  for (const { e, p } of parsed.data.events) {
    const props = Object.entries(p ?? {}).filter(([key]) => !BAR_PROPS.has(key));
    if (props.length === 0) add(e, "-");
    for (const [key, value] of props) add(e, `${key}:${value}`);
  }
  // Share of visits with a contribution: one per beacon that holds a price_added (SPEC 12).
  if (parsed.data.events.some((ev) => ev.e === "price_added")) add("visit_contributed", "-");

  await addMetrics(
    c.env.DB,
    day,
    [...counts].map(([k, n]) => {
      const [event = "", prop = "-"] = k.split("\u0000");
      return { event, prop, n };
    }),
  );
  try {
    await addInterest(c.env.DB, day, [...bars.values()]);
  } catch (error) {
    // The openings were not written: give the claims back, or this address could not count them today.
    await releaseClaims(
      c.env.DB,
      [...new Set(claims)].filter((_, i) => fresh[i]),
    );
    throw error;
  }
  return c.body(null, 204);
});
