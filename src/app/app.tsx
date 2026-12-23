import { render } from "preact";
import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import type { Place } from "../shared/api-types";
import { CATALOG, DEFAULT_DRINK, findDrink } from "../shared/catalog";
import { APP_NAME, MIN_ZOOM_CELLS } from "../shared/config";
import { encodeGeohash, visibleCells } from "../shared/geohash";
import type { PriceRow } from "../shared/api-types";
import { CELL_PATTERN, distanceMeters, searchKey, VENUE_KEY_PATTERN } from "../shared/venue";
import { AddPriceSheet, type Draft, type Prefill } from "./components/AddPriceSheet";
import { BarSheet, type BarActions } from "./components/BarSheet";
import { PinPanel } from "./components/PinPanel";
import { ProposeSheet, type Proposal } from "./components/ProposeSheet";
import { ReportSheet, type Reason } from "./components/ReportSheet";
import { Toast } from "./components/Toast";
import { DrinkMenu } from "./components/DrinkMenu";
import { LangMenu } from "./components/LangMenu";
import { Icon } from "./components/Icon";
import { ListSheet } from "./components/ListSheet";
import type { BarCards as BarCardsType } from "./components/BarCards";
import type { Cheap, SearchSheet as SearchSheetType } from "./components/SearchSheet";
import { it } from "./i18n/lang";
import { useLang } from "./lib/use-lang";
import { bestPrice, invalidateCell, loadCell, ServiceBusy, type Venue } from "./lib/data";
import { blockedHelp, locate, positionGranted } from "./lib/locate";
import { postWithSession, SessionError } from "./lib/session";
import { formatPrice, todayRome } from "./lib/format";
import { cardBars } from "./lib/cards";
import { freeOffset, sheetTop } from "./lib/free-area";
import { installMode, promptInstall } from "./lib/install";
import { currentTheme } from "./lib/theme";
import { track } from "./lib/events";
import { addPrices, dayBucket, priceCount } from "./lib/usage";
import { cellMedian, coverage, isStale, tierOf } from "./lib/tiers";
import { holdableTimeout, type HoldableTimer } from "./lib/timer";
import type { MapView, VenueMap } from "./lib/maplibre-map";

/** The topmost open sheet: while a modal sheet is open, everything outside it is inert. */
/**
 * How a searched point is put on the screen: above the open bar page (`abovePage`), with the
 * searched name written there (`label`).
 */
interface Aim {
  abovePage: boolean;
  label?: string;
}

function topLayer(): HTMLElement {
  const open = document.querySelectorAll<HTMLElement>("dialog.sheet[open]");
  return open[open.length - 1] ?? document.body;
}

/** Element living outside Preact's tree, so it can move into whichever sheet is on top. */
function floating(className: string, role?: string): HTMLDivElement {
  const element = document.createElement("div");
  element.className = className;
  if (role) element.setAttribute("role", role);
  return element;
}
/** Read each time: the connection can drop while a price is being sent. */
const isOnline = () => navigator.onLine;

/** Centre of the start view (the Italy picture), used when nothing better is known (D-16). */
const ITALY_CENTER = { lat: 41.85, lon: 12.6 };

/** The cards of the map are the website's (SPEC 1.25, D-39): the native apps' build turns them off. */
const WITH_CARDS = true as boolean;

/** Pin placement: the map must be this close to point at one building. */
const PIN_MIN_ZOOM = 16;
/** The pin must be moved at least this far from where the map started (that may be the device's position). */
const PIN_MIN_MOVE_M = 10;
/** Known bars this close to the pin, with a similar name, are offered as "È uno di questi?". */
const SIMILAR_METERS = 150;
const SIMILAR_MAX = 3;

/** `/?at=lat,lon`: the admin's city rows open the map there (a view only, nothing is sent). */
function parseAt(): [number, number, number] | null {
  const m = /^(-?\d{1,2}(?:\.\d{1,5})?),(-?\d{1,3}(?:\.\d{1,5})?)$/.exec(
    new URLSearchParams(location.search).get("at") ?? "",
  );
  const lat = Number(m?.[1]);
  const lon = Number(m?.[2]);
  return m && lat >= 35 && lat <= 48 && lon >= 6 && lon <= 19 ? [lat, lon, 14] : null;
}

type Route = { name: "map" } | { name: "bar"; key: string; cell: string };

function parseRoute(): Route {
  const match = /^\/bar\/([^/]+)$/.exec(location.pathname);
  const cell = new URLSearchParams(location.search).get("c") ?? "";
  if (match?.[1] && VENUE_KEY_PATTERN.test(match[1]) && CELL_PATTERN.test(cell))
    return { name: "bar", key: match[1], cell };
  return { name: "map" };
}

type CellsState = "idle" | "too-many" | "loading" | "error" | "busy" | "ready";

/** What «Vicino a me» says in the status line: kept as a key, so it follows the language (SPEC 7.11). */
type Notice = "locating" | "denied" | "unavailable" | "timeout";

type Proposing =
  | { step: "form"; name: string }
  | ({
      step: "pin";
      sending: boolean;
      touched: boolean;
      start: { lat: number; lon: number } | null;
    } & Proposal);

interface Props {
  loadMap: () => Promise<typeof import("./lib/maplibre-map")>;
}

export function App({ loadMap }: Props) {
  const lang = useLang(); // the whole page is drawn again when the language changes
  const container = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<VenueMap | null>(null);
  // The map as soon as it exists: handlers of a render that is a moment old still see `map` as null,
  // and a move asked in that window would be stored for a creation that already happened.
  const mapRef = useRef<VenueMap | null>(null);
  // A move asked before the map is ready (fast tap, slow network) is applied when it is.
  const [initialAt] = useState(parseAt);
  const pendingMove = useRef<[number, number, number] | null>(initialAt);
  const pendingAim = useRef<Aim | undefined>(undefined);
  const [ready, setReady] = useState(false);
  const [pricesShown, setPricesShown] = useState<string[]>([]);
  const [marksShown, setMarksShown] = useState(0);
  const [meShown, setMeShown] = useState<{ x: number; y: number } | null>(null);
  const [view, setView] = useState<MapView | null>(null);
  // The view the cards are listed for: only a person moving the map changes it, never a card, or the
  // cards would be sorted again under the finger that swipes them (ADR 0058).
  const [cardView, setCardView] = useState<MapView | null>(null);
  /** The bar chosen by its card or its pin: the crown cork while no bar page is open. */
  const [picked, setPicked] = useState<string | null>(null);
  const [route, setRoute] = useState<Route>(parseRoute);
  const [sheet, setSheet] = useState<"search" | "list" | null>(null);
  const [searchHint, setSearchHint] = useState<"app" | "ios" | "other" | undefined>();
  const [adding, setAdding] = useState<{ prefill: Prefill | null } | null>(null);
  const [addOrigin, setAddOrigin] = useState<{ lat: number; lon: number } | null>(null);
  const [proposing, setProposing] = useState<Proposing | null>(null);
  const [reporting, setReporting] = useState<{ venue: Venue; row: PriceRow | null } | null>(null);
  // `quiet`: read out only, nothing drawn ("Prezzo salvato", SPEC 1.20).
  const [toast, setToast] = useState<{ text: string; quiet?: boolean } | null>(null);
  const viewedBars = useRef(new Set<string>());
  useEffect(() => {
    track("app_open", { day_bucket: dayBucket(todayRome()) });
  }, []);
  const [barVersion, setBarVersion] = useState(0); // reloads the bar page after a contribution
  // The price just saved, for the page of its bar: lit once, forgotten when the page closes.
  const [saved, setSaved] = useState<{ key: string; row: string } | null>(null);
  // Both stay in the page and follow the topmost sheet, so they are never under an inert backdrop.
  const turnstileHost = useMemo(() => floating("turnstile-host"), []);
  const toastRegion = useMemo(() => floating("toast-region", "status"), []);
  const toastTimer = useRef<HoldableTimer | null>(null);
  const flewToBar = useRef(false);
  // The text of the last search that opened a bar, and the bars found gone in this visit: a gone bar
  // sends back to the search with that text, without it (SPEC 7.6).
  const searchAgain = useRef("");
  const goneBars = useRef(new Set<string>());
  const reopenWith = useRef("");
  useEffect(() => {
    if (sheet !== "search") reopenWith.current = "";
  }, [sheet]);
  // The visit started on a bar's address (Google, a shared link): its first opening is "from a link".
  const landedOnBar = useRef(parseRoute().name === "bar");
  // The drinks the map is filtered on («Scegli cosa bere»): in catalog order, never empty, kept for the visit.
  const [drinks, setDrinks] = useState<string[]>([DEFAULT_DRINK]);
  const [venues, setVenues] = useState<Map<string, Venue>>(new Map());
  const [cellsState, setCellsState] = useState<CellsState>("idle");
  const [attempt, setAttempt] = useState(0); // "Riprova" after a cell error
  const [position, setPosition] = useState<{ lat: number; lon: number } | null>(null);
  // The dot follows only "Vicino a me" and stays put until it is pressed again (D-33).
  const [me, setMe] = useState<{ lat: number; lon: number } | null>(null);
  const [message, setMessage] = useState<Notice | null>(null);
  const [mapFailed, setMapFailed] = useState(false);
  const [online, setOnline] = useState(navigator.onLine);
  const [invite, setInvite] = useState<"prompt" | "ios" | null>(null);
  useEffect(() => {
    const update = () => {
      setOnline(navigator.onLine);
    };
    addEventListener("online", update);
    addEventListener("offline", update);
    return () => {
      removeEventListener("online", update);
      removeEventListener("offline", update);
    };
  }, []);
  // MapLibre starts on the first gesture or action that needs it (ADR 0014); until then a static
  // picture of the same view keeps the first load light.
  const [mapWanted, setMapWanted] = useState(initialAt !== null);
  const ensureMap = () => {
    setMapWanted(true);
  };

  // Map: created once, when first wanted.
  useEffect(() => {
    if (!mapWanted) return;
    let cancelled = false;
    void loadMap()
      .then(({ VenueMap }) => (container.current ? VenueMap.create(container.current) : null))
      .then((created) => {
        if (!created || cancelled) return;
        created.onMove((next, byCard) => {
          setView(next);
          if (!byCard) setCardView(next);
        });
        created.onRendered((labels, marks) => {
          setPricesShown(labels);
          setMarksShown(marks);
        });
        created.onMeRendered(setMeShown);
        created.onVenueClick((key, cell) => {
          tapPin.current(key, cell);
        });
        setView(created.view());
        mapRef.current = created;
        if (pendingMove.current) {
          const [lat, lon, zoom] = pendingMove.current;
          const aim = pendingAim.current;
          created.moveTo(lat, lon, zoom, aim?.abovePage ? freeOffset() : 0, aim?.label);
        }
        pendingMove.current = null;
        setMap(created);
        setReady(true); // create() resolves once the style is in: the tiles may still be coming
      })
      .catch(() => {
        setMapFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [mapWanted]);

  useEffect(() => {
    map?.setMe(me);
  }, [map, me]);

  // The map's own label follows the language; the map itself is not made again.
  useEffect(() => {
    map?.setLabel(it.map.canvas);
  }, [map, lang]);

  useEffect(() => {
    const onPop = () => {
      setRoute(parseRoute());
      // Leaving a bar page that never loaded must not lend its origin to the next one (SPEC 1.21).
      flewToBar.current = false;
      landedOnBar.current = false;
    };
    addEventListener("popstate", onPop);
    return () => {
      removeEventListener("popstate", onPop);
    };
  }, []);

  function navigate(path: string) {
    history.pushState({ inApp: true }, "", path);
    landedOnBar.current = false; // a page opened inside the visit is not a link from outside
    setSheet(null);
    setRoute(parseRoute());
  }

  // Cells: from zoom 13, at most 12 visible cells; each downloaded once per visit (SPEC 5.4).
  useEffect(() => {
    if (!view || view.zoom < MIN_ZOOM_CELLS) {
      setCellsState("idle");
      return;
    }
    const cells = visibleCells(view);
    if (!cells) {
      setCellsState("too-many");
      return;
    }
    let current = true;
    setCellsState("loading");
    Promise.all(cells.map(loadCell))
      .then((lists) => {
        if (!current) return;
        mergeVenues(lists.flat());
        setCellsState("ready");
      })
      .catch((error: unknown) => {
        if (current) setCellsState(error instanceof ServiceBusy ? "busy" : "error");
      });
    return () => {
      current = false;
    };
  }, [view, attempt]);

  // A "Vicino a me" message belongs to the view it was shown on: moving the map clears it.
  useEffect(() => {
    setMessage((current) => (current === "locating" ? current : null));
  }, [view?.lat, view?.lon, view?.zoom]);

  // Proposed bars (pending) are offered only when choosing the bar of a price (D-05).
  const everyVenue = useMemo(() => [...venues.values()], [venues]);
  const allVenues = useMemo(() => everyVenue.filter((v) => !v.pending), [everyVenue]);
  const inView = useMemo(
    () =>
      view && view.zoom >= MIN_ZOOM_CELLS
        ? allVenues.filter(
            (v) =>
              v.lat >= view.south &&
              v.lat <= view.north &&
              v.lon >= view.west &&
              v.lon <= view.east,
          )
        : [],
    [allVenues, view],
  );

  // Tier of every priced bar against the median of its cell (D-12); colours only with 5+ prices.
  const zoneCoverage = useMemo(() => coverage(inView, drinks), [inView, drinks]);
  const tiersActive = useMemo(
    () =>
      inView.some((v) => {
        const price = bestPrice(v, drinks);
        return price && cellMedian(allVenues, v.cell, price[1]) !== null;
      }),
    [inView, allVenues, drinks],
  );

  useEffect(() => {
    const today = todayRome();
    const medians = new Map<string, number | null>();
    map?.setVenues(
      allVenues.map((v) => {
        // With several drinks chosen the pin shows the cheapest of them; the tier is judged against
        // the median of that drink.
        const price = bestPrice(v, drinks);
        const label = price
          ? `${formatPrice(price[3])}${price[2] === 1 ? ` ${it.bar.happyHour}` : ""}`
          : "";
        const medianKey = price ? `${v.cell}|${price[1]}` : "";
        if (price && !medians.has(medianKey)) {
          medians.set(medianKey, cellMedian(allVenues, v.cell, price[1]));
        }
        return {
          key: v.key,
          cell: v.cell,
          lat: v.lat,
          lon: v.lon,
          label,
          // The median is of normal-hours prices: a happy-hour-only price stays neutral (D-13).
          tier:
            price && price[2] === 0 ? tierOf(price[3], medians.get(medianKey) ?? null) : "neutro",
          stale: price ? isStale(price[4], today) : false,
        };
      }),
    );
  }, [map, allVenues, drinks]);

  // The search code is its own chunk, downloaded when the sheet is first opened (M4-16).
  const [SearchComponent, setSearchComponent] = useState<typeof SearchSheetType | null>(null);
  useEffect(() => {
    if (sheet !== "search" || SearchComponent) return;
    void import("./components/SearchSheet").then((m) => {
      setSearchComponent(() => m.SearchSheet);
    });
  }, [sheet, SearchComponent]);

  // «I più economici qui»: the cheapest prices of the chosen drinks in the visible area (M4-04).
  const cheapest = useMemo<Cheap[]>(
    () =>
      inView
        .flatMap((venue) => {
          const row = bestPrice(venue, drinks);
          return row
            ? [
                {
                  venue,
                  cents: row[3],
                  day: row[4],
                  drink: drinks.length > 1 ? it.drinks[row[1]] : undefined,
                },
              ]
            : [];
        })
        .sort((a, b) => a.cents - b.cents || (a.day < b.day ? 1 : a.day > b.day ? -1 : 0))
        .slice(0, 10),
    [inView, drinks, lang],
  );

  // The cards (D-39): the priced bars of the view, cheapest first. Their code is a chunk of its own,
  // downloaded when there is a first price to show.
  const cards = useMemo(
    () =>
      WITH_CARDS && cardView && cardView.zoom >= MIN_ZOOM_CELLS
        ? cardBars(allVenues, cardView, drinks, picked)
        : [],
    [allVenues, cardView, drinks, picked],
  );
  const [CardsComponent, setCardsComponent] = useState<typeof BarCardsType | null>(null);
  const wantCards = WITH_CARDS && cards.length > 0;
  useEffect(() => {
    if (!WITH_CARDS || !wantCards || CardsComponent) return;
    // Without them the pins still open the bar page: a failed download is not worth a message.
    void import("./components/BarCards")
      .then((m) => {
        setCardsComponent(() => m.BarCards);
      })
      .catch(() => undefined);
  }, [wantCards, CardsComponent]);
  // Other drinks, another list: of what is on the screen now, not of where the swipes began.
  useEffect(() => {
    if (view) setCardView(view);
  }, [drinks]);
  // The person moved the map away from the chosen bar, or it has no price of the new drinks.
  useEffect(() => {
    setPicked((key) => {
      const bar = key ? venues.get(key) : undefined;
      const kept =
        bar &&
        view &&
        view.zoom >= MIN_ZOOM_CELLS &&
        bestPrice(bar, drinks) &&
        bar.lat >= view.south &&
        bar.lat <= view.north &&
        bar.lon >= view.west &&
        bar.lon <= view.east;
      return kept ? key : null;
    });
  }, [cardView, drinks]);
  // A tap on a pin: the first on a priced bar brings its card, otherwise the bar page opens.
  const tapPin = useRef<(key: string, cell: string) => void>(() => undefined);
  tapPin.current = (key, cell) => {
    const bar = venues.get(key);
    const shown = document.querySelector<HTMLElement>(".cards")?.offsetHeight;
    if (shown && key !== picked && bar && bestPrice(bar, drinks)) setPicked(key);
    else navigate(`/bar/${key}?c=${cell}`);
  };

  const zoomedIn = view !== null && view.zoom >= MIN_ZOOM_CELLS;
  // The bar whose sheet is open, or whose card was chosen, is the crown cork on the map (MB-07).
  useEffect(() => {
    map?.setSelected(route.name === "bar" ? route.key : picked);
  }, [map, route, picked, allVenues]);
  useEffect(() => {
    setSaved((last) => (last && route.name === "bar" && route.key === last.key ? last : null));
  }, [route]);
  // A zone where almost nobody has a price yet invites the first one (D-28, MB-13).
  // The message of "Vicino a me" (searching, not found, denied) is shown at any zoom: it ends as
  // soon as the map moves (see the effect above), then the cell status is back.
  const shownMessage =
    message === "locating" ? it.map.locating : message ? it.map.position[message] : null;
  const coverageText = it.map.coverage(zoneCoverage.withPrice, zoneCoverage.total);
  const rawStatus =
    (online ? null : it.map.offline) ??
    (mapFailed ? it.map.mapError : null) ??
    shownMessage ??
    (mapWanted && !ready
      ? it.map.loadingMap
      : !zoomedIn
        ? it.map.zoomIn
        : cellsState === "too-many"
          ? it.map.tooManyCells
          : cellsState === "loading"
            ? it.map.loading
            : cellsState === "busy"
              ? it.map.busy
              : cellsState === "error"
                ? it.map.loadError
                : coverageText);
  // While the map is still the static picture, the button in the centre says what to do (D-37): the
  // message «Avvicinati…» of the top comes after the first tap. Offline and errors are still told.
  const picture = !mapWanted && !ready;
  const status = picture && rawStatus === it.map.zoomIn ? null : rawStatus;

  // The coverage bar of the brand (Copertura): only beside the coverage sentence itself.
  const showMeter = status === coverageText;
  const meterWidth =
    zoneCoverage.total && zoneCoverage.withPrice
      ? Math.max(10, Math.round((60 * zoneCoverage.withPrice) / zoneCoverage.total))
      : 0;

  /** Back to the map: a real "back" when we opened the bar, otherwise replace (MASTER: predictable back). */
  function closeBar() {
    if ((history.state as { inApp?: boolean } | null)?.inApp) {
      history.back();
      return;
    }
    flewToBar.current = false;
    landedOnBar.current = false;
    history.replaceState(null, "", "/");
    setRoute(parseRoute());
  }

  function mergeVenues(list: Venue[]) {
    setVenues((previous) => {
      const next = new Map(previous);
      for (const venue of list) next.set(venue.key, venue);
      return next;
    });
  }

  /**
   * Opens "Aggiungi prezzo" (SPEC 7.3): the nearest bars come from the position if already granted,
   * else the bar chosen on the cards, else the map centre (D-16); the cells around that point are downloaded if not loaded yet.
   * Only cell ids leave the device (SPEC 14).
   */
  function openAdd(prefill: Prefill | null) {
    // A notice must not stay over the bars of the new sheet.
    if (toast) {
      toastTimer.current?.clear();
      setToast(null);
    }
    setAdding({ prefill });
    if (prefill?.venue) return;
    const chosen = picked ? venues.get(picked) : undefined;
    void (async () => {
      let origin =
        position ??
        (chosen ? { lat: chosen.lat, lon: chosen.lon } : null) ??
        (view && view.zoom >= MIN_ZOOM_CELLS ? { lat: view.lat, lon: view.lon } : null);
      if (!position && (await positionGranted())) {
        const found = await locate();
        if (found.ok) {
          origin = { lat: found.lat, lon: found.lon };
          setPosition(origin);
        }
      }
      origin ??= view ? { lat: view.lat, lon: view.lon } : ITALY_CENTER;
      setAddOrigin(origin);
      const around = visibleCells({
        south: origin.lat - 0.03,
        north: origin.lat + 0.03,
        west: origin.lon - 0.04,
        east: origin.lon + 0.04,
      });
      const lists = await Promise.all((around ?? []).map((c) => loadCell(c).catch(() => [])));
      mergeVenues(lists.flat());
    })();
  }

  const host = () => {
    const layer = topLayer();
    if (turnstileHost.parentElement !== layer) layer.append(turnstileHost);
    return turnstileHost;
  };

  function showToast(text: string, quiet = false, ms = 4000) {
    toastTimer.current?.clear();
    setToast({ text, quiet });
    toastTimer.current = holdableTimeout(() => {
      setToast(null);
    }, ms);
  }

  /** While the toast is pointed at or focused, it does not time out (WCAG 2.2.1). */
  function holdToast(held: boolean) {
    if (held) toastTimer.current?.hold();
    else toastTimer.current?.release();
  }

  // The legend stays above the attribution however many lines it takes (SPEC 2.8).
  useEffect(() => {
    const attribution = document.querySelector<HTMLElement>(".map__attribution");
    const map = attribution?.parentElement;
    if (!attribution || !map) return;
    const observer = new ResizeObserver(() => {
      map.style.setProperty("--attribution-h", `${String(Math.ceil(attribution.offsetHeight))}px`);
    });
    observer.observe(attribution);
    return () => {
      observer.disconnect();
    };
  }, []);

  // What lies at the bottom of the map (buttons, cards) is measured, so the attribution and the messages
  // sit above it and the map itself never changes size (M1-16).
  useEffect(() => {
    const slot = document.querySelector<HTMLElement>(".bottom-slot");
    const app = slot?.parentElement;
    if (!slot || !app) return;
    const observer = new ResizeObserver(() => {
      app.style.setProperty("--bottom-h", `${String(Math.ceil(slot.offsetHeight))}px`);
    });
    observer.observe(slot);
    return () => {
      observer.disconnect();
    };
  }, []);

  // The toast region follows the topmost sheet and sits just above the attribution (SPEC 2.8).
  useEffect(() => {
    const layer = topLayer();
    if (toastRegion.parentElement !== layer) layer.append(toastRegion);
    const attribution = document.querySelector(".map__attribution");
    if (attribution) {
      const above = window.innerHeight - attribution.getBoundingClientRect().top;
      toastRegion.style.setProperty("--toast-bottom", `${String(Math.round(above) + 8)}px`);
    }
    const hadFocus = toastRegion.contains(document.activeElement);
    render(
      toast ? <Toast text={toast.text} quiet={toast.quiet} onHold={holdToast} /> : null,
      toastRegion,
    );
    // The toast just disappeared under the focus: give it back to a sensible place (WCAG 2.4.3).
    if (hadFocus && !toastRegion.contains(document.activeElement)) {
      const fallback =
        layer === document.body
          ? document.querySelector<HTMLElement>(".bottom__primary")
          : layer.querySelector<HTMLElement>("h2");
      fallback?.focus();
    }
  });

  /** A failed save: the price step again, the digits still there, the reason written (SPEC 1.20). */
  function reopen(draft: Draft, error: string) {
    setAdding({
      prefill: {
        venue: draft.venue,
        drink: draft.drink,
        hh: draft.hh,
        error,
        text: (draft.cents / 100).toFixed(2).replace(".", ","),
      },
    });
  }

  /** Why the Worker turned the price down, in words: under moderation, or outside the drink's limits. */
  function refusal(draft: Draft, code: string | undefined): string {
    const limits = findDrink(draft.drink);
    if (code === "under_review" || !limits) return it.add.underReview;
    return it.add.outOfRange(
      it.drinks[draft.drink] ?? draft.drink,
      formatPrice(limits.min),
      formatPrice(limits.max),
    );
  }

  /** Sends a saved price at once, with keepalive: closing the app right after does not lose it (D-15). */
  async function send(draft: Draft) {
    const { venue } = draft;
    if (!isOnline()) {
      reopen(draft, it.add.offline);
      return;
    }
    try {
      const response = await postWithSession(
        host(),
        "/api/prices",
        {
          venue: venue.key,
          cell: venue.cell,
          source: "manual",
          items: [{ drink: draft.drink, hh: draft.hh, price_cents: draft.cents }],
        },
        true,
      );
      if (response.status === 429) {
        // The daily quota waits for midnight, the burst limit a minute at most (SPEC 13.3).
        const wait = Number(response.headers.get("Retry-After"));
        reopen(draft, wait > 60 ? it.add.quotaDay : it.add.tooFast);
        return;
      }
      // A busy service, or the app page in place of the API (M3-19).
      const json = response.headers.get("Content-Type")?.includes("application/json") ?? false;
      if (response.status === 503 || (response.ok && !json)) {
        reopen(draft, it.add.busy);
        return;
      }
      if (!response.ok) {
        reopen(draft, it.add.failed);
        return;
      }
      const { results } = (await response.json()) as {
        results: { status: string; code?: string }[];
      };
      const [result] = results;
      if (result?.status === "rejected") {
        reopen(draft, refusal(draft, result.code));
        return;
      }
      // Quarantined: no banner, the bar page says why in «In verifica» (D-10).
      // The same price again, counted or not (author, already confirmed): one line of thanks (SPEC 1.20).
      if (result?.status === "confirmed") showToast(it.add.confirmedSame);
      const before = priceCount();
      const after = addPrices(1, todayRome());
      // The second price, once: the moment someone shows they will come back (M4-09).
      if (before === 1 && after === 2) setInvite(installMode());
      track("price_added", { source: "manual", drink: draft.drink });
      invalidateCell(venue.cell);
      setAttempt((n) => n + 1);
      setSaved({ key: venue.key, row: `${draft.drink}|${String(draft.hh)}` });
      setBarVersion((n) => n + 1);
    } catch (error) {
      reopen(
        draft,
        error instanceof SessionError ? it.add.robot : isOnline() ? it.add.failed : it.add.offline,
      );
    }
  }

  /**
   * Salva (SPEC 1.20, ADR 0052): no panel. The bar page opens (from the map, a step back returns to it),
   * "Prezzo salvato" is only read out, and the price leaves at once.
   */
  function save(draft: Draft) {
    setAdding(null);
    const { venue } = draft;
    if (route.name !== "bar" || route.key !== venue.key)
      navigate(`/bar/${venue.key}?c=${venue.cell}`);
    showToast(it.add.saved, true);
    // Android only; Safari has no vibrate().
    (navigator as { vibrate?: (ms: number) => boolean }).vibrate?.(20);
    // After the add sheet has closed, so a Turnstile host lands in the bar page, which stays open.
    setTimeout(() => {
      void send(draft);
    }, 0);
  }

  // ---- "Non trovi il bar?" (SPEC 7.5): name and kind, then a pin on the map ----

  /** The panel that held the focus is gone: the main action is the natural place to land (WCAG 2.4.3). */
  function focusPrimary() {
    setTimeout(() => {
      document.querySelector<HTMLElement>(".bottom__primary")?.focus();
    }, 0);
  }

  function startProposal(name = "") {
    setAdding(null);
    setProposing({ step: "form", name });
  }

  function startPin(proposal: Proposal) {
    // Where the bar list was centred: the position if known, else the map centre (D-16).
    const at = position ?? (view && view.zoom >= MIN_ZOOM_CELLS ? view : null);
    const start = at ? { lat: at.lat, lon: at.lon } : null;
    setProposing({ step: "pin", sending: false, touched: false, start, ...proposal });
    if (at) moveTo(at.lat, at.lon, 17);
    else ensureMap();
  }

  const pinning = proposing?.step === "pin" ? proposing : null;
  // The pin is the user's own once the map has been moved away from where it started; without a
  // known start (no position, map far out) any touch of the map counts.
  // A fix that arrives after the pin step began moves the map onto the device: the current position
  // is checked too, not only the one the pin step started from.
  const awayFromDevice =
    !position ||
    view === null ||
    distanceMeters(view.lat, view.lon, position.lat, position.lon) >= PIN_MIN_MOVE_M;
  const pinPlaced = !pinning
    ? false
    : awayFromDevice &&
      (pinning.start
        ? view !== null &&
          distanceMeters(view.lat, view.lon, pinning.start.lat, pinning.start.lon) >= PIN_MIN_MOVE_M
        : pinning.touched);
  const similar = useMemo(() => {
    if (!pinning || !view) return [];
    const wanted = searchKey(pinning.name);
    return everyVenue
      .filter((v) => {
        const known = searchKey(v.name);
        return (
          distanceMeters(view.lat, view.lon, v.lat, v.lon) <= SIMILAR_METERS &&
          (known.includes(wanted) || wanted.includes(known))
        );
      })
      .slice(0, SIMILAR_MAX);
  }, [pinning?.name, view, everyVenue]);

  /** Sends the confirmed pin (the bar's position, never the device's) and goes on to its price. */
  async function sendProposal() {
    // The pin must be placed by the user: the map starts on the device position, so it has to be
    // moved away from it before sending (SPEC 14: the bar's position, not the user's).
    if (!pinning || !pinPlaced || !view || view.zoom < PIN_MIN_ZOOM) return;
    const { name, kind } = pinning;
    const lat = Math.round(view.lat * 1e5) / 1e5;
    const lon = Math.round(view.lon * 1e5) / 1e5;
    setProposing({ ...pinning, sending: true });
    const retry = () => {
      setProposing({ ...pinning, sending: false });
    };
    try {
      const response = await postWithSession(host(), "/api/venues", { name, kind, lat, lon });
      if (response.ok) {
        const { key, cell } = (await response.json()) as { key: string; cell: string };
        const venue: Venue = {
          key,
          name,
          kind,
          lat,
          lon,
          addr: "",
          city: "",
          cell,
          prices: [],
          pending: true,
          verified: false,
        };
        mergeVenues([venue]);
        invalidateCell(cell);
        setProposing(null);
        showToast(it.propose.thanks, undefined, 8000);
        openAdd({ venue });
      } else if (response.status === 409) {
        const { key } = (await response.json()) as { key: string | null };
        const known = everyVenue.find((v) => v.key === key);
        setProposing(null);
        if (known) {
          showToast(it.propose.exists);
          openAdd({ venue: known });
        } else {
          showToast(key ? it.propose.exists : it.propose.rejected);
          focusPrimary();
        }
      } else {
        showToast(
          response.status === 429
            ? it.propose.quota
            : response.status === 503
              ? it.errors.busy
              : it.propose.failed,
        );
        retry();
      }
    } catch {
      showToast(it.propose.failed);
      retry();
    }
  }

  const barActions: BarActions = {
    confirm: async (row) => {
      const response = await postWithSession(host(), "/api/prices/confirm", {
        venue: row[0],
        drink: row[1],
        hh: row[2],
      });
      if (!response.ok) throw new Error(String(response.status));
      const body = (await response.json()) as { status: string; confirmations: number };
      if (body.status === "confirmed") track("price_confirmed", { drink: row[1] });
      return { count: body.confirmations, counted: body.status === "confirmed" };
    },
    changed: (venue, row) => {
      openAdd({ venue, drink: row[1], hh: row[2] });
    },
    report: (venue, row) => {
      setReporting({ venue, row });
    },
    addHere: (venue) => {
      openAdd({ venue });
    },
  };

  async function sendReport(target: { venue: Venue; row: PriceRow | null }, reason: Reason) {
    const price = target.row ? { drink: target.row[1], hh: target.row[2] } : {};
    try {
      // The sheet stays open until the request is done: Turnstile (a new session) lives inside it, and
      // closing it first detached the widget, so the report waited forever with no message.
      const response = await postWithSession(host(), "/api/reports", {
        venue: target.venue.key,
        cell: target.venue.cell,
        reason,
        ...price,
      });
      if (!response.ok) throw new Error(String(response.status));
      const body = (await response.json()) as { status: string };
      showToast(
        body.status === "already"
          ? it.report.already
          : target.row && (reason === "wrong_price" || reason === "offensive")
            ? it.report.thanks
            : it.report.thanksBar,
      );
    } catch {
      showToast(it.actions.failed);
    } finally {
      setReporting(null);
    }
  }

  /** With `aim` (what was searched) the point is put where it is seen, with its name if given. */
  function moveTo(lat: number, lon: number, zoom: number, aim?: Aim) {
    const current = mapRef.current;
    if (current) current.moveTo(lat, lon, zoom, aim?.abovePage ? freeOffset() : 0, aim?.label);
    else {
      pendingMove.current = [lat, lon, zoom];
      pendingAim.current = aim;
      ensureMap();
    }
  }

  /**
   * The bar page covers the lower part of the map: the bar goes in the middle of what is left. The
   * page grows when its prices arrive, so for a moment each new size aims again.
   */
  function aimAbovePage(lat: number, lon: number, zoom: number) {
    const sheets = document.querySelectorAll<HTMLElement>("dialog.sheet[open]");
    const sheet = sheets[sheets.length - 1];
    if (!sheet) {
      moveTo(lat, lon, zoom);
      return;
    }
    let top: number | null = null;
    let timer = 0;
    const observer = new ResizeObserver(() => {
      const now = sheetTop(sheet);
      if (top !== null && Math.abs(now - top) < 8) return;
      top = now;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        moveTo(lat, lon, zoom, { abovePage: true });
      }, 120);
    });
    observer.observe(sheet);
    window.setTimeout(() => {
      observer.disconnect();
    }, 3000);
  }

  async function nearMe() {
    setMessage("locating");
    ensureMap(); // load the map while the position is being found
    const found = await locate();
    if (found.ok) {
      // Kept in memory on the device only (SPEC 14).
      setPosition({ lat: found.lat, lon: found.lon });
      setMe({ lat: found.lat, lon: found.lon });
      setMessage(null);
      moveTo(found.lat, found.lon, 15);
    } else {
      // The way out is the city search, opened for the user with what can be done on this device.
      setMessage(found.reason);
      setSearchHint(found.reason === "denied" ? blockedHelp() : undefined);
      setSheet("search");
    }
  }

  function goToPlace(place: Place) {
    setSheet(null);
    setMessage(null);
    moveTo(place[2], place[3], 14, { abovePage: false, label: place[1] });
  }

  return (
    <div class="app">
      <header class="top">
        <div class="top__row">
          <h1 class="brand sr-only">{APP_NAME}</h1>
          {/* The words on the button are short; its name is the whole phrase (WCAG 2.5.3: it starts with them). */}
          <button
            type="button"
            class="btn btn--slim search-field"
            aria-label={it.search.open}
            onClick={() => {
              setSearchHint(undefined);
              setSheet("search");
              ensureMap(); // warm the map up while the user types
            }}
          >
            <Icon name="search" />
            <span class="search-field__text">{it.search.title}</span>
          </button>
          <DrinkMenu selected={drinks} onChange={setDrinks} />
          <button
            type="button"
            class="btn btn--slim icon-btn"
            aria-label={it.map.nearMe}
            onClick={() => void nearMe()}
          >
            <Icon name="locate" />
          </button>
        </div>
      </header>

      <main class="main">
        <section
          class="map"
          aria-label={it.map.region}
          data-zoom={view ? view.zoom.toFixed(1) : ""}
          data-center={view ? `${view.lat.toFixed(5)},${view.lon.toFixed(5)}` : ""}
          data-ready={ready ? "true" : "false"}
          data-selected={route.name === "bar" ? route.key : ""}
          data-picked={picked ?? ""}
          data-prices-shown={pricesShown.join("|")}
          data-marks-shown={marksShown}
          data-me={meShown ? `${meShown.x.toFixed(0)},${meShown.y.toFixed(0)}` : ""}
          onPointerDown={() => {
            if (pinning && !pinning.touched) setProposing({ ...pinning, touched: true });
          }}
          onKeyDown={() => {
            if (pinning && !pinning.touched) setProposing({ ...pinning, touched: true });
          }}
        >
          <div ref={container} class="map__canvas" />
          {!ready && (
            <button
              type="button"
              class="map__preview"
              aria-label={it.map.explore}
              onPointerDown={ensureMap}
              onClick={ensureMap}
            >
              <img src={`/map-italia-${currentTheme()}.webp`} alt="" width={780} height={1276} />
            </button>
          )}
          {/* While the map is a picture, a button in the centre says what to do (SPEC 1.13, D-37). It is a
              sibling of the picture button, not inside it: a button never holds a button. */}
          {picture && !pinning && (
            <button
              type="button"
              class="btn btn--primary map__start"
              onPointerDown={ensureMap}
              onClick={ensureMap}
            >
              {it.map.start}
            </button>
          )}
          {/* The language menu faces the list, in the other top corner (SPEC 7.11). */}
          {!pinning && <LangMenu className="map__lang" />}
          {/* The list is an icon on the map, not a button of the bar. */}
          {!pinning && (
            <button
              type="button"
              class="btn btn--slim icon-btn map__list"
              aria-label={it.map.list}
              onClick={() => {
                setSheet("list");
              }}
            >
              <Icon name="list" />
            </button>
          )}
          {/* Over the map, never in the layout: what the view shows must not resize the map (M1-16). */}
          <div class="map__stack">
            {invite && !pinning && (
              <div class="map__invite" role="region" aria-label={it.install.action}>
                <p>{invite === "ios" ? it.install.ios : it.install.prompt}</p>
                <div class="map__invite-actions">
                  {invite === "prompt" && (
                    <button
                      type="button"
                      class="btn btn--secondary"
                      onClick={() => {
                        setInvite(null);
                        void promptInstall();
                      }}
                    >
                      {it.install.action}
                    </button>
                  )}
                  <button
                    type="button"
                    class="btn btn--ghost"
                    onClick={() => {
                      setInvite(null);
                    }}
                  >
                    {invite === "ios" ? it.install.ok : it.install.dismiss}
                  </button>
                </div>
              </div>
            )}
            {zoomedIn && tiersActive && !pinning && (
              <ul class="legend" aria-label={it.map.legend}>
                {(["affare", "giusto", "salato"] as const).map((t) => (
                  <li key={t} class={`legend__item legend__item--${t}`}>
                    <span aria-hidden="true">
                      {t === "affare" ? "↓" : t === "giusto" ? "=" : "↑"}
                    </span>{" "}
                    {it.map.tiers[t]}
                  </li>
                ))}
              </ul>
            )}
          </div>
          {pinning && <div class="map__cross" aria-hidden="true" data-testid="pin-mark" />}
          {status && (
            <p class="map__status" data-testid="map-status" role="status">
              {showMeter && (
                <svg class="meter" viewBox="0 0 64 14" aria-hidden="true">
                  <rect class="meter__fill" x="2" y="2" height="10" rx="5" width={meterWidth} />
                  <rect class="meter__track" x="1" y="1" width="62" height="12" rx="6" />
                </svg>
              )}
              {status}
            </p>
          )}
          {/* Attributions in the shell: always visible, even before MapLibre loads (SPEC 2.8). */}
          <p class="map__attribution">
            <a href="https://openfreemap.org" target="_blank" rel="noopener" tabIndex={0}>
              {it.map.attribution.openFreeMap}
            </a>{" "}
            <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener" tabIndex={0}>
              {it.map.attribution.openMapTiles}
            </a>{" "}
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noopener"
              tabIndex={0}
            >
              {it.map.attribution.openStreetMap}
            </a>
          </p>
          {zoomedIn && cellsState === "error" && !message && (
            <button
              type="button"
              class="btn btn--secondary map__retry"
              onClick={() => {
                setAttempt((n) => n + 1);
              }}
            >
              {it.map.retry}
            </button>
          )}
        </section>
      </main>

      {/* While the pin is placed the bar stays in the layout (hidden, inert) and the panel lies over
          it: the map must not change height, or its centre moves and the pin looks already placed. */}
      <div class="bottom-slot">
        {CardsComponent && wantCards && !pinning && (
          <CardsComponent
            cards={cards}
            venues={allVenues}
            picked={picked}
            nameDrink={drinks.length > 1}
            onPick={(v) => {
              setPicked(v.key);
              mapRef.current?.glideTo(v.lat, v.lon, freeOffset());
            }}
            onOpen={(v) => {
              setPicked(v.key);
              navigate(`/bar/${v.key}?c=${v.cell}`);
            }}
          />
        )}
        <nav class="bottom" aria-label={it.map.actions} inert={pinning ? true : undefined}>
          {/* Always these two, whatever the view shows: the map never changes height (M1-16). */}
          <button
            type="button"
            class="btn btn--slim btn--primary bottom__primary"
            onClick={() => {
              openAdd(null);
            }}
          >
            {it.add.open}
          </button>
          <button
            type="button"
            class="btn btn--slim btn--secondary"
            onClick={() => {
              startProposal();
            }}
          >
            {it.add.addMissing}
          </button>
        </nav>
        {pinning && (
          <PinPanel
            name={pinning.name}
            close={view !== null && view.zoom >= PIN_MIN_ZOOM}
            placed={pinPlaced}
            sending={pinning.sending}
            similar={similar}
            onPick={(venue) => {
              setProposing(null);
              openAdd({ venue });
            }}
            onConfirm={() => void sendProposal()}
            onCancel={() => {
              setProposing(null);
              focusPrimary();
            }}
          />
        )}
      </div>
      {sheet === "search" && SearchComponent && (
        <SearchComponent
          origin={position ?? (view ? { lat: view.lat, lon: view.lon } : null)}
          here={position}
          cheapest={cheapest}
          drink={CATALOG.filter((d) => drinks.includes(d.code))
            .map((d) => it.drinks[d.code] ?? d.code)
            .join(", ")}
          hint={searchHint && it.map.position.deniedHelp[searchHint]}
          onPlace={goToPlace}
          initialQuery={reopenWith.current}
          gone={goneBars.current}
          onBar={(hit, query) => {
            searchAgain.current = query;
            // The static fragment knows the bar; the cell is where it lies (ADR 0024). Once the
            // page has the bar, it is aimed at again, above the page (onVenue).
            moveTo(hit[2], hit[3], 17);
            flewToBar.current = true;
            navigate(`/bar/${hit[0]}?c=${encodeGeohash(hit[2], hit[3], 5)}`);
          }}
          onCheap={(v) => {
            navigate(`/bar/${v.key}?c=${v.cell}`);
          }}
          onPropose={(name) => {
            setSheet(null);
            startProposal(name);
          }}
          onClose={() => {
            setSheet(null);
          }}
        />
      )}
      {sheet === "list" && (
        <ListSheet
          venues={inView}
          drinks={drinks}
          position={position}
          onOpen={(v) => {
            navigate(`/bar/${v.key}?c=${v.cell}`);
          }}
          onClose={() => {
            setSheet(null);
          }}
        />
      )}
      {route.name === "bar" && (
        <BarSheet
          key={`${route.key}:${String(barVersion)}`}
          venueKey={route.key}
          cell={route.cell}
          actions={barActions}
          focus={drinks}
          fresh={saved?.key === route.key ? saved.row : undefined}
          tier={(row) =>
            row[2] === 0 ? tierOf(row[3], cellMedian(allVenues, route.cell, row[1])) : "neutro"
          }
          median={(row) => (row[2] === 0 ? cellMedian(allVenues, route.cell, row[1]) : null)}
          onVenue={(v) => {
            if (!viewedBars.current.has(v.key)) {
              viewedBars.current.add(v.key);
              // Every public bar, counted for the admin with where the page came from (SPEC 1.21).
              const from = flewToBar.current ? "search" : landedOnBar.current ? "link" : undefined;
              track("venue_viewed", { venue: v.key, cell: v.cell, ...(from ? { from } : {}) });
            }
            landedOnBar.current = false;
            // From the search the map goes close (zoom 17, SPEC 7.6); from a link it shows the bar.
            if (flewToBar.current) {
              flewToBar.current = false;
              aimAbovePage(v.lat, v.lon, 17);
            } else if (!view || view.zoom < MIN_ZOOM_CELLS) aimAbovePage(v.lat, v.lon, 16);
          }}
          onNearby={(v) => {
            // In place of this bar in the history: closing the page always gives the map back (ADR 0057).
            history.replaceState(history.state, "", `/bar/${v.key}?c=${v.cell}`);
            landedOnBar.current = false;
            setRoute(parseRoute());
            moveTo(v.lat, v.lon, Math.max(view?.zoom ?? 0, 16), { abovePage: true });
          }}
          onSearch={() => {
            goneBars.current.add(route.key);
            reopenWith.current = flewToBar.current ? searchAgain.current : "";
            closeBar();
            setSearchHint(undefined);
            setSheet("search");
          }}
          onClose={closeBar}
        />
      )}
      {adding && (
        <AddPriceSheet
          venues={everyVenue}
          origin={addOrigin}
          prefill={adding.prefill}
          onSave={save}
          onPropose={() => {
            startProposal();
          }}
          onClose={() => {
            setAdding(null);
          }}
        />
      )}
      {proposing?.step === "form" && (
        <ProposeSheet
          initialName={proposing.name}
          onNext={startPin}
          onClose={() => {
            setProposing(null);
          }}
        />
      )}
      {reporting && (
        <ReportSheet
          onPrice={reporting.row !== null}
          onSend={(reason) => void sendReport(reporting, reason)}
          onClose={() => {
            setReporting(null);
          }}
        />
      )}
    </div>
  );
}
