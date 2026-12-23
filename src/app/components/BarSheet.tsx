import { useEffect, useId, useState } from "preact/hooks";
import type { PriceRow, VenuePrices } from "../../shared/api-types";
import { SEO_CITIES } from "../../shared/config";
import { distanceMeters, searchKey } from "../../shared/venue";
import { it } from "../i18n/lang";
import { bestPrice, loadCell, loadVenuePrices, ServiceBusy, type Venue } from "../lib/data";
import { formatDate, formatDistance, formatPrice, todayRome } from "../lib/format";
import { cellMedian, isStale, type Tier } from "../lib/tiers";
import { track } from "../lib/events";
import { directionsUrl } from "../lib/geo";
import { drinkIcon, Icon } from "./Icon";
import { LegalLinks } from "./LegalLinks";
import { Sheet } from "./Sheet";
import { HoursList, VerifiedBadge } from "./Verified";

export interface BarActions {
  /** New count; `counted` is false when this person had already confirmed or is the author. */
  confirm: (row: PriceRow) => Promise<{ count: number; counted: boolean }>;
  changed: (venue: Venue, row: PriceRow) => void;
  report: (venue: Venue, row: PriceRow | null) => void;
  addHere: (venue: Venue) => void;
}

interface Props {
  venueKey: string;
  cell: string;
  actions: BarActions;
  /** The drinks chosen on the map come first on the receipt. */
  focus: readonly string[];
  /** Tier of a price against its cell median (D-12), from the prices already loaded. */
  tier: (row: PriceRow) => Tier;
  /** The cell median of the row's drink and band, when known: why a price is in review (D-10). */
  median: (row: PriceRow) => number | null;
  /** The row just saved here (`drink|hh`): it is lit once, and the page does not slide in again. */
  fresh?: string;
  onVenue: (venue: Venue) => void;
  /** Another bar chosen from «Altri bar con un prezzo in zona» (ADR 0057). */
  onNearby: (venue: Venue) => void;
  /** A bar that is gone is no dead end: a new search (with the text typed before, if any). */
  onSearch?: () => void;
  onClose: () => void;
}

/** Rows visible on the receipt before "Vedi tutti" (brand, Scontrino). */
const VISIBLE_ROWS = 5;
/** Bars linked under «Altri bar con un prezzo in zona», the nearest first. */
const NEARBY_ROWS = 5;

const GLYPH = { affare: "↓", giusto: "=", salato: "↑" } as const;

const rowId = (row: PriceRow) => `${row[1]}|${String(row[2])}`;

// Prices this tab has already confirmed: the button stays "Confermato" across reloads of the
// visit. Kept only in this tab (sessionStorage), never sent anywhere.
const CONFIRMED_KEY = "dovebevo-confirmed";
function confirmedHere(): Set<string> {
  try {
    return new Set(JSON.parse(sessionStorage.getItem(CONFIRMED_KEY) ?? "[]") as string[]);
  } catch {
    return new Set();
  }
}
function rememberConfirmed(id: string, counted: boolean) {
  try {
    const all = confirmedHere();
    all.add(`${id}|${counted ? "1" : "0"}`);
    sessionStorage.setItem(CONFIRMED_KEY, JSON.stringify([...all].slice(-200)));
  } catch {
    // Private mode or storage off: the server still counts once.
  }
}

function PriceItem({
  row,
  venue,
  actions,
  inReview,
  tier,
  median = null,
  fresh = false,
}: {
  row: PriceRow;
  venue: Venue;
  actions: BarActions;
  inReview: boolean;
  tier: Tier;
  median?: number | null;
  fresh?: boolean;
}) {
  const [, drink, hh, cents, day, confirmations] = row;
  const id = `${row[0]}|${rowId(row)}|${String(cents)}`;
  const [count, setCount] = useState(confirmations);
  const [state, setState] = useState<"idle" | "busy" | "done" | "already" | "failed">(() => {
    const seen = confirmedHere();
    return seen.has(`${id}|1`) ? "done" : seen.has(`${id}|0`) ? "already" : "idle";
  });
  const [open, setOpen] = useState(false);
  const moreId = useId();
  const settled = state === "done" || state === "already";
  const name = [it.drinks[drink] ?? drink, hh ? it.bar.happyHour : ""].filter(Boolean).join(" ");

  async function confirm() {
    if (state === "busy" || state === "done" || state === "already") return;
    setState("busy");
    try {
      const result = await actions.confirm(row);
      setCount(result.count);
      rememberConfirmed(id, result.counted);
      setState(result.counted ? "done" : "already");
    } catch {
      setState("failed");
    }
  }

  return (
    <li class={fresh ? "price price--fresh" : "price"}>
      <span class="price__icon">
        <Icon name={drinkIcon(drink)} />
      </span>
      <span class="price__name">{name}</span>
      <span
        class={`price__value price__value--${tier}${isStale(day, todayRome()) ? " price__value--stale" : ""}`}
      >
        {tier !== "neutro" && (
          <>
            <span aria-hidden="true">{GLYPH[tier]} </span>
            <span class="sr-only">{it.map.tiers[tier]}: </span>
          </>
        )}
        {formatPrice(cents)}
      </span>
      <span class="price__meta" aria-live="polite">
        {formatDate(day)} · {it.bar.confirmations(count)}
        {isStale(day, todayRome()) && <span class="price__stale"> · {it.bar.toConfirm}</span>}
      </span>
      {/* The proof of the price in one tap; correcting and reporting are one step away (SPEC 1.25). */}
      <button
        type="button"
        class="btn btn--secondary price__ok"
        title={it.actions.confirm}
        data-done={settled ? "" : undefined}
        // aria-disabled keeps the focus on the button (WCAG 2.4.3); clicks are ignored above.
        aria-disabled={state === "idle" || state === "failed" ? undefined : "true"}
        onClick={() => void confirm()}
      >
        <Icon name="check" />
        <span class="sr-only">
          {state === "done"
            ? it.actions.confirmed
            : state === "already"
              ? it.actions.alreadyConfirmed
              : it.actions.confirm}
        </span>
      </button>
      <span class="price__actions">
        {!inReview && (
          <button
            type="button"
            class="btn btn--ghost price__more"
            aria-expanded={open}
            aria-controls={moreId}
            onClick={() => {
              setOpen(!open);
            }}
          >
            {it.actions.more}
          </button>
        )}
        <span id={moreId} class="price__actions" hidden={!open && !inReview}>
          {!inReview && (
            <button
              type="button"
              class="btn btn--secondary"
              onClick={() => {
                actions.changed(venue, row);
              }}
            >
              {it.actions.changed}
            </button>
          )}
          <button
            type="button"
            class="btn btn--ghost"
            onClick={() => {
              actions.report(venue, row);
            }}
          >
            {it.actions.report}
          </button>
        </span>
      </span>
      {inReview && (
        <span class="hint price__note">
          {it.bar.inReviewWhy(median === null ? null : formatPrice(median))}
        </span>
      )}
      {state === "already" && (
        <span class="hint price__note" role="status">
          {it.actions.alreadyHelp}
        </span>
      )}
      {state === "failed" && (
        <span class="error" role="alert">
          {it.actions.failed}
        </span>
      )}
    </li>
  );
}

/**
 * The nearest bars with a public price, the page of the city and that of all cities (ADR 0057): real links,
 * so a crawler that draws the page goes on from here, and so does who finds this bar too dear.
 */
function Nearby({
  venue,
  venues,
  focus,
  onNearby,
}: {
  venue: Venue;
  venues: readonly Venue[];
  focus: readonly string[];
  onNearby: (venue: Venue) => void;
}) {
  const sorted = venues
    .filter((v) => v.key !== venue.key && !v.pending && v.prices.some((p) => p[6] === 0))
    .map((v) => ({ v, meters: distanceMeters(venue.lat, venue.lon, v.lat, v.lon) }))
    .sort((a, b) => a.meters - b.meters);
  const near = sorted.slice(0, NEARBY_ROWS);
  // A bar proposed by a user has no city of its own: that of the nearest bar that has one.
  const city = venue.city || (sorted.find(({ v }) => v.city)?.v.city ?? "");
  const slug = searchKey(city);
  return (
    <>
      {near.length > 0 && (
        <>
          <h3 class="section-title">{it.bar.nearby}</h3>
          <ul class="rows" aria-label={it.bar.nearby}>
            {near.map(({ v, meters }) => {
              const price = bestPrice(v, focus);
              return (
                <li key={v.key}>
                  <a
                    class="row"
                    tabIndex={0}
                    href={`/bar/${v.key}?c=${v.cell}`}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey) return; // a new tab stays a new tab
                      e.preventDefault();
                      onNearby(v);
                    }}
                  >
                    <span class="row__name">{v.name}</span>
                    {price && (
                      <span class="row__price">
                        {formatPrice(price[3])}
                        {price[2] === 1 && ` ${it.bar.happyHour}`}
                      </span>
                    )}
                    <span class="row__meta">
                      {[price && it.drinks[price[1]], formatDistance(meters)]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </>
      )}
      <nav class="legal-links" aria-label={it.bar.allCities}>
        {slug in SEO_CITIES && (
          <a class="btn btn--ghost" href={`/${slug}`}>
            {it.bar.cityPage(city)}
          </a>
        )}
        <a class="btn btn--ghost" href="/copertura">
          {it.bar.allCities}
        </a>
      </nav>
    </>
  );
}

/** Bar page `/bar/<key>?c=<cell>` (SPEC 7.2). */
export function BarSheet({
  venueKey,
  cell,
  actions,
  focus,
  tier,
  median,
  fresh,
  onVenue,
  onNearby,
  onSearch,
  onClose,
}: Props) {
  const [venue, setVenue] = useState<Venue | null | undefined>(undefined);
  // The bars of this cell, already in memory: the median of «In verifica» also when the page is opened
  // from a link, before the map has loaded the cell (D-10).
  const [cellVenues, setCellVenues] = useState<Venue[]>([]);
  const [prices, setPrices] = useState<VenuePrices | null>(null);
  const [pricesFailed, setPricesFailed] = useState(false);
  const [failed, setFailed] = useState<"busy" | "error" | null>(null);
  const [showAll, setShowAll] = useState(false);
  useEffect(() => {
    void loadCell(cell)
      .then((venues) => {
        // A proposed bar is public only once the admin approved it (ADR 0019): not here by its link.
        setCellVenues(venues);
        const found = venues.find((v) => v.key === venueKey && !v.pending) ?? null;
        setFailed(null);
        setVenue(found);
        if (found) onVenue(found);
      })
      .catch((error: unknown) => {
        setFailed(error instanceof ServiceBusy ? "busy" : "error");
      });
    loadVenuePrices(venueKey)
      .then(setPrices)
      .catch(() => {
        setPricesFailed(true);
      });
  }, [venueKey, cell]);

  // A cell that cannot be read says nothing about the bar: «non è più sulla mappa» is only for a read one.
  if (failed) {
    const text = failed === "busy" ? it.map.busy : it.bar.pricesError;
    return (
      <Sheet title={text} onClose={onClose} step="failed" still={fresh !== undefined}>
        <p class="hint">{text}</p>
      </Sheet>
    );
  }
  if (venue === undefined) {
    return (
      <Sheet title={it.bar.loading} onClose={onClose} step="loading" still={fresh !== undefined}>
        <p class="hint" aria-live="polite">
          {it.bar.loading}
        </p>
      </Sheet>
    );
  }
  if (venue === null) {
    return (
      <Sheet title={it.bar.goneTitle} onClose={onClose} step="missing">
        <p class="hint">{it.bar.notFound}</p>
        {onSearch && (
          <button type="button" class="btn btn--secondary" onClick={onSearch}>
            {it.bar.searchAgain}
          </button>
        )}
      </Sheet>
    );
  }
  const isFocus = (p: PriceRow) => focus.includes(p[1]);
  const active = [...(prices?.p.filter((p) => p[6] === 0) ?? [])].sort(
    (a, b) => Number(isFocus(b)) - Number(isFocus(a)),
  );
  const shown = showAll ? active : active.slice(0, VISIBLE_ROWS);
  const review = prices?.p.filter((p) => p[6] === 1) ?? [];
  return (
    // step: once loaded, the focus moves to the bar's name (WCAG 2.4.3), also after Salva (SPEC 1.20).
    <Sheet title={venue.name} onClose={onClose} bare step="ready" still={fresh !== undefined}>
      <div class="scontrino">
        <div class="scontrino__paper">
          <p class="bar__kind">{[it.kinds[venue.kind], venue.city].filter(Boolean).join(" · ")}</p>
          <h2 class="scontrino__name" tabIndex={-1}>
            {venue.name}
          </h2>
          {venue.verified && (
            <p class="bar__verified">
              <VerifiedBadge />
            </p>
          )}
          {venue.addr && <p class="bar__addr">{venue.addr}</p>}
          {/* The hours of a verified bar come before the prices (SPEC 7.2, D-34). */}
          {venue.verified && prices?.o && <HoursList hours={prices.o} />}
          <h3 class="section-title">{it.bar.prices}</h3>
          {pricesFailed && (
            <p class="hint" role="alert">
              {it.bar.pricesError}
            </p>
          )}
          {prices && active.length === 0 && <p class="hint">{it.bar.noPrices}</p>}
          <ul class="prices">
            {shown.map((row) => (
              <PriceItem
                key={rowId(row)}
                row={row}
                venue={venue}
                actions={actions}
                inReview={false}
                tier={tier(row)}
                fresh={rowId(row) === fresh}
              />
            ))}
          </ul>
          {active.length > VISIBLE_ROWS && (
            <button
              type="button"
              class="btn btn--ghost"
              aria-expanded={showAll}
              onClick={() => {
                setShowAll(!showAll);
              }}
            >
              {showAll ? it.bar.seeLess : it.bar.seeAll(active.length)}
            </button>
          )}
          {active.length > 0 && (
            <p class="scontrino__foot">
              <span>{it.bar.receiptFoot}</span>
              <span>{it.bar.drinkCount(active.length)}</span>
            </p>
          )}
        </div>
        <div class="bar__actions">
          <a
            class="btn btn--secondary"
            tabIndex={0}
            href={directionsUrl(venue.lat, venue.lon)}
            onClick={() => {
              // Counted for the admin, anonymously, once per bar and day (SPEC 1.21).
              track("directions", { venue: venue.key, cell: venue.cell });
            }}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="directions" />
            {it.bar.directions}
          </a>
          <button
            type="button"
            class="btn btn--primary"
            onClick={() => {
              actions.addHere(venue);
            }}
          >
            {it.actions.addHere}
          </button>
        </div>
        {review.length > 0 && (
          <>
            <h3 class="section-title">{it.bar.inReview}</h3>
            <ul class="prices">
              {review.map((row) => (
                <PriceItem
                  key={rowId(row)}
                  row={row}
                  venue={venue}
                  actions={actions}
                  inReview
                  tier="neutro"
                  fresh={rowId(row) === fresh}
                  median={
                    median(row) ?? (row[2] === 0 ? cellMedian(cellVenues, cell, row[1]) : null)
                  }
                />
              ))}
            </ul>
          </>
        )}
        <button
          type="button"
          class="btn btn--ghost"
          onClick={() => {
            actions.report(venue, null);
          }}
        >
          {it.actions.reportBar}
        </button>
        <Nearby venue={venue} venues={cellVenues} focus={focus} onNearby={onNearby} />
        <LegalLinks />
      </div>
    </Sheet>
  );
}
