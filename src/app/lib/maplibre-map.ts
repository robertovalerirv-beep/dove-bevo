// MapLibre wrapper (SPEC 4, 7.1). Loaded with a dynamic import in parallel with the shell.
// The worker is served by us (no blob: workers, CSP worker-src 'self').
import { Map as MapLibre, Marker, setWorkerUrl, type GeoJSONSource } from "maplibre-gl";
import type { ExpressionSpecification, StyleSpecification } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url";
import { MIN_ZOOM_CELLS } from "../../shared/config";
import { it } from "../i18n/lang";
import { MAP_STYLES } from "./map-styles.generated";
import { currentTheme, THEME_EVENT } from "./theme";
import type { Tier } from "./tiers";

setWorkerUrl(workerUrl);

const TILEJSON_URL = "https://tiles.openfreemap.org/planet";

const ITALY: [[number, number], [number, number]] = [
  [6.6, 36.6],
  [18.6, 47.1],
];
const FONT = ["Noto Sans Bold"];
const TEXT_SIZE = 14; // MASTER: no text under 14 px
// Under this zoom no bar is drawn: prices, dots, numbered circles and their touch targets (SPEC 5.4).
// The position dot is not a bar and stays (D-33).
const BARS_FROM_ZOOM = MIN_ZOOM_CELLS;

export interface MapView {
  zoom: number;
  lat: number;
  lon: number;
  south: number;
  west: number;
  north: number;
  east: number;
}

export interface VenuePoint {
  key: string;
  cell: string;
  lat: number;
  lon: number;
  /** Price text, "" when the bar has no price for the chosen drink. */
  label: string;
  /** Tier against the cell median (D-12): decides colour and glyph of the pin. */
  tier: Tier;
  /** Observed more than 90 days ago: dashed border, italic price, no shadow. */
  stale: boolean;
}

/**
 * How the marks without a price look and how the chosen one lands (SPEC 1.25): quiet, so the prices are
 * what is seen. The native apps' build puts their own values back (mobile-apps/web/build-contract.mjs).
 */
const LOOK = {
  cluster: { fill: "--surface", text: "--ink", stroke: "--map-quiet", width: 1.5 },
  dot: { fill: "--map-quiet", stroke: "--surface", radius: 4, width: 1 },
  /** Pixels the crown cork falls when a bar is chosen; 0 = it is simply there. */
  drop: 14,
};

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Reads a design token: map overlays use the light price tokens in both themes (MASTER). */
const token = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/** One transient network error must not leave the map dead for the whole visit: two more tries. */
async function fetchJson(url: string): Promise<unknown> {
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${String(response.status)}`);
      return (await response.json()) as unknown;
    } catch (error) {
      if (attempt >= 2) throw error;
      await new Promise((resolve) => setTimeout(resolve, 400 * (attempt + 1)));
    }
  }
}

async function loadStyle(): Promise<StyleSpecification> {
  // Our own recoloured style (SPEC D-27) and the TileJSON in parallel; the attributions are
  // rendered by the shell, see app.tsx.
  const [style, tileJson] = (await Promise.all(
    [MAP_STYLES[theme()], TILEJSON_URL].map((url) => fetchJson(url)),
  )) as [StyleSpecification, { tiles: string[]; minzoom?: number; maxzoom?: number }];
  for (const [id, source] of Object.entries(style.sources)) {
    if (source.type === "vector" && source.url === TILEJSON_URL) {
      style.sources[id] = {
        type: "vector",
        tiles: tileJson.tiles,
        minzoom: tileJson.minzoom ?? 0,
        maxzoom: tileJson.maxzoom ?? 14,
      };
    }
  }
  // Italian place names where OpenMapTiles has them ("Milano", not "Milan").
  for (const layer of style.layers) {
    const field = layer.type === "symbol" ? JSON.stringify(layer.layout?.["text-field"] ?? "") : "";
    if (
      layer.type === "symbol" &&
      layer.layout &&
      field.includes("name") &&
      !field.includes("ref")
    ) {
      layer.layout["text-field"] = ["coalesce", ["get", "name:it"], ["get", "name"]];
    }
  }
  return style;
}

const GLYPH: Record<Tier, string> = { affare: "↓", giusto: "=", salato: "↑", neutro: "" };
const PIN_RATIO = 2;
// SPEC 1.18: a little smaller than before (32 px, 15 px figures) so neighbouring prices cover each other less;
// 14 px is still the smallest text of the MASTER.
const PIN_HEIGHT = 28;
const PIN_FONT_SIZE = 14;

/** Pin image names carry everything they depend on: `pin-<tier>-<stale 0|1>-<theme>-<label>`. */
function pinName(tier: Tier, stale: boolean, label: string): string {
  return `pin-${tier}-${stale ? "1" : "0"}-${theme()}-${label}`;
}

const theme = currentTheme;

/**
 * Draws a price pill (glyph + price in Geist Mono) on a canvas, once per distinct pin (MASTER). Only
 * «Affare» has the ink border and the hard shadow: it is the pin to notice (SPEC 1.25). The others lie
 * softly on the map; a price to confirm is dashed and flat.
 */
function pinImage(tier: Tier, stale: boolean, label: string): ImageData {
  const text = `${GLYPH[tier]}${GLYPH[tier] ? " " : ""}${label}`;
  const font = `${stale ? "italic " : ""}700 ${String(PIN_FONT_SIZE)}px ${token("--font-mono")}`;
  const probe = document.createElement("canvas").getContext("2d");
  if (probe) probe.font = font;
  const textWidth = probe ? probe.measureText(text).width : text.length * 9;
  const strong = tier === "affare" && !stale;
  const pad = 5; // room for either shadow, the same on every side: the pill stays centred on its bar
  const pillW = Math.ceil(textWidth + 22);
  const canvas = document.createElement("canvas");
  canvas.width = (pillW + 2 * pad) * PIN_RATIO;
  canvas.height = (PIN_HEIGHT + 2 * pad) * PIN_RATIO;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new ImageData(canvas.width, canvas.height);
  ctx.scale(PIN_RATIO, PIN_RATIO);
  const ink = token("--ink");
  const pill = (shift: number) => {
    const [x0, y0] = [pad + 1 + shift, pad + 1 + shift];
    const [x1, y1] = [x0 + pillW - 2, y0 + PIN_HEIGHT - 2];
    const r = (y1 - y0) / 2;
    ctx.beginPath();
    // Arcs instead of roundRect(): missing before Safari 16.
    ctx.moveTo(x0 + r, y0);
    ctx.arcTo(x1, y0, x1, y1, r);
    ctx.arcTo(x1, y1, x0, y1, r);
    ctx.arcTo(x0, y1, x0, y0, r);
    ctx.arcTo(x0, y0, x1, y0, r);
    ctx.closePath();
  };
  if (strong) {
    pill(3); // --shadow-stampa
    ctx.fillStyle = ink;
    ctx.fill();
  }
  pill(0);
  ctx.fillStyle = tier === "neutro" ? token("--map-pill-bg") : token(`--${tier}`);
  if (!strong && !stale) {
    ctx.shadowColor = token("--pin-shadow");
    ctx.shadowBlur = 4 * PIN_RATIO; // canvas shadows are in device pixels, not scaled
    ctx.shadowOffsetY = PIN_RATIO;
  }
  ctx.fill();
  ctx.shadowColor = "transparent";
  if (strong || stale) {
    ctx.lineWidth = 2;
    ctx.strokeStyle = ink;
    ctx.setLineDash(stale ? [4, 3] : []);
    ctx.stroke();
  } else {
    // A thin edge: by night a soft shadow does not part a dark pill from the dark map.
    ctx.lineWidth = 1;
    ctx.strokeStyle = token("--map-quiet");
    ctx.stroke();
  }
  ctx.font = font;
  ctx.fillStyle = tier === "neutro" ? token("--map-pill-text") : token(`--on-${tier}`);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, pad + pillW / 2, pad + PIN_HEIGHT / 2 + 1);
  return ctx.getImageData(0, 0, canvas.width, canvas.height);
}

const CORK = 40;
const CORK_TEETH = 12;

/** Crown cork (spritz, ink outline) with the price in a small pill under it; cork centre = image top + CORK/2. */
function corkImage(label: string): ImageData {
  const font = `600 ${String(PIN_FONT_SIZE)}px ${token("--font-mono")}`;
  const probe = document.createElement("canvas").getContext("2d");
  if (probe) probe.font = font;
  const textWidth = label && probe ? probe.measureText(label).width : 0;
  const pillW = label ? Math.ceil(textWidth + 20) : 0;
  const w = Math.max(CORK + 4, pillW + 4);
  const h = CORK + 4 + (label ? 26 : 0);
  const canvas = document.createElement("canvas");
  canvas.width = w * PIN_RATIO;
  canvas.height = h * PIN_RATIO;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new ImageData(canvas.width, canvas.height);
  ctx.scale(PIN_RATIO, PIN_RATIO);
  const ink = token("--ink");
  const spritz = token("--spritz");
  const cx = w / 2;
  const cy = 2 + CORK / 2;
  ctx.lineJoin = "round";
  ctx.lineWidth = 2;
  ctx.strokeStyle = ink;
  ctx.fillStyle = spritz;
  ctx.beginPath();
  for (let i = 0; i < CORK_TEETH * 2; i++) {
    const r = CORK / 2 - 1 - (i % 2 ? 3 : 0);
    const a = (Math.PI * i) / CORK_TEETH - Math.PI / 2;
    const [x, y] = [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, 7, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
  ctx.fill();
  if (label) {
    const [x0, y0, ph] = [cx - pillW / 2, CORK + 4, 22];
    ctx.fillStyle = spritz;
    ctx.beginPath();
    ctx.moveTo(x0 + ph / 2, y0);
    ctx.arcTo(x0 + pillW, y0, x0 + pillW, y0 + ph, ph / 2);
    ctx.arcTo(x0 + pillW, y0 + ph, x0, y0 + ph, ph / 2);
    ctx.arcTo(x0, y0 + ph, x0, y0, ph / 2);
    ctx.arcTo(x0, y0, x0 + pillW, y0, ph / 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.font = font;
    ctx.fillStyle = token("--on-spritz");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, cx, y0 + ph / 2 + 1);
  }
  return ctx.getImageData(0, 0, canvas.width, canvas.height);
}

export class VenueMap {
  private readonly map: MapLibre;
  private readonly ready: Promise<void>;

  private constructor(container: HTMLElement, style: StyleSpecification) {
    this.map = new MapLibre({
      container,
      style,
      bounds: ITALY,
      attributionControl: false,
      maplibreLogo: false,
      dragRotate: false,
      pitchWithRotate: false,
      touchPitch: false,
      locale: { "Map.Title": it.map.canvas },
    });
    this.map.touchZoomRotate.disableRotation();
    for (const type of ["dragstart", "zoomstart"] as const) {
      this.map.on(type, (e) => {
        if (!e.originalEvent) return; // our own flight, not a gesture
        this.taken = true;
        this.showPlace(null); // the person explores: the searched name has done its job
      });
    }
    this.ready = new Promise((resolve) => {
      // The style is enough: "load" also waits for the tiles, and on a slow network the map would
      // stay on "Carico la mappa…" although it can already be moved and the cells can be read.
      this.map.once("style.load", () => {
        this.addLayers();
        this.bindEvents();
        resolve();
      });
    });
    // Bancone and Fuori orario follow the hour (D-27, ADR 0025): the style is swapped, layers and pins are
    // put back from memory, nothing is requested from /api or /data.
    window.addEventListener(THEME_EVENT, () => {
      void this.switchTheme();
    });
  }

  static async create(container: HTMLElement): Promise<VenueMap> {
    // The pins are drawn on canvas: the mono font must be ready or they would use the fallback.
    await document.fonts
      .load(`600 ${String(PIN_FONT_SIZE)}px ${token("--font-mono")}`)
      .catch(() => []);
    const map = new VenueMap(container, await loadStyle());
    await map.ready;
    return map;
  }

  private addLayers() {
    const map = this.map;
    const dotFill = token("--map-pill-bg");
    const empty = { type: "FeatureCollection" as const, features: [] };
    // Bars without a price are clustered; priced bars never are, so prices stay readable wherever
    // bars are drawn (SPEC 1: the map must not look empty) and are drawn above the clusters.
    map.addSource("venues", {
      type: "geojson",
      data: empty,
      cluster: true,
      clusterMaxZoom: 14,
      clusterRadius: 44,
    });
    map.addSource("prices", { type: "geojson", data: empty });
    const isCluster: ExpressionSpecification = ["has", "point_count"];
    const isVenue: ExpressionSpecification = ["!", isCluster];
    map.addLayer({
      id: "clusters",
      type: "circle",
      minzoom: BARS_FROM_ZOOM,
      source: "venues",
      filter: isCluster,
      paint: {
        "circle-color": token(LOOK.cluster.fill),
        "circle-stroke-color": token(LOOK.cluster.stroke),
        "circle-stroke-width": LOOK.cluster.width,
        "circle-radius": ["step", ["get", "point_count"], 14, 20, 17, 100, 20],
      },
    });
    map.addLayer({
      id: "cluster-count",
      type: "symbol",
      minzoom: BARS_FROM_ZOOM,
      source: "venues",
      filter: isCluster,
      layout: {
        "text-field": ["get", "point_count_abbreviated"],
        "text-font": FONT,
        "text-size": TEXT_SIZE,
        // A circle without its number is meaningless: always draw the count.
        "text-allow-overlap": true,
        "text-ignore-placement": true,
      },
      paint: { "text-color": token(LOOK.cluster.text) },
    });
    map.addLayer({
      id: "venue-dot",
      type: "circle",
      minzoom: BARS_FROM_ZOOM,
      source: "venues",
      filter: isVenue,
      paint: {
        "circle-radius": LOOK.dot.radius,
        "circle-color": token(LOOK.dot.fill),
        "circle-stroke-color": token(LOOK.dot.stroke),
        "circle-stroke-width": LOOK.dot.width,
      },
    });
    // Where "Vicino a me" found the device (D-33): a small dot under the prices, drawn here only.
    // A faint halo around it: it must differ from a bar dot by shape, not by colour only (WCAG 1.4.1).
    map.addSource("me", { type: "geojson", data: this.meData() });
    map.addLayer({
      id: "me-ring",
      type: "circle",
      source: "me",
      paint: { "circle-radius": 12, "circle-color": token("--map-me"), "circle-opacity": 0.25 },
    });
    map.addLayer({
      id: "me-dot",
      type: "circle",
      source: "me",
      paint: {
        "circle-radius": 6,
        "circle-color": token("--map-me"),
        "circle-stroke-color": dotFill,
        "circle-stroke-width": 2,
      },
    });
    map.addLayer({
      id: "venue-price",
      type: "symbol",
      minzoom: BARS_FROM_ZOOM,
      source: "prices",
      layout: { "icon-image": ["get", "pin"] },
    });
    // The selected bar becomes a crown cork with its price under it (brand, 03-mappa.md).
    map.addSource("selected", { type: "geojson", data: empty });
    map.addLayer({
      id: "venue-selected",
      type: "symbol",
      minzoom: BARS_FROM_ZOOM,
      source: "selected",
      layout: {
        "icon-image": ["get", "pin"],
        "icon-anchor": "top",
        "icon-offset": [0, -CORK / 2],
        "icon-allow-overlap": true,
        "icon-ignore-placement": true,
      },
    });
    // Invisible 48 px touch targets for bars and clusters (MASTER: target ≥ 48 px).
    for (const [id, source, filter] of [
      ["venue-hit", "venues", isVenue],
      ["price-hit", "prices", null],
      ["cluster-hit", "venues", isCluster],
    ] as const) {
      map.addLayer({
        id,
        type: "circle",
        minzoom: BARS_FROM_ZOOM,
        source,
        ...(filter ? { filter } : {}),
        paint: { "circle-radius": 24, "circle-opacity": 0 },
      });
    }
  }

  /** Listeners keyed by layer id survive a style swap, so they are bound once. */
  private bindEvents() {
    const map = this.map;
    for (const id of ["venue-hit", "price-hit", "cluster-hit"]) {
      map.on("mouseenter", id, () => (map.getCanvas().style.cursor = "pointer"));
      map.on("mouseleave", id, () => (map.getCanvas().style.cursor = ""));
    }
    map.on("click", "cluster-hit", (e) => {
      if (this.barAt(e.point)) return; // a bar was tapped, not the circle beside it
      const id = e.features?.[0]?.properties.cluster_id as number | undefined;
      const source = map.getSource<GeoJSONSource>("venues");
      if (id === undefined || !source) return;
      void source.getClusterExpansionZoom(id).then((zoom) => {
        this.moveTo(e.lngLat.lat, e.lngLat.lng, zoom);
      });
    });
  }

  view(): MapView {
    const b = this.map.getBounds();
    const center = this.map.getCenter();
    return {
      zoom: this.map.getZoom(),
      lat: center.lat,
      lon: center.lng,
      south: b.getSouth(),
      west: b.getWest(),
      north: b.getNorth(),
      east: b.getEast(),
    };
  }

  /** `byCard` is true when the move was asked by a card of the map (`glideTo`), not by a person. */
  onMove(listener: (view: MapView, byCard: boolean) => void) {
    this.map.on("moveend", (e) => {
      listener(this.view(), "card" in e);
    });
  }

  /**
   * To the bar of the card just swiped: same zoom, `offsetY` pixels off the middle (the free part of the
   * map). The move carries `card`, so the list of cards is not made again while it is being swiped.
   */
  glideTo(lat: number, lon: number, offsetY: number) {
    this.showPlace(null);
    this.moveId++; // a flight still under way must not come back to its own target
    this.map.easeTo(
      { center: [lon, lat], offset: [0, offsetY], duration: reducedMotion() ? 0 : 350 },
      { card: true },
    );
  }

  /**
   * Price labels actually drawn after each render settles, and how many other bar marks (dots,
   * clusters, the selected cork) are drawn with them (exposed in the DOM for tests).
   */
  onRendered(listener: (labels: string[], marks: number) => void) {
    this.renderedListener = listener;
    this.map.on("idle", () => {
      this.reportRendered();
    });
  }

  private renderedListener: ((labels: string[], marks: number) => void) | null = null;

  private reportRendered() {
    const features = this.map.queryRenderedFeatures({ layers: ["venue-price"] });
    const marks = this.map.queryRenderedFeatures({
      layers: ["clusters", "venue-dot", "venue-selected"],
    }).length;
    this.renderedListener?.(
      [...new Set(features.map((f) => String(f.properties.label)))].sort(),
      marks,
    );
    const drawn =
      this.me && this.map.queryRenderedFeatures({ layers: ["me-ring", "me-dot"] }).length === 2;
    const at = drawn && this.me ? this.map.project([this.me.lon, this.me.lat]) : null;
    this.meListener?.(at ? { x: at.x, y: at.y } : null);
  }

  /** Screen point of the position dot once drawn, null when absent (exposed in the DOM for tests). */
  onMeRendered(listener: (at: { x: number; y: number } | null) => void) {
    this.meListener = listener;
  }

  private meListener: ((at: { x: number; y: number } | null) => void) | null = null;

  private me: { lat: number; lon: number } | null = null;

  private meData() {
    const me = this.me;
    return {
      type: "FeatureCollection" as const,
      features: me
        ? [
            {
              type: "Feature" as const,
              geometry: { type: "Point" as const, coordinates: [me.lon, me.lat] },
              properties: {},
            },
          ]
        : [],
    };
  }

  /** Puts the position dot where the device was found; it stays there until the next call (D-33). */
  setMe(me: { lat: number; lon: number } | null) {
    this.me = me;
    void this.map.getSource<GeoJSONSource>("me")?.setData(this.meData());
    this.map.once("idle", () => {
      this.reportRendered();
    });
    this.map.triggerRepaint();
  }

  onVenueClick(listener: (key: string, cell: string) => void) {
    this.map.on("click", (e) => {
      const bar = this.barAt(e.point);
      if (bar) listener(bar.key, bar.cell);
    });
  }

  /**
   * The one bar under a tap: the 48 px targets of neighbours overlap, so a price comes before a dot and
   * the nearest before the others.
   */
  private barAt(point: { x: number; y: number }): VenuePoint | undefined {
    for (const layer of ["price-hit", "venue-hit"]) {
      const hits = this.map
        .queryRenderedFeatures([point.x, point.y], { layers: [layer] })
        .map((f) => String(f.properties.key));
      const away = (p: VenuePoint) => {
        const at = this.map.project([p.lon, p.lat]);
        return Math.hypot(at.x - point.x, at.y - point.y);
      };
      const [nearest] = this.points
        .filter((p) => hits.includes(p.key))
        .sort((a, b) => away(a) - away(b));
      if (nearest) return nearest;
    }
    return undefined;
  }

  private points: VenuePoint[] = [];

  private selectedKey: string | null = null;

  /** Swaps the style for the other theme and puts layers and pins back from memory (MB-06). */
  private async switchTheme() {
    const style = await loadStyle();
    this.map.once("style.load", () => {
      this.addLayers();
      this.setVenues(this.points);
    });
    this.map.setStyle(style);
  }

  /** The bar whose sheet is open becomes a crown cork; null puts its pin back. */
  setSelected(key: string | null) {
    this.selectedKey = key;
    this.applySelected();
    const chosen = key !== null && key !== this.landed;
    this.landed = key;
    if (chosen && LOOK.drop && !reducedMotion()) this.dropCork();
  }

  /** The bar whose cork has already come down: drawing it again does not repeat the movement. */
  private landed: string | null = null;

  /** The crown cork lands on its bar: from a little above, without a transition, then down with one. */
  private dropCork() {
    const map = this.map;
    const lift = (y: number, duration: number) => {
      if (!map.getLayer("venue-selected")) return;
      map.setPaintProperty("venue-selected", "icon-translate-transition", { duration, delay: 0 });
      map.setPaintProperty("venue-selected", "icon-translate", [0, y]);
    };
    lift(-LOOK.drop, 0);
    map.once("render", () => {
      lift(0, 260);
    });
  }

  private applySelected() {
    const map = this.map;
    if (!map.getLayer("venue-selected")) return;
    const key = this.selectedKey;
    const point = key ? this.points.find((p) => p.key === key) : undefined;
    const keyIs: ExpressionSpecification = ["==", ["get", "key"], key ?? ""];
    map.setFilter("venue-price", point ? ["!", keyIs] : null);
    map.setFilter(
      "venue-dot",
      point ? ["all", ["!", ["has", "point_count"]], ["!", keyIs]] : ["!", ["has", "point_count"]],
    );
    let pin = "";
    if (point) {
      pin = `cork-${theme()}-${point.label}`;
      if (!map.hasImage(pin)) map.addImage(pin, corkImage(point.label), { pixelRatio: PIN_RATIO });
    }
    void map.getSource<GeoJSONSource>("selected")?.setData({
      type: "FeatureCollection",
      features: point
        ? [
            {
              type: "Feature",
              geometry: { type: "Point", coordinates: [point.lon, point.lat] },
              properties: { pin },
            },
          ]
        : [],
    });
  }

  /** Draws the pin images a set of points needs, before the layer asks for them. */
  private ensurePins(points: VenuePoint[]) {
    for (const p of points) {
      if (!p.label) continue;
      const name = pinName(p.tier, p.stale, p.label);
      if (this.map.hasImage(name)) continue;
      this.map.addImage(name, pinImage(p.tier, p.stale, p.label), { pixelRatio: PIN_RATIO });
    }
  }

  setVenues(points: VenuePoint[]) {
    this.points = points;
    this.ensurePins(points);
    const collection = (list: VenuePoint[]) => ({
      type: "FeatureCollection" as const,
      features: list.map((p) => ({
        type: "Feature" as const,
        geometry: { type: "Point" as const, coordinates: [p.lon, p.lat] },
        properties: {
          key: p.key,
          cell: p.cell,
          label: p.label,
          pin: p.label ? pinName(p.tier, p.stale, p.label) : "",
        },
      })),
    });
    void this.map
      .getSource<GeoJSONSource>("venues")
      ?.setData(collection(points.filter((p) => !p.label)));
    void this.map
      .getSource<GeoJSONSource>("prices")
      ?.setData(collection(points.filter((p) => p.label)));
    // "idle" (sources loaded and drawn) does not always fire again after setData in WebKit:
    // repaint, then report what is drawn.
    this.applySelected();
    this.map.once("idle", () => {
      this.reportRendered();
    });
    this.map.triggerRepaint();
  }

  /** The name the map has for a screen reader, when the language changes (SPEC 7.11). */
  setLabel(text: string) {
    this.map.getCanvas().setAttribute("aria-label", text);
  }

  /** The last move asked for, and whether a person has taken the map since. */
  private moveId = 0;
  private taken = false;

  /**
   * Flies to a point. `offsetY` puts it that many pixels below (or above, if negative) the middle of
   * the map: the middle of the part a sheet or the overlays leave free, so what was searched is seen.
   */
  moveTo(lat: number, lon: number, zoom: number, offsetY = 0, label?: string) {
    this.showPlace(label === undefined ? null : { lat, lon, name: label });
    const target = {
      center: [lon, lat] as [number, number],
      zoom,
      offset: [0, offsetY] as [number, number],
    };
    // Without an offset, jumpTo as before 1.22: the app tests run with reduced motion and must see the
    // same synchronous jump they always saw. easeTo is needed only to honour an offset.
    const jump = () => {
      if (offsetY === 0) this.map.jumpTo({ center: target.center, zoom });
      else this.map.easeTo({ ...target, duration: 0 });
    };
    if (reducedMotion()) {
      jump();
      return;
    }
    const id = ++this.moveId;
    this.taken = false;
    this.map.flyTo({ ...target, duration: 800 });
    // A flight that is cut short or never finishes (slow frames, a resize, WebKit under load) must
    // still end on the target, or the app stays zoomed out with "Avvicinati…" for good. Unless a
    // person took the map in the meantime, it jumps there.
    window.setTimeout(() => {
      if (id !== this.moveId || this.taken) return;
      const canvas = this.map.getCanvas();
      const at = this.map.project([lon, lat]);
      const there =
        Math.abs(this.map.getZoom() - zoom) < 0.3 &&
        Math.abs(at.x - canvas.clientWidth / 2) < 24 &&
        Math.abs(at.y - (canvas.clientHeight / 2 + offsetY)) < 24;
      if (!there) jump();
    }, 2500);
  }

  private placeLabel: Marker | null = null;

  /**
   * The name of a searched city written where the map landed, so the word searched is in the middle
   * of what is seen (SPEC 7.6). Text only, not focusable, gone at the first gesture or the next move.
   */
  private showPlace(place: { lat: number; lon: number; name: string } | null) {
    this.placeLabel?.remove();
    this.placeLabel = null;
    if (!place) return;
    const element = document.createElement("span");
    element.className = "map__place";
    element.dataset.testid = "searched-place";
    element.textContent = place.name;
    this.placeLabel = new Marker({ element, anchor: "center" })
      .setLngLat([place.lon, place.lat])
      .addTo(this.map);
  }
}
