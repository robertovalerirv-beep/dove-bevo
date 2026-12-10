import { useEffect, useState } from "preact/hooks";
import type { Interest, VenueReport } from "../../shared/api-types";
import { CATALOG, DEFAULT_DRINK } from "../../shared/catalog";
import { CELL_PATTERN, VENUE_KEY_PATTERN } from "../../shared/venue";
import { it } from "../i18n/it";
import { invalidateCell, loadCell, type Venue } from "../lib/data";
import { formatDate, formatPrice, todayRome } from "../lib/format";
import { shownPrice } from "../../shared/prices";
import { compareListRowsByPrice, type ListRow } from "../lib/list-order";
import { cellMedian, cellPrices, isStale, tierOf } from "../lib/tiers";

// /admin/locale/<key>?c=<cell> (SPEC 1.21, ADR 0054): one bar's report for a talk with its manager,
// printable as a PDF. Interest and contributions from the Worker; prices, medians and the place in the
// «Elenco» from the public cell data, computed as the map computes them. The public site is unchanged.

const t = it.admin.report;
const GLYPH = { affare: "↓", giusto: "=", salato: "↑" } as const;
const drinkName = (code: string) => it.drinks[code] ?? code;

/** The bar's place in the «Elenco» of its cell for one drink (SPEC 1.19 order), as it is and if verified. */
function listPlace(
  venues: Venue[],
  key: string,
  drink: string,
): { rank: number; total: number; ifVerified: number } {
  const rows = (verifiedSelf: boolean) =>
    venues
      .filter((v) => !v.pending)
      .map((v): ListRow & { key: string } => {
        const price = shownPrice(v, drink); // the happy-hour price when it is the only one (D-13)
        return {
          key: v.key,
          name: v.name,
          verified: v.verified || (verifiedSelf && v.key === key),
          priced: price !== undefined,
          meters: null,
          cents: price?.[3] ?? null,
        };
      })
      .sort(compareListRowsByPrice);
  const now = rows(false);
  return {
    rank: now.findIndex((r) => r.key === key) + 1,
    total: now.length,
    ifVerified: rows(true).findIndex((r) => r.key === key) + 1,
  };
}

function Figures({ label, now, before }: { label: string; now: Interest; before: Interest }) {
  const names = [t.views, t.fromSearch, t.fromLink, t.directions];
  // Interest is [views, directions, fromSearch, fromLink]: shown in the order a manager reads it.
  const order = [0, 2, 3, 1] as const;
  return (
    <table class="cov__table">
      <caption class="sr-only">{label}</caption>
      <thead>
        <tr>
          <th scope="col">
            <span class="sr-only">{label}</span>
          </th>
          <th scope="col">{t.last30}</th>
          <th scope="col">{t.previous30}</th>
        </tr>
      </thead>
      <tbody>
        {order.map((i, n) => (
          <tr key={i}>
            <th scope="row">{names[n]}</th>
            <td>{now[i]}</td>
            <td>{before[i]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function VenueReportPage() {
  const match = /^\/admin\/locale\/([^/]+)\/?$/.exec(location.pathname);
  const key = match?.[1] ?? "";
  const cell = new URLSearchParams(location.search).get("c") ?? "";
  const valid = VENUE_KEY_PATTERN.test(key) && CELL_PATTERN.test(cell);
  const [report, setReport] = useState<VenueReport | null>(null);
  const [venues, setVenues] = useState<Venue[] | null>(null);
  const [failed, setFailed] = useState(!valid);

  useEffect(() => {
    if (!valid) return;
    invalidateCell(cell); // today's prices, not a copy from earlier in the visit
    void Promise.all([
      fetch(`/api/admin/venue/${encodeURIComponent(key)}`, { cache: "no-store" }).then(
        async (response) => {
          if (!response.ok || !response.headers.get("content-type")?.includes("application/json"))
            throw new Error(String(response.status));
          return (await response.json()) as VenueReport;
        },
      ),
      loadCell(cell),
    ])
      .then(([r, v]) => {
        setReport(r);
        setVenues(v);
      })
      .catch(() => {
        setFailed(true);
      });
  }, []);

  const venue = venues?.find((v) => v.key === key && !v.pending) ?? null;
  const today = todayRome();
  const normal = venue
    ? CATALOG.flatMap((d) => venue.prices.filter((r) => r[1] === d.code && r[6] === 0))
    : [];
  const place = venue && venues ? listPlace(venues, key, DEFAULT_DRINK) : null;
  const othersVerified = venues?.filter((v) => v.verified && v.key !== key).length ?? 0;

  return (
    <main class="admin report">
      <header class="admin__head">
        <h1>{venue?.name ?? it.admin.title}</h1>
        <nav class="admin__nav report__nav" aria-label={it.admin.nav}>
          <a class="btn btn--secondary" href="/admin">
            {t.back}
          </a>
          {venue && report && (
            <button
              type="button"
              class="btn btn--primary"
              onClick={() => {
                window.print();
              }}
            >
              {t.print}
            </button>
          )}
        </nav>
      </header>
      <p class="hint" role="status">
        {!valid
          ? t.invalid
          : failed
            ? t.failed
            : !report || !venues
              ? t.loading
              : !venue
                ? t.notFound
                : ""}
      </p>
      {venue && report && venues && (
        <>
          <p class="report__where">
            {[t.kind[venue.kind], venue.addr, venue.city].filter(Boolean).join(" · ")}
          </p>

          <section aria-labelledby="report-interest">
            <h2 class="section-title" id="report-interest">
              {t.interestTitle}
            </h2>
            <p class="hint">{report.first ? t.since(formatDate(report.first)) : t.noData}</p>
            <Figures label={t.interestTitle} now={report.last30} before={report.previous30} />
            {report.months.length > 0 && (
              <table class="cov__table report__months">
                <caption class="sr-only">{t.monthsLabel}</caption>
                <thead>
                  <tr>
                    <th scope="col">{t.month}</th>
                    <th scope="col">{t.views}</th>
                    <th scope="col">{t.directions}</th>
                    <th scope="col" class="cov__minor">
                      {t.fromSearch}
                    </th>
                    <th scope="col" class="cov__minor">
                      {t.fromLink}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {report.months.map((m) => (
                    <tr key={m[0]}>
                      <th scope="row">{m[0].split("-").reverse().join("/")}</th>
                      <td>{m[1]}</td>
                      <td>{m[2]}</td>
                      <td class="cov__minor">{m[3]}</td>
                      <td class="cov__minor">{m[4]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>

          <section aria-labelledby="report-prices">
            <h2 class="section-title" id="report-prices">
              {t.pricesTitle}
            </h2>
            {normal.length === 0 ? (
              <p class="hint">{t.noPrices}</p>
            ) : (
              <table class="cov__table">
                <caption class="sr-only">{t.pricesLabel}</caption>
                <thead>
                  <tr>
                    <th scope="col">{t.drink}</th>
                    <th scope="col">{t.price}</th>
                    <th scope="col">{t.median}</th>
                    <th scope="col">{t.rank}</th>
                  </tr>
                </thead>
                <tbody>
                  {normal.map((r) => {
                    const median = r[2] === 0 ? cellMedian(venues, cell, r[1]) : null;
                    const tier = tierOf(r[3], median);
                    const zone = r[2] === 0 ? cellPrices(venues, cell, r[1]) : [];
                    return (
                      <tr key={`${r[1]}|${String(r[2])}`}>
                        <th scope="row">
                          {drinkName(r[1])}
                          {r[2] === 1 ? ` · ${t.happyHour}` : ""}
                          {isStale(r[4], today) ? ` · ${t.stale}` : ""}
                        </th>
                        <td>
                          {formatPrice(r[3])}
                          {tier !== "neutro" && ` ${GLYPH[tier]} ${it.map.tiers[tier]}`}
                        </td>
                        <td>
                          {r[2] === 1 ? "" : median === null ? t.fewPrices : formatPrice(median)}
                        </td>
                        <td>
                          {zone.length > 0
                            ? t.rankOf(zone.filter((c) => c < r[3]).length + 1, zone.length)
                            : ""}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </section>

          <section aria-labelledby="report-list">
            <h2 class="section-title" id="report-list">
              {t.listTitle}
            </h2>
            {place && (
              <p>
                {venue.verified
                  ? t.listIsVerified(place.rank)
                  : `${t.listNow(drinkName(DEFAULT_DRINK), place.rank, place.total)} ${t.listVerified(place.ifVerified)}`}
              </p>
            )}
            <p>{t.othersVerified(othersVerified)}</p>
            <p class="hint">{t.listNote}</p>
          </section>

          <section aria-labelledby="report-people">
            <h2 class="section-title" id="report-people">
              {t.peopleTitle}
            </h2>
            <dl class="cov__stats">
              <div>
                <dt>{t.entered}</dt>
                <dd>{report.entered}</dd>
              </div>
              <div>
                <dt>{t.entered90}</dt>
                <dd>{report.entered90}</dd>
              </div>
              <div>
                <dt>{t.confirmations}</dt>
                <dd>{venue.prices.reduce((n, r) => n + r[5], 0)}</dd>
              </div>
              <div>
                <dt>{t.staleCount}</dt>
                <dd>{venue.prices.filter((r) => isStale(r[4], today)).length}</dd>
              </div>
            </dl>
          </section>
          <p class="hint">{t.note}</p>
        </>
      )}
    </main>
  );
}
