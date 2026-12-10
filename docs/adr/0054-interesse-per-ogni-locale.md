# 0054 · Interesse anonimo per ogni locale e report per i gestori

- **Stato:** accettata · **Data:** 2026-12-10 · SPEC 1.21 (D-38, 7.9, 8, 12, 14, MI-01…MI-04, MD-11), decisa da Roberto in chat

## Contesto
Roberto vuole usare `/admin` per agganciare nuovi locali: servono numeri da mostrare a un gestore prima che firmi «Gestore verificato» (ADR 0033). Fino alla 1.20 l'apertura della scheda portava la chiave del bar solo per i verificati: per un locale non cliente non esisteva alcun dato, e per un cliente mancava il «prima» da confrontare con il «dopo». Questi conteggi non si ricostruiscono dopo: ogni giorno senza contarli è perso.

## Decisione
- **Cosa si conta, per bar pubblico e per giorno:** aperture della scheda; di queste, quelle dalla ricerca per nome (`from: search`) e quelle di una visita partita dall'indirizzo del bar (`from: link`: Google, un link condiviso); tocchi su «Indicazioni» (evento `directions`). Il client manda chiave e cella **del bar**; mai la posizione di chi guarda né il testo cercato.
- **Dove:** tabella nuova `venue_daily (day, venue_key, cell, views, directions, from_search, from_link)`, chiave `(day, venue_key)`. Non `metrics_daily`: lì ogni proprietà è una riga a sé, e non si saprebbe quante aperture di *quel* bar arrivano dalla ricerca. Chiave, cella e provenienza non entrano mai in `metrics_daily`, che continua a contare tutte le schede viste (M5-03 invariato).
- **Chiavi inventate:** il Worker conta solo un bar pubblico in quella cella (`publicVenueName`: file statico della cella, `venues_user` approvato, non nascosto), una lettura per bar del beacon. Un'app costruita prima della 1.21 manda la chiave di un verificato senza cella: si usa la cella salvata dall'admin.
- **Numeri difendibili:** ogni indirizzo (IPv6 ridotto a /64) conta una volta per bar, tipo e giorno, con un HMAC a sale giornaliero in `dedup` (cancellato entro 48 h, come conferme e segnalazioni). Così un concorrente o le prove di Roberto non gonfiano un locale; costo: una scrittura in `dedup` per bar contato.
- **Conservazione:** 400 giorni (un anno e un mese, per confrontare la stagione), pulizia nel cron.
- **Admin:** `GET /api/admin/interest?days=30|90` (una lettura di intervallo di `venue_daily`, al massimo 300 bar, più i bar con un prezzo attivo) e `GET /api/admin/venue/:key` (un anno di righe del bar e il conteggio di `price_obs` per l'indice `po_venue`). Nomi, prezzi, mediane (D-12) e posto nell'Elenco (ordine della 1.19) si calcolano nel browser dai dati pubblici della cella, con lo stesso codice della mappa. Il report si stampa o si salva in PDF con il browser: nessuna dipendenza.
- **Migrazione `0019`:** copia in `venue_daily` le aperture dei verificati già contate in `metrics_daily`; «Gestori verificati» legge da `venue_daily`.

## Alternative scartate
- **Contare all'arrivo di `GET /api/venues/:key/prices`:** non distingue la provenienza, conta anche le riletture dopo un contributo e i crawler.
- **Contatori per zona (cella):** utili per i locali con poche aperture, ma dicono dove la gente guarda la mappa; Roberto li ha tenuti fuori per ora.
- **Data di attivazione del verificato in D1, per il prima e dopo:** l'ADR 0033 tiene fuori ogni dato di contratto; il report mostra i mesi, Roberto sa quando ha attivato.
- **Analytics di terze parti:** vietati (SPEC 2.3, 20).

## Conseguenze
- Una visita che apre N schede scrive N righe in `dedup` e N upsert in `venue_daily`, sotto la quota di eventi per indirizzo (3.000 al giorno) e lontano dalle 100.000 scritture gratuite.
- Le app native contano le aperture (stesso `app.tsx`, nuovo hash nel contratto) ma non «Indicazioni», perché hanno una scheda loro.
- «Indicazioni» sono tocchi, non arrivi al locale: il report lo dice.
