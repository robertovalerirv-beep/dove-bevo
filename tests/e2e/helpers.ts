import { expect, type Page } from "@playwright/test";

export const DUOMO = { latitude: 45.46437, longitude: 9.18951 };

/** The map region exposes its zoom (DOM only, never sent) and a polite status line. */
export const mapRegion = (page: Page) => page.getByRole("region", { name: "Mappa", exact: true });
export const mapStatus = (page: Page) => page.getByTestId("map-status");

export async function zoomOf(page: Page): Promise<number> {
  return Number(await mapRegion(page).getAttribute("data-zoom"));
}

export async function waitForBars(page: Page) {
  await expect(mapStatus(page)).toHaveText(/\d+ bar su [1-9]\d* qui hanno un prezzo/, {
    timeout: 30_000,
  });
}

/** Opens the city search and moves the map to Milano. */
export async function goToMilano(page: Page) {
  await page.getByRole("button", { name: "Cerca città o bar" }).click();
  await milanoFromOpenSearch(page);
}

/** The city search is already open (e.g. after a failed "Vicino a me"). */
export async function milanoFromOpenSearch(page: Page) {
  await page.getByRole("combobox", { name: "Cerca una città o un bar" }).fill("milano");
  // The list is redrawn while the places and the bar fragment arrive: under load a click can land
  // on a row that was just replaced and do nothing. The choice has worked once the search is closed.
  await expect(async () => {
    const search = page.getByRole("dialog", { name: "Cerca" });
    if (await search.count()) {
      await page
        .getByRole("listbox", { name: "Risultati" })
        .getByRole("option", { name: /^Milano/ })
        .first()
        .click({ timeout: 5_000 });
    }
    await expect(search).toHaveCount(0, { timeout: 3_000 });
  }).toPass({ timeout: 30_000 });
  await waitForBars(page);
}

/**
 * Fixes the hour of the page clock (the theme follows it: Bancone by day, Fuori orario from 21:30,
 * ADR 0025). The day stays today's, so nothing that depends on the date changes; timers keep running.
 */
export async function atHour(page: Page, hour: number, minute = 0) {
  const when = new Date();
  when.setHours(hour, minute, 0, 0);
  await page.clock.setFixedTime(when);
}

export const THEME_HOURS = { light: 12, dark: 22 } as const;

/** The nine drinks of «Scegli cosa bere», in the order of the list. */
export const DRINK_NAMES = [
  "Birra media",
  "Spritz",
  "Negroni",
  "Sbagliato",
  "Gin tonic",
  "Americano",
  "Calice di vino",
  "Analcolico",
  "Acqua",
] as const;

export const drinkMenuButton = (page: Page) =>
  page.getByRole("button", { name: /^Scegli cosa bere/ });
export const drinkList = (page: Page) => page.getByRole("group", { name: "Drink" });

/** Opens the list of drinks if it is closed. */
export async function openDrinkMenu(page: Page) {
  const button = drinkMenuButton(page);
  if ((await button.getAttribute("aria-expanded")) !== "true") await button.click();
  await expect(drinkList(page)).toBeVisible();
}

/** Chooses exactly these drinks on the map (the first one is kept checked while the others change) and closes the list. */
export async function chooseDrinks(page: Page, ...names: (typeof DRINK_NAMES)[number][]) {
  await openDrinkMenu(page);
  const list = drinkList(page);
  const toggle = async (name: string, wanted: boolean) => {
    const box = list.getByRole("checkbox", { name });
    if ((await box.isChecked()) !== wanted) await list.locator("label", { hasText: name }).click();
    if (wanted) await expect(box).toBeChecked();
    else await expect(box).not.toBeChecked();
  };
  for (const name of names) await toggle(name, true); // the wanted first: the last check cannot go
  for (const name of DRINK_NAMES) if (!names.includes(name)) await toggle(name, false);
  await drinkMenuButton(page).click();
  await expect(list).toBeHidden();
}

/**
 * A tap on the picture of the map that starts it, away from the button in the centre (D-37): a tap
 * in the middle lands on that button, which starts the map too (map-start.spec.ts).
 */
export async function tapMap(page: Page) {
  await page
    .getByRole("button", { name: "Esplora la mappa" })
    .click({ position: { x: 40, y: 160 } });
}

/** Targets under 48 px: inline links in a text, the map attribution and MapLibre's own controls are exempt. */
export async function smallTargets(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const out: string[] = [];
    const sel =
      'button, a[href], select, textarea, input:not([type="checkbox"]):not([type="radio"]), [role="option"]';
    for (const el of document.querySelectorAll<HTMLElement>(sel)) {
      if (el.closest(".maplibregl-ctrl, .map__attribution, .sr-only, [inert]")) continue;
      if (el.matches("p a, li > a:not(.btn)") && el.closest("p")) continue;
      const box = el.getBoundingClientRect();
      if (box.width === 0 || box.height === 0) continue; // not shown
      if (box.width < 47.5 || box.height < 47.5)
        out.push(
          `${el.tagName.toLowerCase()} "${(el.getAttribute("aria-label") ?? el.textContent).trim().slice(0, 30)}" ${String(Math.round(box.width))}×${String(Math.round(box.height))}`,
        );
    }
    return out;
  });
}

// Turnstile is Cloudflare's script: replaced by a stub that answers with the public dummy token.
// The local Worker verifies it with Cloudflare's always-pass test secret (wrangler.jsonc vars).
const TURNSTILE_STUB = `window.turnstile = {
  render(el, o) { setTimeout(() => o.callback("XXXX.DUMMY.TOKEN.XXXX"), 50); return "w"; },
  remove() {}, reset() {},
};`;

/** A Turnstile that never passes: the check fails as on a phone Cloudflare does not trust. */
const TURNSTILE_FAILING = `window.turnstile = {
  render(el, o) { setTimeout(() => o["error-callback"](), 50); return "w"; },
  remove() {}, reset() {},
};`;

export async function stubTurnstile(page: Page, failing = false): Promise<string[]> {
  const requests: string[] = [];
  await page.route("https://challenges.cloudflare.com/**", (route) => {
    requests.push(route.request().url());
    void route.fulfill({
      contentType: "text/javascript",
      body: failing ? TURNSTILE_FAILING : TURNSTILE_STUB,
    });
  });
  return requests;
}

/** What a stubbed write answers: JSON, or a raw body (e.g. the app page) with its headers. */
export interface StubAnswer {
  status: number;
  json?: unknown;
  body?: string;
  contentType?: string;
  headers?: Record<string, string>;
}

/**
 * Answers `POST /api/session` and `POST /api/prices` in place of the Worker, so a test can walk the whole
 * saving flow (and its errors) without writing to the shared local D1. The bodies sent are collected.
 */
export async function stubWrites(
  page: Page,
  answer: () => StubAnswer = () => ({
    status: 200,
    json: { results: [{ status: "active" }] },
  }),
): Promise<unknown[]> {
  const sent: unknown[] = [];
  await page.route("**/api/session", (route) =>
    route.request().method() === "POST"
      ? route.fulfill({ status: 200, json: {} })
      : route.continue(),
  );
  await page.route("**/api/prices", (route) => {
    if (route.request().method() !== "POST") return route.continue();
    sent.push(route.request().postDataJSON());
    return route.fulfill(answer());
  });
  return sent;
}

/** Web Mercator y of a latitude, in tiles of 512 px at zoom 0 (MapLibre). */
const mercY = (lat: number) => {
  const s = Math.sin((lat * Math.PI) / 180);
  return (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * 512;
};

/** Where a point is drawn on the screen, from the centre and zoom the map exposes. */
export async function onScreen(page: Page, at: { lat: number; lon: number }) {
  const region = mapRegion(page);
  const [lat, lon] = ((await region.getAttribute("data-center")) ?? "").split(",").map(Number);
  const zoom = Number(await region.getAttribute("data-zoom"));
  const map = await page.locator(".map").boundingBox();
  if (!map || lat === undefined || lon === undefined) throw new Error("no map");
  const scale = 2 ** zoom;
  return {
    x: map.x + map.width / 2 + ((at.lon - lon) / 360) * 512 * scale,
    y: map.y + map.height / 2 + (mercY(at.lat) - mercY(lat)) * scale,
  };
}
