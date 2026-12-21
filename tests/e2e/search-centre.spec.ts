import { expect, type Page } from "@playwright/test";
import { test } from "./fixtures";
import { mapRegion } from "./helpers";

// What was searched lands where it is seen (SPEC 7.6): a city in the middle of the part of the map
// that the controls at the top and the attribution leave free, a bar in the middle of what the bar
// page leaves free above it. Before, the bar was put in the middle of the whole map, under the page.
// Read-only: no price is written. Fixture: Milano centro.

const box = (page: Page) => page.getByRole("combobox", { name: "Cerca una città o un bar" });
const options = (page: Page) =>
  page.getByRole("listbox", { name: "Risultati" }).getByRole("option");
const openSearch = (page: Page) => page.getByRole("button", { name: "Cerca città o bar" }).click();

const MILANO = { lat: 45.46419, lon: 9.18963 };
const CAMPARINO = { lat: 45.46492, lon: 9.18988 };

/** Web Mercator y of a latitude, in tiles of 512 px at zoom 0 (MapLibre). */
const mercY = (lat: number) => {
  const s = Math.sin((lat * Math.PI) / 180);
  return (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * 512;
};

/** Where a point is drawn on the screen, from the centre and zoom the map exposes. */
async function onScreen(page: Page, at: { lat: number; lon: number }) {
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

/** The map has stopped at this zoom (the flight is over). */
async function settledAt(page: Page, zoom: number) {
  let last = "";
  await expect
    .poll(
      async () => {
        const now = `${String(await mapRegion(page).getAttribute("data-zoom"))} ${String(await mapRegion(page).getAttribute("data-center"))}`;
        const still = now === last;
        last = now;
        return still ? Number(now.split(" ")[0]) : -1;
      },
      { timeout: 20_000, intervals: [400] },
    )
    .toBeCloseTo(zoom, 0);
}

const bottomOf = async (page: Page, selector: string) => {
  const b = await page.locator(selector).first().boundingBox();
  return b ? b.y + b.height : 0;
};

test("a searched city lands in the middle of the map (the bars of «Aggiungi prezzo» are nearest to it, M2-07)", async ({
  page,
}, info) => {
  await page.goto("/");
  await openSearch(page);
  await box(page).fill("milano");
  await options(page)
    .filter({ hasText: /^Milano/ })
    .first()
    .click();
  await expect(page.getByRole("dialog", { name: "Cerca" })).toHaveCount(0);
  await settledAt(page, 14);
  const point = await onScreen(page, MILANO);
  const map = await page.locator(".map").boundingBox();
  if (!map) throw new Error("no map");
  await page.screenshot({ path: info.outputPath("citta-centrata.png") });
  expect(Math.abs(point.x - (map.x + map.width / 2))).toBeLessThan(4);
  expect(Math.abs(point.y - (map.y + map.height / 2))).toBeLessThan(4);
});

test("a searched bar lands above its page, not under it", async ({ page }, info) => {
  await page.goto("/");
  await openSearch(page);
  await box(page).fill("campar");
  await options(page).filter({ hasText: "Camparino in Galleria" }).click();
  const sheet = page.getByRole("dialog", { name: "Camparino in Galleria" });
  await expect(sheet).toBeVisible();
  await expect(
    sheet.getByText("Nessun prezzo ancora.").or(sheet.locator(".price")),
  ).not.toHaveCount(0);
  await settledAt(page, 17);
  const point = await onScreen(page, CAMPARINO);
  const top = Math.max(await bottomOf(page, ".map__lang"), await bottomOf(page, ".map__list"));
  const page_ = await sheet.boundingBox();
  if (!page_) throw new Error("no sheet");
  await page.screenshot({ path: info.outputPath("bar-sopra-la-scheda.png") });
  // With its prices the page is tall: the bar goes in the strip left above it, under the controls
  // when the strip is narrower than a pin (it was in the middle of the map, behind the page).
  const map = await page.locator(".map").boundingBox();
  expect(point.y).toBeGreaterThan((map?.y ?? 0) + 10);
  expect(point.y).toBeLessThan(page_.y - 10);
  expect(point.y).toBeGreaterThan(Math.min(top, page_.y - 48));
  expect(Math.abs(point.x - 195)).toBeLessThan(4);
});

test("a bar the admin hid is no dead end: back to the search, and it is not offered again", async ({
  page,
}, info) => {
  await page.route("**/api/prices/u0nd9", (route) =>
    route.fulfill({
      contentType: "application/json",
      json: { p: [], u: [], pend: [], h: ["n13001337602"], g: [] },
    }),
  );
  await page.goto("/");
  await openSearch(page);
  await box(page).fill("campar");
  await options(page).filter({ hasText: "Camparino in Galleria" }).click();
  const gone = page.getByRole("dialog", { name: "Non c'è più" });
  await expect(gone).toBeVisible();
  await expect(gone.getByText("Questo locale non è più sulla mappa.")).toBeVisible();
  // The title is read whole at 390 px: no ellipsis.
  const title = gone.getByRole("heading", { name: "Non c'è più" });
  expect(await title.evaluate((h) => h.scrollWidth <= h.clientWidth)).toBe(true);
  await page.screenshot({ path: info.outputPath("locale-tolto.png") });
  await gone.getByRole("button", { name: "Cerca un altro locale" }).click();
  await expect(box(page)).toHaveValue("campar");
  await expect(box(page)).toBeFocused();
  // SPEC 1.24: «campar» is one letter off «Camar…», so a near name is offered instead of «Non trovo».
  await expect(options(page).filter({ hasText: "Camarillo Brillo" })).toBeVisible();
  await expect(options(page).filter({ hasText: "Camparino in Galleria" })).toHaveCount(0);
});

test("a hidden bar opened from a link offers a new search", async ({ page }) => {
  await page.route("**/api/prices/u0nd9", (route) =>
    route.fulfill({
      contentType: "application/json",
      json: { p: [], u: [], pend: [], h: ["n13001337602"], g: [] },
    }),
  );
  await page.goto("/bar/n13001337602?c=u0nd9");
  const gone = page.getByRole("dialog", { name: "Non c'è più" });
  await expect(gone.getByText("Questo locale non è più sulla mappa.")).toBeVisible();
  await expect(gone.getByRole("button", { name: "Cerca un altro locale" })).toBeVisible();
});

test.describe("with the position already granted", () => {
  test.use({
    geolocation: { latitude: 45.46437, longitude: 9.18951 },
    permissions: ["geolocation"],
  });

  test("each bar found says how far it is, and nothing is sent", async ({ page }) => {
    const api: string[] = [];
    await page.goto("/");
    await page.getByRole("button", { name: "Vicino a me" }).click();
    await expect
      .poll(async () => Number(await mapRegion(page).getAttribute("data-zoom")))
      .toBeGreaterThan(14);
    page.on("request", (r) => {
      if (new URL(r.url()).pathname.startsWith("/api/")) api.push(r.url());
    });
    await openSearch(page);
    await box(page).fill("campar");
    // Duomo to the Galleria: about 60 m.
    await expect(options(page).filter({ hasText: "Camparino in Galleria" })).toContainText(
      /Bar · Milano · \d+ m/,
    );
    expect(api.every((url) => !/45\.46|9\.18/.test(url))).toBe(true);
  });
});

test("the searched city's name is written where the map landed, until the map is moved", async ({
  page,
}) => {
  await page.goto("/");
  await openSearch(page);
  await box(page).fill("milano");
  await options(page)
    .filter({ hasText: /^Milano/ })
    .first()
    .click();
  await settledAt(page, 14);
  const label = page.getByTestId("searched-place");
  await expect(label).toHaveText("Milano");
  const at = await label.boundingBox();
  const point = await onScreen(page, MILANO);
  if (!at) throw new Error("no label");
  expect(Math.abs(at.x + at.width / 2 - point.x)).toBeLessThan(4);
  expect(Math.abs(at.y + at.height / 2 - point.y)).toBeLessThan(4);
  // Not a control: nothing to focus or tap.
  expect(await label.getAttribute("tabindex")).toBeNull();
  const map = await page.locator(".map").boundingBox();
  if (!map) throw new Error("no map");
  await page.mouse.move(map.x + 100, map.y + 300);
  await page.mouse.down();
  await page.mouse.move(map.x + 160, map.y + 360, { steps: 5 });
  await page.mouse.up();
  await expect(label).toHaveCount(0);
});

// SPEC 1.23: on iPhone Safari the keyboard covers the lower half of the screen without shortening the
// page. A search sheet anchored at the bottom grew upward with its results, so the field and the first
// result ended above the screen. The search opens from the top: typing never moves the field, the first
// result sits right under it, above where the keyboard would be, and the rest is reached scrolling down.
test("the search opens from the top: the field stays put and the first result is right under it, above the keyboard", async ({
  page,
}) => {
  await page.goto("/");
  await openSearch(page);
  const field = box(page);
  await expect(field).toBeFocused();
  const before = await field.boundingBox();
  if (!before) throw new Error("no field");
  // The iPhone keyboard with its bar of suggestions takes about the lower 45% of an 844 px screen.
  const keyboardTop = (page.viewportSize()?.height ?? 844) * 0.55;
  expect(before.y).toBeGreaterThanOrEqual(0);
  expect(before.y + before.height).toBeLessThan(keyboardTop);

  for (const typed of ["m", "mi", "mil", "milan"]) {
    await field.fill(typed);
    if (typed.length < 2) continue;
    await expect(options(page).first()).toContainText("Milano");
    const now = await field.boundingBox();
    const first = await options(page).first().boundingBox();
    if (!now || !first) throw new Error("no box");
    expect(Math.abs(now.y - before.y), `the field moved with "${typed}"`).toBeLessThanOrEqual(1);
    expect(first.y).toBeGreaterThanOrEqual(now.y + now.height - 1);
    expect(
      first.y + first.height,
      `the first result is under the keyboard with "${typed}"`,
    ).toBeLessThan(keyboardTop);
  }

  // Scrolled down to the last result, a new query brings the first one back.
  await field.fill("mil");
  await expect(options(page).first()).toContainText("Milano");
  await options(page).last().scrollIntoViewIfNeeded();
  await field.fill("mila");
  await expect(options(page).first()).toBeInViewport();
  await expect(field).toBeInViewport();
});
