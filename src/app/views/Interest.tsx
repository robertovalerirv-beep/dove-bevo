import { useEffect, useMemo, useState } from "preact/hooks";
import type { InterestList } from "../../shared/api-types";
import { it } from "../i18n/it";
import { loadCell, type Venue } from "../lib/data";

// «Locali da agganciare» in /admin (SPEC 1.21, ADR 0054): the public bars most opened by people, with
// how they got there and whether they have a price. Counts from the Worker; names from the public cell
// data, read only for the rows shown (the public cell read is rate limited, a few cells at a time).

const t = it.admin.interest;
const PAGE = 50;
const CELLS_AT_ONCE = 6;
const PERIODS = [30, 90] as const;

type Row = InterestList["rows"][number];

export function InterestSection() {
  const [days, setDays] = useState<(typeof PERIODS)[number]>(30);
  const [data, setData] = useState<InterestList | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [venues, setVenues] = useState<Map<string, Venue>>(new Map());
  /** Cells already read: a bar missing from a read cell is no longer in the map data. */
  const [read, setRead] = useState<Set<string>>(new Set());
  const [noPrice, setNoPrice] = useState(false);
  const [hideVerified, setHideVerified] = useState(false);
  const [limit, setLimit] = useState(PAGE);

  useEffect(() => {
    let current = true;
    setData(null);
    setFailed(false);
    setLimit(PAGE);
    void fetch(`/api/admin/interest?days=${String(days)}`, { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok || !response.headers.get("content-type")?.includes("application/json"))
          throw new Error(String(response.status));
        const body = (await response.json()) as InterestList;
        if (!Array.isArray(body.rows)) throw new Error("shape");
        if (current) setData(body);
      })
      .catch(() => {
        if (current) setFailed(true);
      });
    return () => {
      current = false;
    };
  }, [days, attempt]);

  const priced = useMemo(() => new Set(data?.priced ?? []), [data]);
  const rows = useMemo(
    () =>
      (data?.rows ?? []).filter(
        (r) =>
          !(noPrice && priced.has(r[0])) && !(hideVerified && venues.get(r[0])?.verified === true),
      ),
    [data, priced, noPrice, hideVerified, venues],
  );
  const shown = rows.slice(0, limit);

  // Names and states of the rows shown, from the cells not read yet.
  const wanted = [...new Set(shown.map((r) => r[1]))].join(",");
  useEffect(() => {
    let current = true;
    const cells = wanted ? wanted.split(",") : [];
    void (async () => {
      const lists: { cell: string; list: Venue[] | null }[] = [];
      for (let i = 0; i < cells.length; i += CELLS_AT_ONCE)
        lists.push(
          ...(await Promise.all(
            cells.slice(i, i + CELLS_AT_ONCE).map((cell) =>
              loadCell(cell).then(
                (list) => ({ cell, list }),
                () => ({ cell, list: null }), // not read: its bars are not «not on the map»
              ),
            ),
          )),
        );
      return lists;
    })().then((lists) => {
      if (!current) return;
      setVenues((before) => {
        const next = new Map(before);
        for (const { list } of lists) for (const v of list ?? []) next.set(v.key, v);
        return next;
      });
      setRead(
        (before) =>
          new Set([...before, ...lists.filter((l) => l.list !== null).map((l) => l.cell)]),
      );
    });
    return () => {
      current = false;
    };
  }, [wanted]);

  const state = (r: Row) =>
    venues.get(r[0])?.verified ? t.verified : priced.has(r[0]) ? t.priced : t.noPrice;

  return (
    <section class="cov" aria-labelledby="interest-title" data-testid="interest-section">
      <h2 class="section-title" id="interest-title">
        {t.title}
      </h2>
      <p class="hint">{t.intro}</p>
      <div class="cov__tools interest__tools">
        <label>
          {t.period}
          <select
            class="field"
            value={String(days)}
            onChange={(e) => {
              setDays(Number(e.currentTarget.value) === 90 ? 90 : 30);
            }}
          >
            {PERIODS.map((n) => (
              <option key={n} value={String(n)}>
                {t.days(n)}
              </option>
            ))}
          </select>
        </label>
        <label class="cov__toggle">
          <input
            type="checkbox"
            checked={noPrice}
            onChange={(e) => {
              setNoPrice(e.currentTarget.checked);
            }}
          />
          {t.onlyNoPrice}
        </label>
        <label class="cov__toggle">
          <input
            type="checkbox"
            checked={hideVerified}
            onChange={(e) => {
              setHideVerified(e.currentTarget.checked);
            }}
          />
          {t.hideVerified}
        </label>
      </div>
      <p class="hint" aria-live="polite">
        {failed ? t.failed : !data ? t.loading : rows.length === 0 ? t.empty : ""}
      </p>
      {failed && (
        <button
          type="button"
          class="btn btn--secondary"
          onClick={() => {
            setAttempt((n) => n + 1);
          }}
        >
          {t.retry}
        </button>
      )}
      {shown.length > 0 && (
        <table class="cov__table">
          <caption class="sr-only">{t.tableLabel}</caption>
          <thead>
            <tr>
              <th scope="col">{t.venue}</th>
              <th scope="col">{t.views}</th>
              <th scope="col">{t.directions}</th>
              <th scope="col" class="cov__minor">
                {t.fromSearch}
              </th>
              <th scope="col" class="cov__minor">
                {t.fromLink}
              </th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => {
              const venue = venues.get(r[0]);
              const name = venue?.name ?? r[0];
              return (
                <tr key={r[0]}>
                  <th scope="row">
                    <a
                      href={`/admin/locale/${r[0]}?c=${r[1]}`}
                      aria-label={t.reportOf(name)}
                      data-testid="interest-report"
                    >
                      {name}
                    </a>
                    <span class="interest__state">
                      {[venue?.city, state(r)].filter(Boolean).join(" · ")}
                      {!venue && read.has(r[1]) ? ` · ${t.notInMap}` : ""}
                    </span>
                    <span class="cov__sub">
                      {t.fromSearch}: {r[4]} · {t.fromLink}: {r[5]}
                    </span>
                  </th>
                  <td>{r[2]}</td>
                  <td>{r[3]}</td>
                  <td class="cov__minor">{r[4]}</td>
                  <td class="cov__minor">{r[5]}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
      {rows.length > 0 && <p class="hint">{t.shown(shown.length, rows.length)}</p>}
      {rows.length > limit && (
        <button
          type="button"
          class="btn btn--secondary"
          onClick={() => {
            setLimit((n) => n + PAGE);
          }}
        >
          {t.more}
        </button>
      )}
      <p class="hint">{t.help}</p>
    </section>
  );
}
