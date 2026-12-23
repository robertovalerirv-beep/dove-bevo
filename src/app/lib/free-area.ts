// Where a searched bar must land: the middle of the part of the map nothing covers. The controls at
// the top, the attribution and the open bar page lie over the map; its plain middle is under the
// page, so the bar would not be seen. A city stays in the plain middle: «Aggiungi prezzo» proposes
// the bars nearest to it (M2-07).

/** Smallest free height worth aiming at: under it the point goes just above the sheet. */
const MIN_FREE = 48;

/**
 * Pixels from the middle of the map (`top`..`bottom`) to the middle of its free part
 * (`freeTop`..`freeBottom`); positive is lower.
 */
export function offsetToFree(
  top: number,
  bottom: number,
  freeTop: number,
  freeBottom: number,
): number {
  const target =
    freeBottom - freeTop >= MIN_FREE ? (freeTop + freeBottom) / 2 : freeBottom - MIN_FREE / 2;
  return Math.round(Math.max(target, top + MIN_FREE / 2) - (top + bottom) / 2);
}

const bottomOf = (selector: string, within: ParentNode) =>
  Array.from(within.querySelectorAll<HTMLElement>(selector))
    .map((e) => e.getBoundingClientRect())
    .filter((r) => r.height > 0)
    .reduce((max, r) => Math.max(max, r.bottom), 0);

/**
 * Top edge of a sheet at rest: `offsetTop` is its place in the layout, which the slide does not change,
 * so an aim taken half way does not put the bar under it (SPEC 1.25).
 */
export const sheetTop = (sheet: HTMLElement) => sheet.offsetTop;

/** The offset above the open bar page, as the page is now; 0 before the map is on the page. */
export function freeOffset(): number {
  const map = document.querySelector<HTMLElement>(".map");
  if (!map) return 0;
  const box = map.getBoundingClientRect();
  if (box.height === 0) return 0;
  const freeTop = Math.max(box.top, bottomOf(".map__lang, .map__list, .map__status", map));
  const attribution = map.parentElement?.querySelector(".map__attribution");
  let freeBottom = attribution ? attribution.getBoundingClientRect().top : box.bottom;
  const sheets = document.querySelectorAll<HTMLElement>("dialog.sheet[open]");
  const sheet = sheets[sheets.length - 1];
  if (sheet) freeBottom = Math.min(freeBottom, sheetTop(sheet));
  return offsetToFree(box.top, box.bottom, freeTop, Math.min(freeBottom, box.bottom));
}
