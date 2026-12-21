import { expect, type Page } from "@playwright/test";
import { test } from "./fixtures";

// SPEC 1.24, ADR 0056: the search forgives one letter (M4-12), never offers a bar the admin hid
// (M4-14), and a page left open across a deploy reloads once when a file it needs is gone (M4-07).

const box = (page: Page) => page.getByRole("combobox", { name: "Cerca una città o un bar" });
const options = (page: Page) =>
  page.getByRole("listbox", { name: "Risultati" }).getByRole("option");
const openSearch = (page: Page) => page.getByRole("button", { name: "Cerca città o bar" }).click();
const CAMPARINO = "n13001337602";

test("M4-12 one letter wrong, missing or extra still finds the bar and the city, after the exact ones", async ({
  page,
}, info) => {
  const api: string[] = [];
  page.on("request", (r) => {
    const path = new URL(r.url()).pathname;
    if (path.startsWith("/api/")) api.push(path);
  });
  await page.goto("/");
  await openSearch(page);
  for (const typo of ["campatino", "campaino", "camparrino"]) {
    await box(page).fill(typo);
    await expect(options(page).filter({ hasText: "Camparino in Galleria" })).toBeVisible();
  }
  await page.screenshot({ path: info.outputPath("errore-di-battitura.png") });
  await box(page).fill("miano");
  await expect(options(page).first()).toContainText("Milano");
  // Exact ones first: «campari» starts Camparino exactly, so it comes before any near name.
  await box(page).fill("campari");
  await expect(options(page).first()).toContainText("Camparino");
  // The first two letters pick the fragment, and three letters are too few to forgive one.
  for (const miss of ["xamparino", "cax"]) {
    await box(page).fill(miss);
    await expect(options(page).filter({ hasText: "Camparino" })).toHaveCount(0);
  }
  // No request but the one list of the visit; nothing typed is sent.
  expect(api).toEqual(["/api/venues/approved"]);
});

test("M4-14 a bar the admin hid is never offered: its key comes with the approved list", async ({
  page,
}) => {
  await page.route("**/api/venues/approved", (route) =>
    route.fulfill({ contentType: "application/json", json: { v: [], h: [CAMPARINO] } }),
  );
  await page.goto("/");
  await openSearch(page);
  await box(page).fill("campar");
  // The search is done when the near name («Camar…», one letter off) is listed.
  await expect(options(page).filter({ hasText: "Camarillo Brillo" })).toBeVisible();
  await expect(options(page).filter({ hasText: "Camparino in Galleria" })).toHaveCount(0);
  await box(page).fill("campatino");
  await expect(page.getByText("Non trovo questo locale").first()).toBeVisible();
  await expect(options(page).filter({ hasText: "Camparino in Galleria" })).toHaveCount(0);
});

test.describe("M4-07 a page left open across a deploy", () => {
  // The search code is loaded on demand. After a deploy its old file is gone and the static host
  // answers with the app page instead of JavaScript.
  const deployGone = (page: Page) =>
    page.route(/\/assets\/SearchSheet-[^/]+\.js$/, (route) =>
      route.fulfill({ contentType: "text/html", body: "<!doctype html><title>Dove bevo</title>" }),
    );

  test("reloads once when the page served now is a new build, and works again", async ({
    page,
  }) => {
    await page.goto("/");
    await deployGone(page);
    let served = 0;
    await page.route("**/?fresh", async (route) => {
      served++;
      const html = await (await route.fetch()).text();
      // The new build: another main script.
      await route.fulfill({
        contentType: "text/html",
        body: html.replace(/\/assets\/index-[^"]+\.js/, "/assets/index-NEWBUILD.js"),
      });
    });
    const reload = page.waitForEvent("framenavigated");
    await openSearch(page);
    await reload;
    expect(served).toBe(1);
    // After the reload the files are there again (the deploy is over): the search opens.
    await page.unroute(/\/assets\/SearchSheet-[^/]+\.js$/);
    await page.waitForLoadState("load");
    await openSearch(page);
    await expect(box(page)).toBeVisible();
  });

  test("does not reload when the page is the same build (offline, a file really broken)", async ({
    page,
  }) => {
    await page.goto("/");
    await deployGone(page);
    let navigations = 0;
    page.on("framenavigated", () => navigations++);
    const asked = page.waitForRequest("**/?fresh");
    await openSearch(page);
    await asked;
    await page.waitForTimeout(1_500);
    expect(navigations).toBe(0);
    // Each new failure asks again and still does not loop.
    await openSearch(page).catch(() => undefined);
    await page.waitForTimeout(500);
    expect(navigations).toBe(0);
  });
});
