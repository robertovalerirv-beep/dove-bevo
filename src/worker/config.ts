// Worker configuration (SPEC 11, 13.3). Values, not logic.
import { DAILY_PRICE_QUOTA } from "../shared/config";

export const QUOTAS = { price: DAILY_PRICE_QUOTA, confirm: 50, venue: 5, report: 20 } as const;
export type QuotaKind = keyof typeof QUOTAS;

/**
 * Events one address may count per day (SPEC 12, D-06). Generous: a shared mobile address must not lose real
 * visits; it only stops one address from drowning the gate metrics (audit 28/10/2026).
 */
export const EVENTS_PER_IP_DAY = 3000;

/** Addition attempts, not voter uniqueness. Undo remains available after either daily budget. */
export const MOBILE_RECOMMENDATION_QUOTAS = { installation: 50, ip: 200 } as const;

/** Proposed bars waiting for the admin: beyond this, proposals are refused politely (SPEC 7.5). */
export const MAX_PENDING_VENUES = 200;
/** Pending proposals waiting in one geohash cell: one actor cannot fill the whole queue there (ADR 0021). */
export const MAX_PENDING_PER_CELL = 15;
/** A rejected proposal blocks the same name at the same spot for this many days. */
export const REJECTION_TRACE_DAYS = 30;

/** Quarantine: more than ±50 % from the cell median, with at least 5 active prices (SPEC 11). */
export const QUARANTINE_MIN_PRICES = 5;
export const QUARANTINE_RATIO = 0.5;

export const MAX_ITEMS = 80;

/** More than 3 distinct reports move a price to review (SPEC 11). */
export const REVIEW_AFTER_REPORTS = 3;
/** counters and dedup keep only today and yesterday: deleted within 48 h (SPEC 14, ADR 0016). */
export const KEEP_DAYS = 1;
/** Daily interest per bar (venue_daily, SPEC 1.21): a year and a month, enough to compare with last season. */
export const VENUE_DAILY_KEEP_DAYS = 400;
/** Bars the admin's interest list returns, most opened first (ADR 0054). */
export const INTEREST_ROWS = 300;

/** Minimum time between two coverage calculations: protects the D1 read quota (ADR 0022). */
export const COVERAGE_MIN_INTERVAL_MS = 10_000;

/** The coverage figures are kept this long between two admin changes: the page asks often, D1 reads are shared (ADR 0025). */
export const COVERAGE_CACHE_MS = 60_000;

/** Cell files one coverage calculation may read: the free plan allows 50 subrequests (ADR 0050). */
export const COVERAGE_CELL_READS = 40;

/** Cities that get a page of their own for search engines (/milano, …), by URL slug (ADR 0025). */
export const SEO_CITIES = {
  milano: "Milano",
  roma: "Roma",
  torino: "Torino",
  bologna: "Bologna",
  firenze: "Firenze",
  napoli: "Napoli",
} as const;
export type SeoCitySlug = keyof typeof SEO_CITIES;

/** Limits on what the SEO pages and the open API expose (ADR 0025). */
export const SEO_LIMITS = {
  /** Bars in a sitemap, in the JSON-LD of one page and linked from a bar page (those of its cell). */
  sitemapUrls: 5000,
  barsPerPage: 30,
  /** Bars linked by a city page and by /copertura (ADR 0053): every bar with a price, for a long while. */
  hubLinks: 2000,
  /** Rows of the open API per page and the highest page. */
  aiPerPage: 100,
  aiMaxPage: 50,
  /** Cell files opened to put names on one page: each is parsed, and a free Worker has ~10 ms of CPU. */
  nameCells: 3,
  /**
   * The same for a city page and for /copertura, built at most once in memSeconds (ADR 0053). Each file
   * is a subrequest and the free plan allows 50; on the live data of 25/11/2026 parsing all the 59 cells
   * with a price (264 KB) takes 2.9 ms in all.
   */
  hubNameCells: 30,
  /** How long a built page lives in the isolate and at the edge, in seconds. */
  memSeconds: 300,
} as const;

/** Prefix of the development placeholder keys at the top level of wrangler.jsonc: never in a deployed Worker (red-team audit 22/10/2026). */
export const PLACEHOLDER_PREFIX = "local-dev-only";
/** Cloudflare's public always-pass Turnstile secret (local and e2e only): its answers carry no action. */
export const TURNSTILE_TEST_SECRET = "1x0000000000000000000000000000000AA";
