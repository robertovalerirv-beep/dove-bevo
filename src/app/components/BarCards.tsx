import { useEffect, useLayoutEffect, useRef, useState } from "preact/hooks";
import { it } from "../i18n/lang";
import type { CardBar } from "../lib/cards";
import type { Venue } from "../lib/data";
import { formatPrice, todayRome } from "../lib/format";
import { cellRange, isStale, tierOf } from "../lib/tiers";
import { ZoneRuler } from "./ZoneRuler";

interface Props {
  cards: CardBar<Venue>[];
  /** Every public bar loaded: the prices of the zone come from them. */
  venues: Venue[];
  /** The bar chosen by a card or by its pin: its card is the one in the middle. */
  picked: string | null;
  /** More than one drink chosen on the map: the card says which one this price is. */
  nameDrink: boolean;
  /** A card came to the middle by hand (finger, wheel, arrows): the map goes there. */
  onPick: (venue: Venue) => void;
  onOpen: (venue: Venue) => void;
}

const GLYPH = { affare: "↓", giusto: "=", salato: "↑" } as const;
/** The scroll is over when nothing has moved for this long (`scrollend` is missing on older Safari). */
const SETTLE_MS = 120;

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The bars with a price as cards to swipe (SPEC 7.1, D-39): the browser's own scroll snapping. */
export function BarCards({ cards, venues, picked, nameDrink, onPick, onOpen }: Props) {
  const list = useRef<HTMLUListElement>(null);
  // Only a scroll made by hand chooses a bar: one of ours, or a new layout, must not move the map (M1-16).
  const byHand = useRef(false);
  const timer = useRef(0);
  const [centred, setCentred] = useState<string | null>(null);
  const today = todayRome();
  const active =
    cards.find((c) => c.venue.key === centred)?.venue.key ?? cards[0]?.venue.key ?? null;
  const cardOf = (key: string | null) =>
    key ? list.current?.querySelector<HTMLElement>(`[data-key="${key}"]`) : null;

  function bring(key: string | null, smooth: boolean) {
    const box = list.current;
    const card = cardOf(key);
    if (!box || !card) return;
    box.scrollTo({
      left: card.offsetLeft - (box.clientWidth - card.offsetWidth) / 2,
      behavior: smooth && !still() ? "smooth" : "instant",
    });
  }

  // A pin was tapped, or the list changed (another drink, the map moved): the chosen card in the middle,
  // or the cheapest one.
  const keys = cards.map((c) => c.venue.key).join();
  const lastKeys = useRef("");
  useLayoutEffect(() => {
    const same = lastKeys.current === keys;
    lastKeys.current = keys;
    const target = cards.some((c) => c.venue.key === picked)
      ? picked
      : (cards[0]?.venue.key ?? null);
    if (same && target === active) return;
    byHand.current = false;
    setCentred(target);
    bring(target, same);
  }, [keys, picked]);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
    },
    [],
  );

  function settle() {
    const box = list.current;
    if (!box || !byHand.current) return;
    byHand.current = false;
    const middle = box.scrollLeft + box.clientWidth / 2;
    let nearest: CardBar<Venue> | undefined;
    let best = Infinity;
    for (const c of cards) {
      const card = cardOf(c.venue.key);
      if (!card) continue;
      const away = Math.abs(card.offsetLeft + card.offsetWidth / 2 - middle);
      if (away < best) [best, nearest] = [away, c];
    }
    if (nearest) choose(nearest.venue);
  }

  function choose(venue: Venue) {
    if (venue.key === active) return;
    setCentred(venue.key);
    onPick(venue);
  }

  function inTheMiddle(card: HTMLElement): boolean {
    const box = list.current;
    if (!box) return false;
    const away = card.offsetLeft + card.offsetWidth / 2 - (box.scrollLeft + box.clientWidth / 2);
    return Math.abs(away) < card.offsetWidth / 4;
  }

  function step(to: number) {
    const target = cards[Math.min(cards.length - 1, Math.max(0, to))];
    if (!target) return;
    cardOf(target.venue.key)?.focus({ preventScroll: true });
    byHand.current = false;
    bring(target.venue.key, true);
    choose(target.venue);
  }

  const hand = () => {
    byHand.current = true;
  };

  return (
    <section class="cards" aria-label={it.map.cards}>
      <ul
        ref={list}
        class="cards__list"
        onPointerDown={hand}
        onTouchMove={hand}
        onWheel={hand}
        onScroll={() => {
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(settle, SETTLE_MS);
        }}
        onKeyDown={(e) => {
          const at = cards.findIndex((c) => c.venue.key === active);
          const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: cards.length - 1 }[
            e.key
          ];
          if (to === undefined) return;
          e.preventDefault();
          step(to);
        }}
      >
        {cards.map(({ venue, row }) => {
          const [, drink, hh, cents, day] = row;
          const range = cellRange(venues, venue.cell, drink);
          // A happy-hour price is not judged against the normal ones (D-13).
          const tier = hh ? "neutro" : tierOf(cents, range?.median ?? null);
          const stale = isStale(day, today);
          const bare = (c: number) => formatPrice(c).replace(" €", "");
          // The street and the kind of bar are in its page: here every line is map taken away (SPEC 1.27).
          const meta = [nameDrink && (it.drinks[drink] ?? drink), stale && it.bar.toConfirm].filter(
            Boolean,
          );
          const ruler = hh === 0 ? range : null;
          return (
            <li key={venue.key}>
              <a
                class="card"
                data-key={venue.key}
                href={`/bar/${venue.key}?c=${venue.cell}`}
                // One stop for the keyboard, then the arrows; WebKit skips links without a tabindex.
                tabIndex={venue.key === active ? 0 : -1}
                aria-current={venue.key === picked ? "true" : undefined}
                draggable={false}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey) return; // a new tab stays a new tab
                  e.preventDefault();
                  byHand.current = false;
                  // In the middle for the eye is enough: a screen reader scrolls the cards without a finger.
                  if (venue.key === active || inTheMiddle(e.currentTarget)) {
                    onOpen(venue);
                    return;
                  }
                  bring(venue.key, true);
                  choose(venue);
                }}
              >
                <span class="card__name">{venue.name}</span>
                <span
                  class={`price__value price__value--${tier}${stale ? " price__value--stale" : ""}`}
                >
                  {tier !== "neutro" && (
                    <>
                      <span aria-hidden="true">{GLYPH[tier]} </span>
                      <span class="sr-only">{it.map.tiers[tier]}: </span>
                    </>
                  )}
                  {formatPrice(cents)}
                  {hh === 1 && ` ${it.bar.happyHour}`}
                </span>
                {(meta.length > 0 || ruler) && (
                  <span class="card__zone">
                    {meta.length > 0 && <span class="card__meta">{meta.join(" · ")}</span>}
                    {ruler && (
                      <>
                        <ZoneRuler range={ruler} cents={cents} />
                        <span class="sr-only">
                          {it.add.zoneRange(bare(ruler.min), bare(ruler.max), bare(ruler.median))}
                        </span>
                      </>
                    )}
                  </span>
                )}
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
