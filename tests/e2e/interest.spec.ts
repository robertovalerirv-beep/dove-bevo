import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import type { InterestList, VenueReport } from "../../src/shared/api-types";
import { test } from "./fixtures";
import { waitForBars } from "./helpers";

// Interest in each bar for the admin (SPEC 1.21, ADR 0054): MI-01 on the public page, MI-02 and MI-03
// in /admin. The Worker side (checks, once per address, Access) is in tests/worker/interest.test.ts;
// here the admin API is simulated, as in admin.spec.ts (no Cloudflare Access locally).

const CAMPARINO = "n13001337602"; // «Camparino in Galleria», fixture cell u0nd9
const BISTROT = "n2420779240"; // «Bistrot Duomo», same cell
const AXE = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

/** Records what the page hands to sendBeacon (WebKit does not expose a beacon's body to Playwright). */
async function recordBeacons(page: Page) {
  await page.addInitScript(() => {
    const sent: Promise<string>[] = [];
    (window as unknown as { __beacons: typeof sent }).__beacons = sent;
    navigator.sendBeacon = (_url, data) => {
      sent.push((data as Blob).text());
      return true;
    };
  });
  return async (names: string[]) => {
    await page.evaluate(() => {
      Object.defineProperty(document, "visibilityState", { value: "hidden", configurable: true });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    const bodies = await page.evaluate(async () =>
      Promise.all((window as unknown as { __beacons: Promise<string>[] }).__beacons),
    );
    return bodies
      .flatMap((b) => (JSON.parse(b) as { events: { e: string; p?: unknown }[] }).events)
      .filter((e) => names.includes(e.e));
  };
}

test("MI-01 a bar page says where it was opened from, and a tap on «Indicazioni» is counted", async ({
  page,
}) => {
  const events = await recordBeacons(page);
  await page.goto("/");
  // From the name search.
  await page.getByRole("button", { name: "Cerca città o bar" }).click();
  await page.getByRole("combobox", { name: "Cerca una città o un bar" }).fill("campar");
  await page
    .getByRole("listbox", { name: "Risultati" })
    .getByRole("option")
    .filter({ hasText: "Camparino in Galleria" })
    .click();
  const sheet = page.getByRole("dialog", { name: "Camparino in Galleria" });
  await expect(sheet).toBeVisible();
  // «Indicazioni» leaves for a maps site: the test keeps the page and only checks what is counted.
  const directions = sheet.getByRole("link", { name: "Indicazioni" });
  await directions.evaluate((a) => {
    a.removeAttribute("target");
    a.addEventListener("click", (e) => {
      e.preventDefault();
    });
  });
  await directions.click();
  await page.keyboard.press("Escape");
  await expect(sheet).toHaveCount(0);
  // From the map's «Elenco»: no origin.
  await waitForBars(page);
  await page.getByRole("button", { name: "Elenco" }).click();
  const other = page
    .getByRole("dialog", { name: "Bar nella zona" })
    .getByRole("link")
    .filter({ hasNotText: "Camparino in Galleria" })
    .first();
  const otherKey = /\/bar\/([^?]+)/.exec((await other.getAttribute("href")) ?? "")?.[1];
  await other.click();
  await expect(page.locator(".bar__actions")).toBeVisible();

  expect(await events(["venue_viewed", "directions"])).toEqual([
    { e: "venue_viewed", p: { venue: CAMPARINO, cell: "u0nd9", from: "search" } },
    { e: "directions", p: { venue: CAMPARINO, cell: "u0nd9" } },
    { e: "venue_viewed", p: { venue: otherKey, cell: "u0nd9" } },
  ]);
});

test("MI-01 a visit that starts on a bar's address counts it as from a link, once", async ({
  page,
}) => {
  const events = await recordBeacons(page);
  await page.goto(`/bar/${CAMPARINO}?c=u0nd9`);
  const sheet = page.getByRole("dialog", { name: "Camparino in Galleria" });
  await expect(sheet).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(sheet).toHaveCount(0); // it slides out first (SPEC 1.25)
  await page.evaluate((key) => {
    history.pushState(null, "", `/bar/${key}?c=u0nd9`);
    dispatchEvent(new PopStateEvent("popstate"));
  }, CAMPARINO);
  await expect(sheet).toBeVisible();
  expect(await events(["venue_viewed"])).toEqual([
    { e: "venue_viewed", p: { venue: CAMPARINO, cell: "u0nd9", from: "link" } },
  ]);
});

// ---- /admin: «Locali da agganciare» and the report of one bar (MI-02, MI-03) ----

const LIST: InterestList = {
  since: "2026-11-11",
  rows: [
    [BISTROT, "u0nd9", 42, 9, 12, 7],
    [CAMPARINO, "u0nd9", 30, 4, 20, 1],
    ["n999999999", "u0nd9", 3, 0, 0, 0],
  ],
  priced: [CAMPARINO],
};
const REPORT: VenueReport = {
  months: [
    ["2026-12", 18, 3, 9, 2],
    ["2026-11", 25, 4, 11, 5],
  ],
  last30: [30, 4, 20, 1],
  previous30: [12, 1, 5, 0],
  first: "2026-11-02",
  entered: 6,
  entered90: 4,
};
const OVERVIEW = { reports: [], venues: [], hidden: [], prices: [] };

async function fakeAdmin(page: Page) {
  const asked: string[] = [];
  await page.route("**/api/admin/**", async (route) => {
    const url = new URL(route.request().url());
    asked.push(url.pathname + url.search);
    if (url.pathname === "/api/admin/interest") await route.fulfill({ json: LIST });
    else if (url.pathname.startsWith("/api/admin/venue/")) await route.fulfill({ json: REPORT });
    else if (url.pathname === "/api/admin/metrics") await route.fulfill({ json: { days: [] } });
    else await route.fulfill({ json: OVERVIEW });
  });
  return asked;
}

test("MI-02 «Locali da agganciare» lists the most opened bars with their names and filters", async ({
  page,
}, info) => {
  const asked = await fakeAdmin(page);
  await page.goto("/admin");
  const section = page.getByTestId("interest-section");
  await expect(section.getByRole("heading", { name: "Locali da agganciare" })).toBeVisible();
  const rows = section.getByRole("row");
  await expect(rows.nth(1)).toContainText("Bistrot Duomo");
  await expect(rows.nth(1)).toContainText("Senza prezzi");
  await expect(rows.nth(2)).toContainText("Camparino in Galleria");
  await expect(rows.nth(2)).toContainText("Con prezzi");
  await expect(rows.nth(3)).toContainText("non trovato nei dati della mappa");
  await expect(rows.nth(1).getByRole("cell").first()).toHaveText("42");
  await page.screenshot({ path: info.outputPath("mi-02-locali.png"), fullPage: true });

  await section.getByLabel("Solo locali senza prezzi").check();
  await expect(section.getByText("Camparino in Galleria")).toHaveCount(0);
  await expect(section.getByText("Bistrot Duomo")).toBeVisible();

  await section.getByLabel("Periodo").selectOption("90");
  await expect.poll(() => asked).toContain("/api/admin/interest?days=90");
  expect(asked).toContain("/api/admin/interest?days=30");

  const axe = await new AxeBuilder({ page })
    .include("[data-testid=interest-section]")
    .withTags(AXE)
    .analyze();
  expect(axe.violations).toEqual([]);

  await section.getByRole("link", { name: "Report di Bistrot Duomo" }).click();
  await expect(page).toHaveURL(new RegExp(`/admin/locale/${BISTROT}\\?c=u0nd9$`));
  await expect(page.getByRole("heading", { level: 1, name: "Bistrot Duomo" })).toBeVisible();
});

test("MI-03 the report of a bar shows its interest, its prices against the zone and its place in the Elenco", async ({
  page,
}, info) => {
  const asked = await fakeAdmin(page);
  await page.goto(`/admin/locale/${CAMPARINO}?c=u0nd9`);
  await expect(
    page.getByRole("heading", { level: 1, name: "Camparino in Galleria" }),
  ).toBeVisible();
  expect(asked).toContain(`/api/admin/venue/${CAMPARINO}`);

  const interest = page.getByRole("table", { name: "Chi cerca questo locale" });
  await expect(interest.getByRole("row", { name: /Aperture della scheda/ })).toContainText("30");
  await expect(interest.getByRole("row", { name: /cercato per nome/ })).toContainText("20");
  await expect(interest.getByRole("row", { name: /Indicazioni/ })).toContainText("4");
  await expect(page.getByText("Dati raccolti dal 2 nov 2026.")).toBeVisible();
  await expect(
    page.getByRole("table", { name: "Interesse mese per mese" }).getByRole("row"),
  ).toHaveCount(3);

  // Prices of the fixture bar against its cell, and its place in the «Elenco» with «Birra media».
  const prices = page.getByRole("table", {
    name: "Prezzi del locale, mediana e posizione nella zona",
  });
  await expect(prices.getByRole("row").nth(1)).toContainText(/€/);
  await expect(prices.getByRole("row").nth(1)).toContainText(/° su \d+/);
  await expect(
    page.getByText(/Con «Birra media», il drink scelto all'apertura, oggi è \d+° su \d+ locali/),
  ).toBeVisible();
  await expect(page.getByText(/Con «Gestore verificato» sarebbe 1°/)).toBeVisible();
  await expect(page.getByText("Prezzi inseriti dai clienti")).toBeVisible();

  await expect(page.getByRole("button", { name: "Stampa o salva in PDF" })).toBeVisible();
  const axe = await new AxeBuilder({ page }).withTags(AXE).analyze();
  expect(axe.violations).toEqual([]);
  // Nothing goes past the right edge at 390 px.
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.screenshot({ path: info.outputPath("mi-03-report.png"), fullPage: true });
  await page.emulateMedia({ media: "print" });
  await expect(page.getByRole("button", { name: "Stampa o salva in PDF" })).toBeHidden();
  await page.screenshot({ path: info.outputPath("mi-03-report-stampa.png"), fullPage: true });
});

test("MI-03 a malformed address or a failed read says so", async ({ page }) => {
  await page.route("**/api/admin/**", (route) => route.fulfill({ status: 500, body: "x" }));
  await page.goto(`/admin/locale/${CAMPARINO}?c=u0nd9`);
  await expect(page.getByRole("status")).toHaveText("Non riesco a preparare il report, riprova.");
  await page.goto("/admin/locale/x1?c=u0nd9");
  await expect(page.getByRole("status")).toHaveText(
    "Indirizzo del report non valido: aprilo da «Locali da agganciare».",
  );
});
