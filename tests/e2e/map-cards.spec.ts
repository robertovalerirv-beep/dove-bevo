import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page } from "@playwright/test";
import { test } from "./fixtures";
import {
  atHour,
  chooseDrinks,
  goToMilano,
  mapRegion,
  onScreen,
  smallTargets,
  stubTurnstile,
  stubWrites,
  THEME_HOURS,
} from "./helpers";

// The full-screen map and its cards (SPEC 1.25, D-39, ADR 0058), MP-01…MP-05. Read-only: the one price
// saved here is answered by a stub. Seed: five prices of «Calice di vino» around Milano, 4,00 to 9,00 €.

const JARDIN = { key: "n11755824793", lat: 45.46158, lon: 9.18509 }; // 4,50 €
const MARTINI = { key: "n9888148629", lat: 45.46186, lon: 9.19 }; // 9,00 €
const DUOMO_BISTROT = "/bar/n2420779240?c=u0nd9";

const cards = (page: Page) => page.getByRole("region", { name: "Bar con un prezzo" });
const links = (page: Page) => cards(page).getByRole("link");
/** The card in the middle: the only one the Tab key stops at. */
const middle = (page: Page) => cards(page).locator('a[tabindex="0"]');
const keysOf = (page: Page) =>
  links(page).evaluateAll((all) => all.map((a) => (a as HTMLElement).dataset.key ?? ""));

const rect = async (locator: Locator) => {
  const b = await locator.boundingBox();
  if (!b) throw new Error("not visible");
  return b;
};
type Box = Awaited<ReturnType<typeof rect>>;
const apart = (a: Box, b: Box) =>
  a.x + a.width <= b.x + 0.5 ||
  b.x + b.width <= a.x + 0.5 ||
  a.y + a.height <= b.y + 0.5 ||
  b.y + b.height <= a.y + 0.5;

/** Milano with the five wine prices, the map at rest. */
async function wine(page: Page) {
  await page.goto("/");
  await goToMilano(page);
  await chooseDrinks(page, "Calice di vino");
  await expect(links(page).first()).toBeVisible();
  await atRest(page);
}

/** The map does not move any more. */
async function atRest(page: Page) {
  let last = "";
  await expect
    .poll(
      async () => {
        const now = (await mapRegion(page).getAttribute("data-center")) ?? "";
        const same = now === last;
        last = now;
        return same;
      },
      { intervals: [500] },
    )
    .toBe(true);
}

for (const [scheme, width] of [
  ["light", 390],
  ["dark", 390],
  ["light", 360],
  ["dark", 320],
] as const) {
  test(`MP-01 MP-02 ${scheme} ${String(width)} px: the map fills the screen and nothing covers anything`, async ({
    page,
  }, info) => {
    await page.setViewportSize({ width, height: 844 });
    await atHour(page, THEME_HOURS[scheme]);
    await page.goto("/");
    expect(await rect(mapRegion(page))).toEqual({ x: 0, y: 0, width, height: 844 });
    // The picture of the start is as wide as the screen and fades at its two edges.
    const picture = page.locator(".map__preview img");
    expect(Math.round((await rect(picture)).width)).toBe(width);
    expect(
      await page
        .locator(".map__preview")
        .evaluate((e) =>
          [e, ...e.querySelectorAll("*")].some((n) =>
            getComputedStyle(n).maskImage.includes("linear-gradient"),
          ),
        ),
    ).toBe(true);
    await page.screenshot({ path: info.outputPath(`mp-01-start-${scheme}-${String(width)}.png`) });

    await wine(page);
    expect(await rect(mapRegion(page))).toEqual({ x: 0, y: 0, width, height: 844 });
    const shown: [string, Box][] = [];
    for (const [name, locator] of [
      ["search", page.getByRole("button", { name: "Cerca città o bar" })],
      ["drinks", page.getByRole("button", { name: /^Scegli cosa bere/ })],
      ["near me", page.getByRole("button", { name: "Vicino a me" })],
      ["language", page.getByRole("button", { name: /^Lingua/ })],
      ["list", page.getByRole("button", { name: "Elenco" })],
      ["status", page.locator(".map__status")],
      ["legend", page.locator(".legend")],
      ["attribution", page.locator(".map__attribution")],
      ["cards", middle(page)],
      ["add a price", page.getByRole("button", { name: "Aggiungi prezzo" })],
      ["add a bar", page.getByRole("button", { name: "Aggiungi locale" })],
    ] as const)
      shown.push([name, await rect(locator)]);
    for (const [name, b] of shown) {
      expect(b.x, `${name} left`).toBeGreaterThanOrEqual(0);
      expect(b.x + b.width, `${name} right`).toBeLessThanOrEqual(width + 0.5);
      expect(b.y, `${name} top`).toBeGreaterThanOrEqual(0);
      expect(b.y + b.height, `${name} bottom`).toBeLessThanOrEqual(844);
    }
    shown.forEach(([a, boxA], i) => {
      for (const [b, boxB] of shown.slice(i + 1))
        expect(apart(boxA, boxB), `${a} covers ${b}`).toBe(true);
    });
    expect(await smallTargets(page)).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
    // Between the two rows of controls the finger reaches the map.
    const free = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.className ?? "", [
      width / 2,
      420,
    ] as const);
    expect(free).toContain("maplibregl-canvas");
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await page.screenshot({ path: info.outputPath(`mp-02-cards-${scheme}-${String(width)}.png`) });
  });
}

test("MP-02 the cards: the priced bars of the view, cheapest first, with step and ruler", async ({
  page,
}) => {
  await wine(page);
  const prices = async () =>
    (await links(page).locator(".price__value").allTextContents()).map((t) =>
      Number(/(\d+,\d+)/.exec(t)?.[1]?.replace(",", ".")),
    );
  const now = await prices();
  expect(now.length).toBeGreaterThanOrEqual(3);
  expect(now).toEqual([...now].sort((a, b) => a - b));
  const jardin = links(page).filter({ hasText: "Le Jardin Bistrot" });
  // The street and the kind of bar are read by opening the bar (SPEC 1.27); one drink chosen: not named.
  await expect(jardin).not.toContainText("Via San Maurilio");
  await expect(jardin.locator(".card__meta")).toHaveCount(0);
  await expect(jardin).toContainText("Giusto: 4,50");
  await expect(jardin.locator(".ruler")).toHaveCount(1);
  await expect(jardin).toContainText("In zona va da 4,00 a 9,00");
  await expect(links(page).filter({ hasText: "Terrazza Martini" })).toContainText("Salato: ");

  // Another drink, other cards; under five prices no ruler and no step.
  await chooseDrinks(page, "Spritz");
  await expect(links(page).filter({ hasText: "Camparino" })).toBeAttached();
  await expect(links(page).filter({ hasText: "Le Jardin Bistrot" })).toHaveCount(0);
  await expect(cards(page).locator(".ruler")).toHaveCount(0);

  // Where nobody has written a price: no cards and no sentence in their place (D-39).
  await chooseDrinks(page, "Negroni");
  await expect(cards(page)).toHaveCount(0);
});

for (const width of [390, 360, 320])
  test(`MP-02 ${String(width)} px: a low card, the ruler as wide as it, the map gets the room`, async ({
    page,
  }, info) => {
    // One old price with a long name: what stays beside the ruler, and a name that must not wrap.
    await page.route("**/data/*/v/u0nd9.json", async (route) => {
      const response = await route.fetch();
      const body = (await response.json()) as { v: unknown[][] };
      for (const v of body.v)
        if (v[0] === MARTINI.key) v[1] = "Antica Terrazza Martini con Vista sul Duomo di Milano";
      await route.fulfill({ response, json: body });
    });
    await page.route("**/api/prices/u0nd9", async (route) => {
      const response = await route.fetch();
      const body = (await response.json()) as { p: unknown[][] };
      for (const p of body.p) if (p[0] === JARDIN.key) p[4] = "2025-01-10";
      await route.fulfill({ response, json: body });
    });
    await page.setViewportSize({ width, height: 844 });
    await wine(page);
    const heights = () =>
      links(page).evaluateAll((all) => all.map((a) => a.getBoundingClientRect().height));
    for (const h of await heights()) {
      expect(h).toBeGreaterThanOrEqual(48);
      expect(h).toBeLessThanOrEqual(64);
    }
    const first = links(page).first();
    const card = await rect(first);
    expect((await rect(first.locator(".ruler"))).width).toBeGreaterThan(card.width - 40);
    const old = links(page).filter({ hasText: "Le Jardin Bistrot" });
    await expect(old.locator(".card__meta")).toHaveText("Da confermare");
    const long = links(page).filter({ hasText: "Antica Terrazza" });
    const name = await rect(long.locator(".card__name"));
    const price = await rect(long.locator(".price__value"));
    expect(apart(name, price)).toBe(true);
    expect(price.x + price.width).toBeLessThanOrEqual((await rect(long)).x + card.width);
    const legend = await rect(page.locator(".legend"));
    expect(legend.height).toBeLessThanOrEqual(28);
    await page.screenshot({ path: info.outputPath(`mp-02-low-${String(width)}.png`) });

    // Two drinks: the card says which one the price is of, and the ruler never gets too short to read.
    await chooseDrinks(page, "Calice di vino", "Spritz");
    await expect(links(page).first().locator(".card__meta")).toContainText(/Calice di vino|Spritz/);
    for (const track of await cards(page)
      .locator(".ruler__track")
      .evaluateAll((all) => all.map((t) => t.getBoundingClientRect().width)))
      expect(track).toBeGreaterThanOrEqual(40);
    expect(await smallTargets(page)).toEqual([]);
    await page.screenshot({ path: info.outputPath(`mp-02-low-two-${String(width)}.png`) });

    // Under five prices there is no ruler: one row, still a full target.
    await chooseDrinks(page, "Spritz");
    await expect(cards(page).locator(".ruler")).toHaveCount(0);
    for (const h of await heights()) expect(h).toBeGreaterThanOrEqual(48);
    await page.screenshot({ path: info.outputPath(`mp-02-low-few-${String(width)}.png`) });
  });

test("MP-02 after a swipe, other drinks list the bars that are on the screen now", async ({
  page,
}) => {
  await wine(page);
  await middle(page).focus();
  await page.keyboard.press("End"); // the map goes to the last bar, north of where it was
  await atRest(page);
  await chooseDrinks(page, "Spritz");
  await expect(links(page).first()).toBeAttached();
  const map = await rect(mapRegion(page));
  const seen = (await mapRegion(page).getAttribute("data-prices-shown"))?.split("|") ?? [];
  expect(seen.length).toBeGreaterThan(0);
  expect(await links(page).count()).toBeGreaterThanOrEqual(seen.length);
  await chooseDrinks(page, "Calice di vino");
  for (const bar of [JARDIN, MARTINI]) {
    const at = await onScreen(page, bar);
    const inside = at.x > 0 && at.x < map.width && at.y > 0 && at.y < map.height;
    if (inside) expect(await keysOf(page)).toContain(bar.key);
  }
});

test("MP-02 M1-16 no cards under zoom 13; cards coming and going do not move the map", async ({
  page,
}) => {
  await wine(page);
  const centre = await mapRegion(page).getAttribute("data-center");
  await chooseDrinks(page, "Negroni"); // no cards
  await expect(cards(page)).toHaveCount(0);
  await chooseDrinks(page, "Calice di vino"); // cards again
  await expect(cards(page)).toBeVisible();
  await page.waitForTimeout(600);
  expect(await mapRegion(page).getAttribute("data-center")).toBe(centre);
  expect(await rect(mapRegion(page))).toEqual({ x: 0, y: 0, width: 390, height: 844 });

  await page.mouse.move(195, 420);
  await expect(async () => {
    await page.mouse.wheel(0, 300);
    await expect(page.getByTestId("map-status")).toContainText("Avvicinati", { timeout: 1_000 });
  }).toPass();
  await expect(cards(page)).toHaveCount(0);
});

test("MP-02 a verified bar has no precedence among the cards", async ({ page }) => {
  await page.route("**/api/prices/u0nd9", async (route) => {
    const response = await route.fetch();
    const body = (await response.json()) as { g?: string[] };
    await route.fulfill({ response, json: { ...body, g: [MARTINI.key] } });
  });
  await wine(page);
  const keys = await keysOf(page);
  expect(keys).toContain(MARTINI.key);
  expect(keys[0]).not.toBe(MARTINI.key); // the dearest stays the last
  expect(keys.at(-1)).toBe(MARTINI.key);
});

test("MP-02 no cards on a phone held sideways, nor while a new bar is being placed", async ({
  page,
}) => {
  await wine(page);
  await page.setViewportSize({ width: 844, height: 390 });
  await expect(cards(page)).toBeHidden();
  await expect(page.getByRole("button", { name: "Elenco" })).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(cards(page)).toBeVisible();

  await page.getByRole("button", { name: "Aggiungi locale" }).click();
  await page.getByRole("textbox", { name: "Nome del bar" }).fill("Bar delle Prove");
  await page.getByRole("radio", { name: "Bar", exact: true }).check();
  await page.getByRole("button", { name: "Avanti" }).click();
  await expect(page.getByTestId("pin-mark")).toBeVisible();
  await expect(cards(page)).toBeHidden();
  // The panel lies over the map: the attributions stay above it (SPEC 2.8).
  const panel = await rect(page.locator(".pin"));
  const credits = await rect(page.locator(".map__attribution"));
  expect(credits.y + credits.height).toBeLessThanOrEqual(panel.y + 0.5);
});

test("MP-03 swiping a card takes the map to its bar; the order stays, nothing is counted", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const w = window as unknown as { sent: Promise<string>[] };
    w.sent = [];
    navigator.sendBeacon = (_url, data) => {
      w.sent.push((data as Blob).text());
      return true;
    };
  });
  await wine(page);
  const order = await keysOf(page);
  const list = cards(page).locator(".cards__list");
  const b = await rect(list);
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await page.mouse.wheel(300, 0);
  await expect(mapRegion(page)).toHaveAttribute("data-picked", order[1] ?? "?");
  await atRest(page);
  expect(await keysOf(page)).toEqual(order);

  // The arrows do the same; the bar is drawn in the free part of the map, between controls and cards.
  await middle(page).focus();
  const at = order.indexOf(JARDIN.key);
  await page.keyboard.press("Home");
  for (let i = 0; i < at; i++) await page.keyboard.press("ArrowRight");
  await expect(mapRegion(page)).toHaveAttribute("data-picked", JARDIN.key);
  await expect(middle(page)).toBeFocused();
  await expect(middle(page)).toHaveAttribute("data-key", JARDIN.key);
  await atRest(page);
  expect(await keysOf(page)).toEqual(order);
  const point = await onScreen(page, JARDIN);
  expect(Math.abs(point.x - 195)).toBeLessThan(4);
  expect(point.y).toBeGreaterThan(110);
  expect(point.y).toBeLessThan((await rect(page.locator(".legend"))).y - 20);

  // At rest the map stays where it is: no loop between the cards and the map.
  const centre = await mapRegion(page).getAttribute("data-center");
  await page.waitForTimeout(1_500);
  expect(await mapRegion(page).getAttribute("data-center")).toBe(centre);

  const events = await page.evaluate(async () => {
    Object.defineProperty(document, "visibilityState", { value: "hidden", configurable: true });
    document.dispatchEvent(new Event("visibilitychange"));
    return (await Promise.all((window as unknown as { sent: Promise<string>[] }).sent)).join();
  });
  expect(events).toContain("app_open");
  expect(events).not.toContain("venue_viewed"); // a card seen is not a bar opened (D-38)
});

test("MP-03 a pin with a price brings its card without moving the map; the card opens the bar and gets it back", async ({
  page,
}) => {
  await wine(page);
  const centre = await mapRegion(page).getAttribute("data-center");
  const pin = await onScreen(page, JARDIN);
  await page.mouse.click(pin.x, pin.y);
  await expect(mapRegion(page)).toHaveAttribute("data-picked", JARDIN.key);
  await expect(middle(page)).toHaveAttribute("data-key", JARDIN.key);
  await expect(middle(page)).toHaveAttribute("aria-current", "true");
  await expect
    .poll(async () =>
      Math.round(((await rect(middle(page))).x * 2 + (await rect(middle(page))).width) / 2),
    )
    .toBe(195);
  expect(new URL(page.url()).pathname).toBe("/");
  expect(await mapRegion(page).getAttribute("data-center")).toBe(centre);

  await middle(page).click();
  const sheet = page.getByRole("dialog", { name: "Le Jardin Bistrot" });
  await expect(sheet).toBeVisible();
  await expect(page).toHaveURL(new RegExp(`/bar/${JARDIN.key}\\?c=`));
  await sheet.getByRole("button", { name: "Chiudi" }).click();
  await expect(sheet).toHaveCount(0);
  await expect(middle(page)).toHaveAttribute("data-key", JARDIN.key);
  await expect(middle(page)).toBeFocused();
});

test("MP-03 a pin without a price opens the bar at once", async ({ page }) => {
  // The wine of Jardin alone is taken away: its pin is a dot like any other, close to nobody.
  await page.route("**/api/prices/u0nd9", async (route) => {
    const response = await route.fetch();
    const body = (await response.json()) as { p: unknown[][] };
    body.p = body.p.filter(([key]) => key !== JARDIN.key);
    await route.fulfill({ response, json: body });
  });
  // Its page brings the map close enough for a dot of its own; closed, the map stays there.
  await page.goto(`/bar/${JARDIN.key}?c=u0nd9`);
  await expect(mapRegion(page)).toHaveAttribute("data-zoom", /^1[67]/);
  await page.getByRole("button", { name: "Chiudi" }).click();
  await expect(page.locator("dialog.sheet--bare")).toHaveCount(0);
  await atRest(page);
  await expect(async () => {
    const dot = await onScreen(page, JARDIN); // a tap on a circle of bars moves the map closer
    await page.mouse.click(dot.x, dot.y);
    await expect(page).toHaveURL(new RegExp(`/bar/${JARDIN.key}\\?c=`), { timeout: 2_000 });
  }).toPass();
});

test("MP-03 without a position «Aggiungi prezzo» starts from the bar of the chosen card", async ({
  page,
}) => {
  await wine(page);
  const pin = await onScreen(page, JARDIN);
  await page.mouse.click(pin.x, pin.y);
  await expect(mapRegion(page)).toHaveAttribute("data-picked", JARDIN.key);
  await page.getByRole("button", { name: "Aggiungi prezzo" }).click();
  await expect(
    page.getByRole("dialog").getByRole("listitem").first().getByRole("button"),
  ).toContainText("Le Jardin Bistrot");
});

test("MP-04 the receipt comes up, follows the finger and closes once", async ({ page }) => {
  await wine(page);
  const sheet = page.locator("dialog.sheet--bare");
  const open = async () => {
    await middle(page).click();
    await expect(sheet).toBeVisible();
    // Up and still: the way in has been played to its end, not «not started yet».
    await sheet.evaluate(async (e) => {
      await new Promise((frame) => requestAnimationFrame(frame));
      await Promise.all(e.getAnimations().map((a) => a.finished));
    });
  };
  const drag = async (px: number) => {
    const grip = await rect(sheet.locator(".sheet__grip"));
    const [x, y] = [grip.x + grip.width / 2, grip.y + 12];
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x, y + px / 2, { steps: 4 });
    await page.mouse.move(x, y + px, { steps: 4 });
    await page.waitForTimeout(150); // a slow drag: only its length counts
    await page.mouse.move(x, y + px);
    await page.mouse.up();
  };

  await middle(page).click();
  expect(
    await sheet.evaluate((e) => e.getAnimations().map((a) => (a as CSSAnimation).animationName)),
  ).toContain("sheet-in");
  await expect(sheet).toBeVisible();
  await page.waitForTimeout(400);

  // A short drag springs back.
  const before = await rect(sheet);
  await drag(20);
  await expect.poll(async () => Math.round((await rect(sheet)).y)).toBe(Math.round(before.y));
  await expect(page).toHaveURL(/\/bar\//);

  // A long one closes it, one step back in the history and no more.
  const length = await page.evaluate(() => history.length);
  await drag(220);
  // On its way out it is still there, for the 200 ms of the slide.
  expect(await sheet.evaluate((e) => e.getAnimations()[0]?.effect?.getTiming().duration)).toBe(200);
  await expect(sheet).toHaveCount(0);
  expect(new URL(page.url()).pathname).toBe("/");
  expect(await page.evaluate(() => history.length)).toBe(length);

  await open();
  await page.keyboard.press("Escape");
  await expect(sheet).toHaveCount(0);
  expect(new URL(page.url()).pathname).toBe("/");

  // Back while it is on its way out: one step, not two.
  await open();
  await sheet.evaluate((e) => {
    e.querySelector<HTMLElement>(".sheet__x")?.click();
    history.back(); // in the same instant, or the test would race with the 200 ms of the way out
  });
  await expect(sheet).toHaveCount(0);
  await page.waitForTimeout(400);
  expect(new URL(page.url()).pathname).toBe("/");
  await expect(cards(page)).toBeVisible();

  // The X pressed twice in a hurry is still one closing.
  await open();
  await sheet.getByRole("button", { name: "Chiudi" }).dblclick();
  await expect(sheet).toHaveCount(0);
  expect(new URL(page.url()).pathname).toBe("/");
  await expect(cards(page)).toBeVisible();
});

test("MP-04 with reduced motion the receipt is there at once and goes at once", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await wine(page);
  await middle(page).click();
  const sheet = page.locator("dialog.sheet--bare");
  await expect(sheet).toBeVisible();
  expect(await sheet.evaluate((e) => getComputedStyle(e).transform)).toBe("none");
  // The drag is a gesture, not an animation: it stays.
  const grip = await rect(sheet.locator(".sheet__grip"));
  await page.mouse.move(195, grip.y + 12);
  await page.mouse.down();
  await page.mouse.move(195, grip.y + 200, { steps: 4 });
  await page.mouse.up();
  await expect(sheet).toHaveCount(0);
  await middle(page).click();
  await expect(sheet).toBeVisible();
  const gone = await sheet.evaluate(
    (e) =>
      new Promise<number>((done) => {
        const from = performance.now();
        new MutationObserver(() => {
          if (!e.isConnected) done(performance.now() - from);
        }).observe(document.body, { childList: true, subtree: true });
        e.querySelector<HTMLElement>(".sheet__x")?.click();
      }),
  );
  expect(gone).toBeLessThan(190); // with the animation it is 200 ms at least
});

test("MP-05 the ruler follows the digits, and the price just saved is lit once", async ({
  page,
}) => {
  await stubTurnstile(page);
  await stubWrites(page);
  await page.goto("/bar/n11755824793?c=u0nd9");
  await page.getByRole("button", { name: "Aggiungi un prezzo qui" }).click();
  const add = page.getByRole("dialog").last();
  await add.getByRole("button", { name: /^Calice di vino/ }).click();
  const dot = add.locator(".ruler__at");
  await expect(add.locator(".ruler")).toHaveCount(1);
  await expect(add).toContainText("In zona va da 4,00 a 9,00");
  await expect(dot).toHaveCount(0); // no digits yet
  const field = add.getByRole("textbox", { name: "Prezzo in euro" });
  const at = async () => {
    const [track, d] = [await rect(add.locator(".ruler__track")), await rect(dot)];
    return (d.x + d.width / 2 - track.x) / track.width;
  };
  await field.fill("4,00");
  await expect.poll(at).toBeCloseTo(0, 1);
  await field.fill("6,50");
  await expect.poll(at).toBeCloseTo(0.5, 1);
  await field.fill("15,00"); // past the dearest: at the end, never outside
  await expect.poll(at).toBeCloseTo(1, 1);

  await field.fill("4,50");
  await add.getByRole("button", { name: "Salva" }).click();
  const row = page.locator(".price--fresh");
  await expect(row).toHaveCount(1);
  await expect(row).toContainText("Calice di vino");
  // Closed and opened again it is a price like the others.
  await page.getByRole("button", { name: "Chiudi" }).click();
  await expect(page.locator("dialog.sheet--bare")).toHaveCount(0);
  await page.goto(DUOMO_BISTROT);
  await expect(page.locator(".price--fresh")).toHaveCount(0);
});
