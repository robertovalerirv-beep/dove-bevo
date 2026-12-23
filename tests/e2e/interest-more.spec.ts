import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import type { InterestList, VenueReport } from "../../src/shared/api-types";
import { chooseEnglish } from "./english-helpers";
import { test } from "./fixtures";
import { goToMilano, mapRegion } from "./helpers";

// SPEC 1.21 (ADR 0054), the clauses of MI-01…MI-04 that interest.spec.ts does not cover: no origin from
// a map pin (also after a bar link that never loaded), the «Verificato» state and its filter, the
// report's median, judgement, verified neighbours, confirmations and stale prices, and /privacy in the
// two languages. The admin API is simulated, as in interest.spec.ts (no Cloudflare Access locally).

const CAMPARINO = "n13001337602"; // «Camparino in Galleria», fixture cell u0nd9
const BISTROT = "n2420779240"; // «Bistrot Duomo»
const VESTA = "n10013246997";
const BISTROT_ITALIA = "n10081337586";
const SALLY = "n10128978471";
const UNPLUG = "n10133027509";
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

/**
 * A point of the map where MapLibre shows the hand cursor, that is over a pin or a cluster. Synthetic
 * mousemoves run MapLibre's own hit test synchronously, so the whole map is scanned in one evaluate.
 */
async function pointOverPin(page: Page): Promise<{ x: number; y: number } | null> {
  return mapRegion(page)
    .locator("canvas.maplibregl-canvas")
    .evaluate((canvas: HTMLCanvasElement) => {
      const box = canvas.getBoundingClientRect();
      for (let y = box.top + 40; y < box.bottom - 40; y += 8)
        for (let x = box.left + 20; x < box.right - 20; x += 8) {
          canvas.dispatchEvent(
            new MouseEvent("mousemove", { clientX: x, clientY: y, bubbles: true }),
          );
          // The controls lie over the map (SPEC 1.25): the point must be the map's, not theirs.
          if (canvas.style.cursor === "pointer" && document.elementFromPoint(x, y) === canvas)
            return { x, y };
        }
      return null;
    });
}

test("MI-01 a bar opened from a map pin has no origin, even after a bar link that never loaded", async ({
  page,
}) => {
  const events = await recordBeacons(page);
  // A visit that starts on the link of a bar that is not in that cell: its page never loads the bar.
  await page.goto("/bar/n1?c=u0nd9");
  await expect(page.getByText("Questo locale non è più sulla mappa").first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL(/\/$/);

  await goToMilano(page);
  // A tap on a cluster only zooms in, one on a price brings its card (SPEC 1.25): tap again until a bar opens.
  await expect(async () => {
    const point = await pointOverPin(page);
    expect(point).not.toBeNull();
    await page.mouse.click(point?.x ?? 0, point?.y ?? 0);
    await expect(page).toHaveURL(/\/bar\/n\d+\?c=/, { timeout: 3_000 });
  }).toPass({ timeout: 30_000 });
  const key = /\/bar\/([^?]+)/.exec(page.url())?.[1];
  const cell = new URL(page.url()).searchParams.get("c");
  await expect(page.locator(".bar__actions")).toBeVisible();

  expect(await events(["venue_viewed"])).toEqual([{ e: "venue_viewed", p: { venue: key, cell } }]);
});

// ---- /admin, with the cell's public data fixed so every number is known ----

const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString().slice(0, 10);

/** The prices of cell u0nd9 as /api/prices/:cell gives them (SPEC 9.2), with the verified bars `g`. */
async function fixCell(page: Page, verified: string[]) {
  const recent = daysAgo(3);
  await page.route("**/api/prices/u0nd9", (route) =>
    route.fulfill({
      json: {
        p: [
          // Camparino: spritz at 9 € against 6–7,50 € around it, a birra media of 200 days ago.
          [CAMPARINO, "spritz", 0, 900, recent, 3, 0],
          [CAMPARINO, "beer_draft", 0, 500, daysAgo(200), 1, 0],
          [VESTA, "spritz", 0, 600, recent, 0, 0],
          [BISTROT_ITALIA, "spritz", 0, 650, recent, 0, 0],
          [SALLY, "spritz", 0, 700, recent, 0, 0],
          [UNPLUG, "spritz", 0, 750, recent, 0, 0],
        ],
        u: [],
        pend: [],
        g: verified,
      },
    }),
  );
}

const LIST: InterestList = {
  since: "2026-11-11",
  rows: [
    [BISTROT, "u0nd9", 42, 9, 12, 7],
    [CAMPARINO, "u0nd9", 30, 4, 20, 1],
  ],
  priced: [CAMPARINO],
};
const REPORT: VenueReport = {
  months: [["2026-12", 18, 3, 9, 2]],
  last30: [30, 4, 20, 1],
  previous30: [12, 1, 5, 0],
  first: "2026-11-02",
  entered: 6,
  entered90: 4,
};

async function fakeAdmin(page: Page) {
  await page.route("**/api/admin/**", async (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === "/api/admin/interest") await route.fulfill({ json: LIST });
    else if (path.startsWith("/api/admin/venue/")) await route.fulfill({ json: REPORT });
    else if (path === "/api/admin/metrics") await route.fulfill({ json: { days: [] } });
    else await route.fulfill({ json: { reports: [], venues: [], hidden: [], prices: [] } });
  });
}

test("MI-02 a verified bar says «Verificato» and «Nascondi i gestori verificati» leaves it out", async ({
  page,
}) => {
  await fakeAdmin(page);
  await fixCell(page, [BISTROT]);
  await page.goto("/admin");
  const section = page.getByTestId("interest-section");
  const bistrot = section.getByRole("row").filter({ hasText: "Bistrot Duomo" });
  await expect(bistrot).toContainText("Verificato");
  await expect(section.getByRole("row").filter({ hasText: "Camparino" })).toContainText(
    "Con prezzi",
  );
  await section.getByLabel("Nascondi i gestori verificati").check();
  await expect(bistrot).toHaveCount(0);
  await expect(section.getByText("Camparino in Galleria")).toBeVisible();
  await section.getByLabel("Nascondi i gestori verificati").uncheck();
  await expect(bistrot).toHaveCount(1);
  const axe = await new AxeBuilder({ page })
    .include("[data-testid=interest-section]")
    .withTags(AXE)
    .analyze();
  expect(axe.violations).toEqual([]);
});

test("MI-03 the report gives the zone median, the judgement, the verified neighbours, confirmations and stale prices", async ({
  page,
}, info) => {
  await fakeAdmin(page);
  await fixCell(page, [VESTA, SALLY]);
  await page.goto(`/admin/locale/${CAMPARINO}?c=u0nd9`);
  await expect(
    page.getByRole("heading", { level: 1, name: "Camparino in Galleria" }),
  ).toBeVisible();

  const prices = page.getByRole("table", {
    name: "Prezzi del locale, mediana e posizione nella zona",
  });
  // Spritz: 9 € against a median of 7 € on five prices, more than 1,1 × the median (D-12): «Salato».
  const spritz = prices.getByRole("row").filter({ hasText: "Spritz" });
  await expect(spritz.getByRole("cell").nth(0)).toHaveText(/9,00\s€ ↑ Salato/);
  await expect(spritz.getByRole("cell").nth(1)).toHaveText(/7,00\s€/);
  await expect(spritz.getByRole("cell").nth(2)).toHaveText("5° su 5");
  // Birra media: the only one in the zone, so no median, and older than 90 days.
  const beer = prices.getByRole("row").filter({ hasText: "Birra media" });
  await expect(beer.getByRole("rowheader")).toHaveText("Birra media · da confermare");
  await expect(beer.getByRole("cell").nth(1)).toHaveText("meno di 5 prezzi");
  await expect(beer.getByRole("cell").nth(2)).toHaveText("1° su 1");

  // The two verified bars without a birra media come first in the «Elenco»; with the check it is first.
  await expect(
    page.getByText(/Con «Birra media», il drink scelto all'apertura, oggi è 3° su \d+ locali/),
  ).toBeVisible();
  await expect(page.getByText(/Con «Gestore verificato» sarebbe 1°/)).toBeVisible();
  await expect(page.getByText("Nella zona 2 altri locali sono gestori verificati.")).toBeVisible();

  const stats = page.locator(".cov__stats");
  const stat = (label: string) =>
    stats
      .locator("div")
      .filter({ has: page.getByText(label, { exact: true }) })
      .locator("dd");
  await expect(stat("Prezzi inseriti dai clienti")).toHaveText("6");
  await expect(stat("negli ultimi 90 giorni")).toHaveText("4");
  await expect(stat("Conferme sui prezzi di oggi")).toHaveText("4");
  await expect(stat("Prezzi da confermare (oltre 90 giorni)")).toHaveText("1");

  const axe = await new AxeBuilder({ page }).withTags(AXE).analyze();
  expect(axe.violations).toEqual([]);
  await page.screenshot({ path: info.outputPath("mi-03-report-zona.png"), fullPage: true });
});

test("MI-04 /privacy says, in Italian and in English, that openings and «Indicazioni» are counted per bar and per day", async ({
  page,
}) => {
  await page.goto("/privacy");
  await expect(
    page.getByText(
      /Per ogni locale contiamo anche quante volte viene aperta la sua scheda.*«Indicazioni», giorno per giorno: sono soltanto numeri, senza nessun legame con chi ha aperto la scheda/,
    ),
  ).toBeVisible();
  await chooseEnglish(page);
  await expect(
    page.getByText(
      /For every venue we also count how many times its page is opened.*“Directions” is tapped, day by day: these are only numbers, with no link to whoever opened the page/,
    ),
  ).toBeVisible();
});
