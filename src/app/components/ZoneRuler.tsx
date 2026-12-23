import { TIER_CHEAP_BELOW, TIER_PRICEY_ABOVE } from "../../shared/config";
import { rulerAt } from "../lib/cards";
import { formatPrice } from "../lib/format";

interface Props {
  range: { min: number; max: number; median: number };
  /** The price to place on the ruler; null shows the zone alone (nothing typed yet). */
  cents: number | null;
}

const bare = (cents: number) => formatPrice(cents).replace(" €", "");
const percent = (part: number) => `${(part * 100).toFixed(1)}%`;

/**
 * The prices of the zone on a line (SPEC 1.25): cheapest, median, dearest and this price among them.
 * A drawing only: who uses it writes the same numbers in words beside it.
 */
export function ZoneRuler({ range, cents }: Props) {
  return (
    <span
      class="ruler"
      aria-hidden="true"
      style={{
        "--cheap": percent(rulerAt(range.median * TIER_CHEAP_BELOW, range)),
        "--dear": percent(rulerAt(range.median * TIER_PRICEY_ABOVE, range)),
        "--median": percent(rulerAt(range.median, range)),
        "--at": percent(rulerAt(cents ?? range.median, range)),
      }}
    >
      <span class="ruler__end">{bare(range.min)}</span>
      <span class="ruler__track">
        <span class="ruler__median" />
        {cents !== null && <span class="ruler__at" />}
      </span>
      <span class="ruler__end">{bare(range.max)}</span>
    </span>
  );
}
