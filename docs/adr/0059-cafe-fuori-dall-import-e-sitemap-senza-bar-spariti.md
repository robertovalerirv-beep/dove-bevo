# 0059 · I café restano fuori dall'import, tranne quelli confermati; la sitemap conosce ogni bar sparito

- **Stato:** decisa da Roberto il 24/12/2026 in chat · **Data:** 2026-12-24 · SPEC 1.26 (5.1); completa l'ADR 0053. Non cambia schema, API, D1, scritture, interfaccia e `docs/feature_list.json`.

## Contesto
Search Console (24/12/2026) segnala due motivi nuovi: «Pagina alternativa con tag canonical appropriato» ed «Esclusa in base al tag "noindex"», il secondo anche per pagine in sitemap. Misure sul sito vivo:
- Le 623 pagine della sitemap rispondono 200, con il canonical giusto e senza `noindex`.
- Le pagine alternative sono i 6 link `/?at=…` di «Apri la mappa» (ADR 0057), con canonical alla home: esclusione voluta.
- Tre schede con un prezzo rispondono `noindex`: `n14110635202` My Home Café e `n6539942448` Lucky bar (Milano), `w211927698` Special Coffee (Roma). Su OSM esistono, come `amenity=cafe`; l'import scarta i café, quindi non erano più sulla mappa e i loro prezzi di ottobre erano orfani.
- La sitemap riconosceva un bar sparito solo nelle 30 celle aperte per pagina (74 celle con un prezzo di un bar OSM, Special Coffee alla 48ª): un isolate appena partito poteva elencarlo. Riprodotto con un test.

## Decisione
1. **Café:** restano fuori dall'import. Fanno eccezione quelli confermati da Roberto, in `KEPT_CAFES` (`scripts/osm-import/osm.ts`): i tre qui sopra. Tengono la chiave OSM, quindi ritrovano i prezzi. Aggiungerne uno è una riga.
2. **`bars.json`:** l'import scrive le chiavi dei bar di ogni cella. Sitemap, pagine città e `/copertura` lo leggono una volta per isolate e tolgono ogni bar sparito, qualunque sia il numero di celle. Una cella senza elenco o un file non letto non fanno sparire nessuno, come prima.

## Scartate
- Reinserire i tre a mano da `/admin`: chiave nuova, prezzi da riscrivere.
- Alzare il tetto di 30 file: il piano gratuito ammette 50 letture per richiesta, le celle sono già 74.

## Conseguenze
- Un file in più (circa 440 KB, mai scaricato dai visitatori); `JSON.parse` 2,3 ms (Node, misura locale su dati della stessa grandezza). La sitemap apre un file invece di 30.
- Se OSM cancella uno dei tre café o ne cambia il tipo in uno non importato, esce dalla mappa come ogni altro bar.
- Rollback con `git revert`: nessun dato toccato.
