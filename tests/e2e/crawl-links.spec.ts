import AxeBuilder from "@axe-core/playwright";
import { expect } from "@playwright/test";
import { test } from "./fixtures";
import { atHour, mapRegion, smallTargets, THEME_HOURS, waitForBars } from "./helpers";

// ADR 0057: Google runs JavaScript, so what is inside <noscript> does not exist for it. The city pages and
// /copertura must show their text and links in the page that is really drawn, and a bar page must link others.
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

for (const scheme of ["light", "dark"] as const) {
  test(`${scheme}: /milano and /copertura are readable pages, not an empty map`, async ({
    page,
  }, info) => {
    await atHour(page, THEME_HOURS[scheme]);
    for (const [path, title] of [
      ["/milano", "Dove bere a Milano: prezzi nei bar"],
      ["/copertura", "Copertura: città e bar con prezzi"],
    ] as const) {
      await page.goto(path, { waitUntil: "load" });
      await expect(page.locator("html")).toHaveAttribute("data-theme", scheme);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
      await expect(mapRegion(page)).toHaveCount(0);
      const axe = await new AxeBuilder({ page }).withTags(TAGS).analyze();
      expect(axe.violations.map((v) => `${path}: ${v.id}`)).toEqual([]);
      expect(await smallTargets(page)).toEqual([]);
      for (const width of [390, 360, 320]) {
        await page.setViewportSize({ width, height: 844 });
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
          true,
        );
      }
      await page.setViewportSize({ width: 390, height: 844 });
      await page.screenshot({ path: info.outputPath(`page${path.slice(1)}-${scheme}.png`) });
    }
  });
}

test("a city page leads to its bars and to the map of the city", async ({ page }) => {
  await page.goto("/milano");
  const bars = page.locator('main a[href^="/bar/"]');
  expect(await bars.count()).toBeGreaterThan(5);
  await expect(page.locator('main a[href="/copertura"]')).toBeVisible();
  await page.getByRole("link", { name: "Apri la mappa", exact: true }).click();
  await waitForBars(page); // zoomed on Milano, not on Italy
});

test("a bar page links the nearest bars with a price, its city and /copertura", async ({
  page,
}, info) => {
  await page.goto("/milano");
  const href = await page.locator('main a[href^="/bar/n"]').first().getAttribute("href");
  await page.goto(href ?? "");
  const sheet = page.getByRole("dialog");
  const near = sheet.getByRole("list", { name: "Altri bar con un prezzo in zona" });
  const links = near.getByRole("link");
  await expect(links.first()).toBeVisible();
  expect(await links.count()).toBeLessThanOrEqual(5);
  await expect(near.locator(`a[href="${href ?? ""}"]`)).toHaveCount(0); // not itself
  await expect(sheet.getByRole("link", { name: "Dove bere a Milano" })).toHaveAttribute(
    "href",
    "/milano",
  );
  await expect(sheet.locator('a[href="/copertura"]')).toBeVisible();
  await near.scrollIntoViewIfNeeded();
  await page.screenshot({ path: info.outputPath("bar-nearby.png") });
  const axe = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  expect(axe.violations.map((v) => v.id)).toEqual([]);
  expect(await smallTargets(page)).toEqual([]);

  // Opened in the page (the visit keeps its language and drinks), and closing it goes to the map.
  const name = (await links.first().locator(".row__name").textContent()) ?? "";
  const next = (await links.first().getAttribute("href")) ?? "";
  await page.evaluate(() => (document.title = "same document"));
  await links.first().click();
  await expect(sheet.getByRole("heading", { level: 2 }).first()).toHaveText(name);
  expect(new URL(page.url()).pathname + new URL(page.url()).search).toBe(next);
  expect(await page.title()).toBe("same document");
  await page.getByRole("button", { name: "Chiudi" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(new URL(page.url()).pathname).toBe("/");
});
