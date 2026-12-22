// Approved user bars for the name search (ADR 0025), and the keys of the bars the admin hid (SPEC
// 1.24, ADR 0056). One short list, read once per visit, that carries no query.
import type { ApprovedVenues } from "../../shared/api-types";
import type { Hit } from "./search-match";

interface Lists {
  bars: Hit[];
  hidden: ReadonlySet<string>;
}

/**
 * Read once per visit. A failure only leaves the user bars out of the results (and the hidden ones
 * in: choosing one then says it is gone, D-32): the OSM bars are still found, and the next search
 * tries again.
 */
let lists: Promise<Lists> | null = null;
function loadLists(): Promise<Lists> {
  lists ??= fetch("/api/venues/approved")
    .then(async (response) => {
      const isJson = response.headers.get("content-type")?.includes("application/json") ?? false;
      if (!response.ok || !isJson) throw new Error("approved venues unavailable");
      const { v, h } = (await response.json()) as ApprovedVenues;
      return {
        bars: v.map(([key, name, , lat, lon]): Hit => [key, name, lat, lon, 0]),
        hidden: new Set(h ?? []), // an older Worker sends no `h`
      };
    })
    .catch(() => {
      lists = null;
      return { bars: [], hidden: new Set<string>() };
    });
  return lists;
}

export const loadUserBars = (): Promise<Hit[]> => loadLists().then((l) => l.bars);
export const loadHiddenBars = (): Promise<ReadonlySet<string>> => loadLists().then((l) => l.hidden);
