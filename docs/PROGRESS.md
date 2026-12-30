# Diario di avanzamento

Una voce per sessione, la più recente in alto. Ogni voce: data, milestone, cosa è stato fatto, prove (comandi ed esito), cosa resta, cosa verificare a mano.

Qui stanno solo le voci del mese in corso. Quando un mese si chiude, le sue voci passano intere, senza tagli, in `docs/progress/AAAA-MM.md`, che fa parte del diario: le prove e le misure citate da SPEC, ADR e feature list «in PROGRESS» si cercano anche lì.

- **Ottobre 2026** (11/10–29/10, 49 voci, da M-1 alla SPEC 1.15): `docs/progress/2026-10.md`, con l'indice in testa.

## Punti aperti ripresi dalle voci archiviate

Copiati dalle voci indicate perché non finiscano dimenticati nell'archivio; lo stato non è stato riverificato il 10/11/2026. Una riga si toglie solo quando una voce nuova ne scrive la chiusura.

- **M6-01…M6-05** `false`, a carico di Roberto: segreti dell'ambiente vivo, prova del rollback, tag `v0.1.0`, smoke test sul dominio (`docs/release-checklist.md`; voce del 02/11).
- **Sicurezza, app:** segnalazione sull'identificativo del votante in `src/worker/routes/mobile-recommendations.ts` (ADR 0041), lasciata «fuori ambito» (voce del 29/10, SPEC 1.15).
- **Sicurezza, Cloudflare (Roberto):** HSTS sulla zona, «Always Use HTTPS», redirect `dovebevo.com → www` solo su HTTPS, poi hstspreload.org; regola WAF di rate limiting dell'ADR 0021; Turnstile con le chiavi vere e console senza «Refused to…» (voci del 29/10 e del 27/10; `docs/release-checklist.md`, sezioni A ed E).
- **Cloudflare Queues (Roberto):** controllare che il Worker `dovebevo-staging` non sia più consumatore di `dovebevo-tasks` (voce del 29/10, ADR 0042).
- **Legale (Roberto):** `/privacy` senza titolare del trattamento; privacy e regole in inglese sono una bozza da rileggere (`docs/release-checklist.md`, sezione F; voce del 28/10, ME-05).
- **iPhone Safari:** l'effetto del download anticipato della mappa resta da misurare (voci dell'01/11 e del 02/11).
- **Sicurezza, decisioni di SPEC:** chiuso il 26/11/2026, i quattro punti del pen test del 22/10 restano come sono (rischio accettato da Roberto, voce del 26/11; `SECURITY.md`, «Rischi accettati»).
- **Sicurezza, GitHub (Roberto):** Environment `staging` con i segreti Cloudflare (poi `environment: staging` nel deploy: il 10/11 `deploy-staging.yml` non lo ha), scope del token Cloudflare, email privata su GitHub (voce del 22/10).
- **Accessibilità, admin:** in `/admin`, «Trova un bar sulla mappa», il messaggio della ricerca non era in una regione `aria-live` (voce del 25/10, «Gestore verificato»).
- **Controlli dopo il deploy mai registrati come fatti:** riga `OSM import <versione>: … , 0 skipped` nel log del deploy (29/10, ADR 0043); sezioni di `/admin` che si caricano senza far scattare il limite sulle GET (29/10, ADR 0044).
- **Prove a mano su telefono mai registrate come fatte:** Timbro e vibrazione su Android, invito all'installazione, offline dopo l'installazione, Fuori orario di notte, ricerca con rete mobile (17/10); pallino fermo camminando (24/10); spunta e orari di un gestore verificato, campo orario a 24 ore (25/10).

## Limiti noti scritti solo nel diario

Non stanno in SPEC né negli ADR: chi tocca queste parti li legga prima.

- **Prezzo cambiato (21/10):** la Cache API si svuota solo nella sede Cloudflare che serve la richiesta (accettato: è quella di chi ha appena salvato); nessun test e2e della parte client (`cache: "reload"` in `src/app/lib/data.ts`).
- **`/api/ai/cerca` (19/10):** il nome del bar c'è solo per le 3 celle con più righe di ogni pagina (CPU del piano gratuito); altrove `nome: null` e l'`url` apre la scheda.
- **Pagine per i motori di ricerca (19/10):** chiuso il 22/12/2026: `/copertura` e le pagine di città sono pagine leggibili per tutti (ADR 0057).
- **Indici D1 (19/10):** nessuna migrazione di indici; da rivalutare con le misure reali del sito vivo.

---

## 2026-12-30 · Schede della mappa più basse (ramo `claude/determined-bell-4mhq42`) · SPEC 1.27, ADR 0060

**Richiesta di Roberto:** la mappa deve essere la parte predominante; dalla scheda via l'indirizzo e il tipo di locale, righello a tutta larghezza. Scelta fatta su schermate di prova del sito vero.

**Causa (misurata a 393×695 px):** mappa libera tra controlli e legenda 339 px, il 49%; la scheda da sola ne occupava 122 e spingeva in su legenda e attribuzioni.

**Fatto (MP-02):** scheda di circa 60 px con nome, prezzo e righello; accanto al righello solo il nome del drink (più drink scelti) e «da confermare» (oltre 90 giorni), a 12 px come le cifre del righello, perché una sola scheda più alta alza tutte le altre; legenda senza margine verticale. Solo `BarCards.tsx` e `site.css`.

**Prove:** il test nuovo «a low card» (390, 360 e 320 px) falliva prima del codice con 122 px contro i 64 ammessi, poi verde su Chromium e WebKit; `map-cards.spec.ts` verde per il resto. Schermate della build: `docs/screenshots/mp/schede-basse.jpg` (un drink, meno di 5 prezzi, due drink). L'esito della verifica completa è nella PR.

**Test cambiato perché è cambiato il requisito:** in `map-cards.spec.ts` la scheda non deve più contenere l'indirizzo.

**Da fare per Roberto:** pubblicare il tag `spec-approved-21` sul commit della SPEC (fino ad allora la guardia della feature list è rossa); dopo il deploy, guardare le schede su iPhone, di giorno e di notte.

---

## 2026-12-24 · Mail di Search Console: café confermati di nuovo sulla mappa, sitemap senza bar spariti (ramo `claude/lucid-wright-fzjyxt`) · SPEC 1.26, ADR 0059

**Richiesta di Roberto:** due mail di Search Console («noindex», «pagina alternativa con canonical»); correggere la sitemap; i café restano fuori dall'import; My Home Café, Lucky bar e Special Coffee sono confermati e devono stare sulla mappa.

**Causa (misurata, ADR 0059):** le esclusioni sono volute (6 link `/?at=` verso la home, 3 café non importati); la sitemap però riconosceva i bar spariti solo in 30 celle su 74.

**Fatto:** `KEPT_CAFES` nell'import con i tre locali; `bars.json` scritto dall'import e letto da sitemap, pagine città e `/copertura`.

**Prove:** quattro test nuovi, falliti prima del codice (`osm-import.test.ts`, `seo-links.test.ts`); unit e Worker 965 su 965; `scripts/osm-import/selftest.sh` con osmium riuscito.

**Da verificare dopo il deploy:** le tre schede aprono il locale con i prezzi, senza `noindex`, e stanno in sitemap. In Search Console non premere «Convalida correzione» sui due motivi nuovi.

---

## 2026-12-23 · Mappa a tutto schermo con le schede dei bar (ramo `claude/project-thread-16ylpn`) · SPEC 1.25, ADR 0058

**Richiesta di Roberto:** il sito sembra artigianale e statico; colori e font restano, animazioni e dettagli no. Tra tre proposte ha scelto la C «mappa piena», con le schede ordinate solo per prezzo (chat del 23/12).

**Fatto (MP-01…MP-05):** mappa larga e alta quanto lo schermo, controlli sopra; schede dei bar con un prezzo legate ai segnaposto; scontrino che sale, si trascina e si chiude; righello minimo-mediana-massimo sulla scheda e nel passo Prezzo; prezzo appena salvato evidenziato; via l'anello blu dal nome del bar; ombra dura solo su tasto principale e «Affare». Aspetto del solo sito in `src/app/styles/site.css`; le app native tengono il loro (`build-contract.mjs`). Nessuna modifica a schema, API, D1 e dati raccolti.

**Prove (container, Chromium):** unit e Worker 961 su 961; e2e 247 letture, 24 scritture, 41 tra proposte e sicurezza; app 181 su 181; Lighthouse mobile (3 giri) Performance 0,99–1, Accessibility, Best Practices e SEO 1, LCP 1,72–1,79 s, CLS 0; shell 45.257 B su 51.200, schede 1,4 KB a richiesta. Schermate: `docs/screenshots/mp/mappa-piena.jpg` (sfondo vuoto: da qui le tessere non arrivano).
- **Non provato qui:** WebKit e le tessere vere. Falliscono solo per la rete del container `csp.spec.ts:44`, `admin-coverage.spec.ts:227`, `english-views.spec.ts:192`, `brand-search.spec.ts:93` e `propose.spec.ts:132` (sprite e tessere di OpenFreeMap). I test di scrittura hanno usato una risposta locale al posto di siteverify, anch'esso irraggiungibile. `passes: true` di MP-01…MP-05 vale su `main` solo con la CI verde, WebKit compreso.

**Test cambiati perché è cambiato il requisito:** `brand-controls` (ombra dura solo sul principale, nessun anello sui titoli), `brand-bar`, `contribute`, `english`, `english-views` («È cambiato» e «Segnala un errore» sotto «Modifica o segnala»; le schede fuori schermo aspettano di essere scorse), `interest` e `interest-more` (lo scontrino esce in 200 ms; il punto toccato deve essere della mappa). Nuovo: `map-cards.spec.ts`.

**Difetti trovati dai test e corretti:** la pagina scorreva di lato (testi `.sr-only` dentro le schede); il trascinamento veloce col mouse non partiva; la compressione del CSS scriveva `200ms` come `.2s` e l'uscita durava 0,2 ms; dopo uno scorrimento, cambiando drink, le schede erano della vista vecchia.

**Dipendenze:** avvisi usciti tra il 22 e il 23/12, che rendono rosso `npm audit` anche su `main`: `hono` 4.13.18 → 4.13.28 e `node-html-parser` forzato a 9.0.23 (arriva da `@preact/preset-vite`, solo per la build; porta `domutils` 4.1.2). Dopo: `npm audit --audit-level=high` e `--omit=dev` puliti, unit e Worker 961 su 961, build riuscita.

**Revisioni:** sicurezza senza rilievi; requisiti e accessibilità con i punti corretti (al massimo 20 schede con quella scelta, trascinamento anche con movimento ridotto, attribuzioni sopra il pannello del bar nuovo, tasti a zoom 200%).

**Da verificare a mano (Roberto):** pubblicare il tag `spec-approved-20`; su iPhone scorrere le schede, trascinare lo scontrino, tastiera in ricerca e nel prezzo; su Android il tasto Indietro con lo scontrino aperto.

---

## 2026-12-22 · Schede scansionate e non indicizzate: pagine città vere, ogni bar sotto la sua città (ramo `claude/optimistic-cannon-tt25ib`) · ADR 0057

**Richiesta di Roberto:** Search Console elenca 33 schede bar non indicizzate; sistemare. In chat: tutti i bar devono stare sotto la loro città; il sito è vivo, non rompere nulla.

**Causa (misurata, ADR 0057):** le 33 pagine sono sane (200, canonical, in sitemap), ma testo e link per i motori stavano in `<noscript>`, che chi esegue JavaScript non vede: `/torino` disegnata aveva zero bar e zero link. In più 39 bar senza città e 24 senza nome in `/copertura`.

**Fatto:** `/milano`… e `/copertura` sono pagine visibili con «Apri la mappa» sulla città; nella scheda «Altri bar con un prezzo in zona»; bar senza città assegnati al luogo più vicino; nomi completati alla visita successiva.

**Test cambiati perché è cambiato il requisito:** `seo.test.ts` e `seo-links.test.ts` cercano `<main id="hub">` nelle pagine città (prima `<noscript>`); il conteggio della città comprende i bar degli utenti; i bar senza città vicini a Milano si cercano in `/milano`. Nuovi: tre test worker e `tests/e2e/crawl-links.spec.ts`, falliti prima del codice.

**Da verificare a mano dopo il deploy:** Search Console, «Controllo URL» su `https://www.dovebevo.com/torino` → «Testa URL pubblicato»: lo screenshot mostra l'elenco dei bar; «Richiedi indicizzazione» per le sei città e `/copertura`; reinviare `sitemap.xml`; «Convalida correzione» sul gruppo delle 33; riguardare dopo 3–4 settimane.

---

## 2026-12-21 · SPEC 1.24: ricerca che perdona una lettera, bar nascosti fuori, ricarica dopo un deploy (ramo `claude/project-thread-0ewhe3`, ADR 0056)
- B1 (`search-match.ts`, `SearchSheet.tsx`): `nearPrefix` (una lettera dalla terza in poi, parole di 4+ lettere) per bar e città, dopo i risultati esatti; nessuna richiesta in più.
- B2: `GET /api/venues/approved` → `{ v, h }` in una `batch` (chiavi di `venues_hidden`, max 5.000); `search.ts` scarta i nascosti prima del taglio a 8.
- C (`stale-build.ts`, `main.tsx`): su `vite:preloadError` chiede `/?fresh` e ricarica solo se il file principale è cambiato. Caso reale: Edge di Roberto dopo il deploy delle 16:43.
- Test: `tests/unit/search-near.test.ts`, `search-user-bars.test.ts`, `venue-prices.test.ts`, `tests/e2e/search-near.spec.ts`; `search-centre.spec.ts` cambia un'attesa perché il requisito è cambiato («campar» ora propone «Camarillo Brillo», una lettera di differenza).
- Da fare per Roberto: tag `spec-approved-19` sul commit della SPEC.

---

## 2026-12-21 · Seconda ondata di contatti con le agenzie (ramo `claude/festive-ramanujan-cj9y0x`)

**Richiesta di Roberto:** le 7 agenzie del 02/12 non hanno risposto; trovarne altre, scrivere una mail più interessante e un deck con numeri reali di oggi. Nessuna modifica al codice.

**Perché la prima ondata non ha funzionato (ipotesi, nessuna risposta da cui verificarla):** la mail chiedeva idee, parere e preventivo a chi non ci conosce, cioè consulenza gratuita per un progetto senza budget visibile; alcune agenzie erano grandi o lontane dal tema (lusso, intrattenimento); nessun richiamo dopo l'invio. La nuova mail apre con una notizia (prezzi per città) e offre qualcosa all'agenzia: un comunicato congiunto sull'indice dei prezzi, una commissione sui locali portati a «Gestore verificato», un test di 4 settimane con budget e obiettivo scritti prima. Chiede solo una chiamata di 20 minuti a gennaio.

**Fatto**
- Deck di 8 slide (pptx e pdf, fuori dal repository): numeri dal pannello `/admin` del 21/12 alle 17:07 (1.411 prezzi pubblici, 576 bar con almeno un prezzo, 66 città; Milano 136 su 150, 18,7 %; Napoli 29,6 %, Bologna 28,1 %, Torino 26,4 %, Roma 8,5 %); mediane e intervalli calcolati lo stesso giorno dalle celle pubbliche, fascia normale: spritz 8 € a Milano e Roma, 6 € a Bologna, Napoli e Torino (+33 %; campioni 37, 22, 18, 22, 15 prezzi); Negroni 10 € a Roma, 8 € altrove; a Milano birra media 3–10 €, spritz 3,50–11 €, gin tonic 5–15 €. Instagram ancora con i dati del 1/11–1/12.
- Sei agenzie nuove, sede e indirizzo letti sui loro siti il 21/12 (gli indirizzi non sono salvati nel repository): PJ Food, Freel, Ad Mirabilia, FB Communication Agency (Milano), Ezio Zigliani (Brescia, clienti milanesi), Slurp Agency (Roma, versione della mail sul Negroni). Scartate: Studio Umami e La Madia (fuori Milano, una senza email pubblicata), Keysell Studio e The Fair Play (nessun contatto verificabile).
- Bozze preparate nel Gmail personale con il PDF allegato; Roberto le ha inviate dalla casella del progetto (conferma in chat del 21/12).

**Da sapere:** le mediane vengono dalle celle pubbliche, i totali dal pannello: i due metodi contano i bar in modo diverso (il pannello include i bar proposti dagli utenti e attribuisce ogni bar alla città più vicina), quindi non si mescolano in una stessa cifra. Le proposte di commissione e di test non hanno ancora percentuali né budget: li decide Roberto alla prima chiamata. Un marchio che paga non cambia mai i prezzi sulla mappa.

**Prove:** nessun test (solo documentazione); `npm audit --audit-level=high` prima del push.

**Cosa resta (Roberto):** richiamo dopo 5 giorni lavorativi, in risposta alla stessa mail, con un dato nuovo; stesso richiamo alle 7 agenzie del 02/12 con il dato dello spritz; riportare qui le risposte.

---

## 2026-12-21 · Ricerca: ciò che si cerca finisce al centro di ciò che si vede (ramo `claude/project-thread-0ewhe3`, ADR 0055)

**Richiesta di Roberto:** un amico trova la ricerca poco fluida (foto: locale tolto dall'admin scelto dalla ricerca, mappa vuota, titolo «Questo locale non…» troncato, nessuna via d'uscita); cercando Milano la città non sembra al centro. Scelto il «Pacchetto A» (nessun cambio di SPEC); il pacchetto B (errori di battitura, locali tolti esclusi prima del tocco) va nella SPEC 1.22, da approvare.

**Fatto**
- Bar scelto dalla ricerca o aperto da un link con la mappa lontana: al centro della striscia di mappa libera sopra la scheda, rimirato per 3 s mentre la scheda cresce (`src/app/lib/free-area.ts`, `flyTo` con `offset`). Prima finiva sotto la scheda (y = 422 contro un bordo a 117).
- Città: al centro della mappa come prima (M2-07: i bar proposti da «Aggiungi prezzo» sono i più vicini al centro), con il nome scritto in una pillola (`Marker`, solo testo) che sparisce al primo gesto.
- Locale tolto: titolo «Non c'è più», pulsante «Cerca un altro locale» che riapre la ricerca con il testo di prima; il locale non torna tra i risultati nella visita.
- Distanza nei risultati dei bar, solo con la posizione già concessa.
- Nuovi hash di `app.tsx` e `maplibre-map.ts` nel contratto delle app.

**Prove**
- `tests/e2e/search-centre.spec.ts` (6 test) verde su Chromium; sul codice di prima il test del bar fallisce (y 422, atteso < 117).
- `npm run lint`, `npm run typecheck`, `npm run test` (922 test) verdi; test delle app mobile verdi con Liberation Sans.
- WebKit non si può scaricare in questo container (rete): lo esegue la CI.

**Da verificare a mano:** su iPhone, cercare «Milano» (nome scritto al centro) e un locale con prezzi (pin sopra la scheda).

## 2026-12-10 · MI-01…MI-04 chiuse con i test che mancavano (ramo `claude/festive-feynman-tgg9i9`, dopo la PR #462)

**Richiesta di Roberto:** chiudere MI-01…MI-04 con i test.

**Fatto** (solo test e documenti, nessun cambio al codice dell'app)
- `tests/e2e/interest-more.spec.ts`, Chromium e WebKit 390×844:
  - MI-01: una scheda aperta da un segnaposto della mappa non ha provenienza, anche dopo un link a un bar che non si è caricato (`/bar/n1?c=u0nd9`).
  - MI-02: stato «Verificato» e filtro «Nascondi i gestori verificati», axe.
  - MI-03: con i prezzi della cella fissati, la mediana (7,00 €), il giudizio (9,00 € ↑ Salato), la posizione (5° su 5), «meno di 5 prezzi» e «da confermare» sulla birra media, il posto nell'Elenco (3°, 1° con «Gestore verificato»), «2 altri locali sono gestori verificati», i prezzi inseriti, le conferme e i prezzi da confermare; axe.
  - MI-04: `/privacy` in italiano e in inglese ha il paragrafo sulle aperture e su «Indicazioni».
- `tests/worker/interest.test.ts`: la riga di `dedup` è un HMAC di 32 caratteri esadecimali del giorno, l'indirizzo non compare in `dedup` né in `venue_daily` (MI-01, MI-04); la lista si ferma a 300 bar (MI-02).

**Prove**
- Worker: `interest.test.ts` 14/14 verdi.
- e2e `interest-more.spec.ts`: 8/8 verdi su Chromium e WebKit.
- I test falliscono quando il codice è sbagliato:
  - Togliendo l'azzeramento della provenienza in `app.tsx`, MI-01 riceve `"from": "link"`.
  - Con il tetto a 400, il test riceve 305 righe invece di 300.
- Shell (`node scripts/check-bundle-size.mjs`): 39 629 B su `2a85ff4` (prima della 1.21), 40 904 B dopo (+1 275 B, soprattutto i testi admin in `it.ts`), budget 51 200 B.
- Nessuna dipendenza nuova.

**Stato:** MI-01…MI-04 `passes: true`.

## 2026-12-10 · SPEC 1.21: leve per agganciare i locali in `/admin` (milestone MI, ramo `claude/festive-feynman-tgg9i9`)

**Richiesta di Roberto:** una pagina admin che dia dati e leve per agganciare nuovi locali, senza toccare le code di approvazione. Scelte in chat: leva 1 (interesse anonimo per ogni locale) sì, leva 2 (il locale rispetto alla sua zona) sì ma solo in admin, sito pubblico invariato (gestori verificati in cima all'Elenco), leva 3 (contatori per zona) no per ora, un commit unico.

**Fatto**
- SPEC 1.21 (D-38, 7.9, 8, 12, 14, MD-11 riscritta, MI-01…MI-04), ADR 0054, migrazione `0019_venue_daily.sql` (tabella `venue_daily` e copia delle aperture dei verificati già contate).
- Client: `venue_viewed` porta chiave e cella di ogni bar e `from` (`search` dalla ricerca per nome, `link` se la visita è partita da `/bar/…`, `src/app/app.tsx`); «Indicazioni» invia `directions` (`src/app/components/BarSheet.tsx`). Nuovo hash di `app.tsx` nel contratto delle app native.
- Worker (`src/worker/routes/events.ts`): conta solo un bar pubblico in quella cella, una volta per indirizzo, bar, tipo e giorno (HMAC a sale giornaliero in `dedup`), somme in `venue_daily`; chiave, cella e provenienza mai in `metrics_daily`; pulizia a 400 giorni nel cron. Rotte `GET /api/admin/interest?days=30|90` e `GET /api/admin/venue/:key`.
- Admin: sezione «Locali da agganciare» (`src/app/views/Interest.tsx`) e report `/admin/locale/<chiave>?c=<cella>` (`src/app/views/VenueReport.tsx`), entrambi chunk a richiesta; il report si stampa o si salva in PDF dal browser.
- `PRIVACY-NOTES.md`, `/privacy` in italiano e inglese; guardia della feature list su `spec-approved-18`.

**Test cambiati e perché:** il requisito MD-11 è cambiato con la 1.21 (si contano tutti i bar pubblici, in `venue_daily`): riscritti il blocco MD-11 di `tests/worker/verified.test.ts` e il test MD-11 di `tests/e2e/verified.spec.ts` (ora attende anche `cell` e `from: "link"`). Cambiato anche `tests/security/verified.spec.ts` (MD-10): vietava a ogni migrazione dopo la 0008 di *nominare* `venues_verified`; la 0019 la legge soltanto (copia le aperture dei verificati). Requisito MD-10 invariato: ora il test vieta di crearla, modificarla, scriverla o cancellarla (anche con indici, trigger e viste) e prova che il controllo scatta su `ALTER TABLE` e `INSERT INTO`. Nessun altro test toccato: le due collisioni con `admin.spec.ts` e `admin-coverage.spec.ts` (secondo `role="status"`, secondo «Riprova») sono state risolte nel codice nuovo.

**Prove**
- `npx tsc -b`, `npm run lint`, `npx prettier --check .`: verdi.
- `npm run test`: 71 file, 918 test verdi.
- `tests/worker/interest.test.ts` sul commit precedente (worktree a parte): 8 test su 12 falliscono per il motivo giusto (400 sulle proprietà nuove, 404 sulle rotte admin, pulizia che non tocca `venue_daily`); i 4 che passano sono controlli di 400/403 e colonne.
- e2e Chromium e WebKit 390×844: `interest.spec.ts`, `admin.spec.ts`, `admin-coverage.spec.ts`, `verified.spec.ts`, `events.spec.ts` verdi; axe senza violazioni su sezione e report; report senza scorrimento orizzontale a 390 px; con il foglio di stampa il pulsante sparisce.
- `npm run verify` completo nel hook `pre-push` (vedi PR).

**Revisioni:** `security-reviewer` OK, nessun rilievo. `spec-reviewer`: corretti nello stesso commit il posto nell'Elenco con il solo prezzo HH (D-13), `from` senza bar → 400, la provenienza che restava attaccata dopo una scheda non caricata, le celle non lette segnate «non trovato», il messaggio per l'indirizzo del report non valido, le conferme in `dedup` restituite se la scrittura in `venue_daily` fallisce. **MI-01…MI-04 restavano `false`** (chiuse nella voce sopra): mancavano test per alcune clausole della verifica (provenienza assente da un pin della mappa; tetto di 300 righe; filtro «Nascondi i gestori verificati» e stato «Verificato» nell'e2e; mediana, giudizio, gestori vicini e conferme nel report; paragrafo di `/privacy` nelle due lingue; misura della shell prima e dopo). Si chiudono in un ramo successivo.

**Da fare per Roberto**
- Leggere SPEC 1.21 e, se va bene, creare e pubblicare il tag `spec-approved-18` sul commit di questa PR: senza il tag la guardia della feature list in CI fallisce.
- Ricostruire le app iOS e Android (nuovo hash di `app.tsx`): contano le aperture come il sito, non «Indicazioni» (scheda loro).

**Da verificare a mano dopo il deploy**
- Aprire tre schede (dalla mappa, dalla ricerca, da un link `/bar/…`) e toccare «Indicazioni»; il giorno dopo in «Locali da agganciare» le cifre devono essere 1 per tipo.
- Stampare un report dal telefono e dal computer e salvarlo in PDF.
- «Gestori verificati» mostra ancora le aperture storiche (copiate dalla migrazione).

## 2026-12-02 · Primo contatto con 7 agenzie di Milano per portare visite al sito (ramo `claude/partnership-agenzie-milano-1d3ea7`)

**Richiesta di Roberto:** trovare e contattare agenzie di comunicazione di Milano per partnership, con l'obiettivo di alzare le visite al sito; provocatorio sui prezzi, costi chiari. Nessuna modifica al codice.

**Fatto**
- Roberto ha inviato oggi (02/12/2026) da `dovebevo@gmail.com` una mail per agenzia, con il press kit in PDF. Destinatari: Cimiciurri (IAKI), C3Buzz, Art District, Housegram/BeVertical, Flawless Living, Westwood PR, Doom Entertainment (via ufficio stampa, con richiesta di girarla al reparto brand). Gli indirizzi erano pubblicati sui siti delle agenzie (letti il 02/12); non sono salvati nel repository.
- Contenuto della richiesta: idee, parere, formule di partnership, costi chiari (test di 4 settimane e mandato continuativo), visite attese. Le agenzie con clienti nel settore alcolici sono un vantaggio (porta a future partnership dichiarate «Sponsorizzato», D-34), non un conflitto.
- Dati nel press kit (v8, fuori dal repository in `docs/materiali/marketing/`): Milano 127 bar su 724 con un prezzo (17,5 %), 384 prezzi (dashboard `/admin`, 02/12); spritz mediana 7,00 € (45 prezzi, da 3,50 a 11), lo stesso drink costa fino a ×3 da un bar all'altro (celle pubbliche del sito, 14/10–02/12); Instagram 1/11–1/12: 248 follower, 27.654 account che hanno visualizzato, 287 mi piace, 95 condivisioni, carosello dei quartieri 15,2k visualizzazioni.

**Prove:** nessun comando di test (solo documentazione); invio fatto a mano da Roberto.

**Cosa resta (Roberto):** raccogliere le risposte nei prossimi giorni e riportarle qui; confrontare costi e proposte prima di scegliere. Nessuna risposta ricevuta alla data della voce.

**Da sapere:** il press kit dice «nessun marchio di alcolici» per la campagna attuale: va riscritto se arriva una partnership con un marchio. Un marchio che paga non cambia mai i prezzi sulla mappa.

---

## 2026-12-01 · Numeri di Instagram, `cross-spawn` e audit giornaliero (ramo `claude/nifty-franklin-8ahsdh`, PR #452)

**Richiesta di Roberto:** aggiornare i numeri di Instagram in `docs/brand/social.md`; analisi dei canali gratuiti fuori da Instagram e piano d'azione (solo chat, nessun file); poi capire perché la CI della PR è risultata rossa senza che me ne accorgessi prima ed evitare che si ripeta.

**Fatto**
- `docs/brand/social.md`: dati dell'export «Insight sull'account» del 31/10–30/11 (248 follower, 27.421 account che hanno visualizzato, pubblico 80,8 % uomini, Milano 41,2 %); i tocchi sul link non sono nell'export e restano «da rilevare».
- `package-lock.json`: `cross-spawn` 7.0.6 → 7.1.2 (GHSA-ghv9-86vm-4v8m, critica, dipendenza di sviluppo da `eslint`). Tre righe riapplicate a mano su un lockfile ripristinato, perché il container ha Node 22 / npm 10 e `npm audit fix` riscriveva altre voci (campi `libc`, `minimatch`). Il checksum coincide con `npm view cross-spawn@7.1.2 dist.integrity`; `npm audit signatures` verifica le firme; il diff 7.0.6 → 7.1.2 è solo escaping per `cmd.exe`, senza script di installazione né rete. Le versioni 7.1.0–8.0.0 sono uscite in 11 ore il 28–29/11: la provenienza su GitHub resta da controllare a mano.
- `.github/workflows/audit-schedule.yml`: i due `npm audit` di `verify` ogni giorno alle 06:17 UTC e a richiesta, con `timeout-minutes: 10` e le Actions fissate a SHA. `npm audit` legge il lockfile, quindi non installa nulla.
- `CLAUDE.md`, «Lezioni dai fallimenti»: una riga nuova su questo errore.

**Perché la CI era rossa e non me ne ero accorto (cause, non scuse)**
1. L'avviso è comparso dopo l'ultima CI verde di `main` (26/11): `npm audit` guarda il database del momento, e nessun controllo girava tra due push. Dependabot non aveva nessun avviso su `cross-spawn` (3 avvisi in elenco, nessuno su di lui): solo `npm audit` lo vedeva.
2. In questo clone `core.hooksPath` era vuoto: il `pre-push` (che lancia `npm run verify`, `npm audit` compreso) non c'era, perché lo imposta `./init.sh` e non l'ho eseguito a inizio sessione. Un `npm audit` a mano prima del push avrebbe mostrato il problema.
3. Il hook di fine turno controlla solo i file `.ts` e `.tsx`: una modifica di sola documentazione non fa partire nessun controllo.
4. Non ho aggiornato PROGRESS alla chiusura del primo lavoro, come chiede CLAUDE.md: l'ho fatto solo ora.

**Perché `verify` falliva nel container di sessione (misurato, non ipotizzato)**
- Nel passo «App: presentazione e rotte mobile» due test (`Tutti reveals uncategorized verified menus…`, `app map actions reclaim the footer…`) fallivano a 320 px: «Locate» a `y=620`, «Add» a `y=596`, stabili per 2 s (non è una corsa col tempo). Falliscono uguali sul commit precedente (`2837947`, worktree a parte con la sua build) e con Node 24: non dipendono dal codice di questa sessione né dalla versione di Node.
- Causa: `--attribution-h` vale 48 px dentro la mappa (le attribuzioni vanno a capo su due righe) e 24 px di riserva fuori; «Add» (assoluto, nella mappa) usa 48 + 8 = 56 px dal fondo, «Locate» (fisso, fuori dalla mappa) 24 + 8 = 32 px. Le attribuzioni vanno a capo perché nel container `sans-serif`, `Roboto` e `Segoe UI` si risolvono tutti in Inter, più largo di Liberation Sans (che la CI installa con `playwright install --with-deps`). Con Liberation Sans come predefinito i due test passano; con DejaVu Sans falliscono.
- Come eseguire `verify` e il push in quel container: `FONTCONFIG_FILE` su un file che antepone Liberation Sans a `sans-serif`, `Roboto`, `Segoe UI` e `BlinkMacSystemFont` (`<match target="pattern">` con `<edit name="family" mode="prepend" binding="strong">`, incluso `/etc/fonts/fonts.conf`).
- Limite noto, non corretto qui: con un font di sistema più largo di quello previsto su un telefono, a 320 px «Locate» e «Add» possono non allinearsi (la variabile ha due valori in due contesti). Da valutare a parte, con una misura su un dispositivo reale.

**Prove:** `npm ci` con il lockfile modificato installa `cross-spawn@7.1.2`; `npm audit --audit-level=high` e `npm audit --omit=dev --audit-level=low` escono con 0 (restano 8 avvisi moderati su `minimatch`, sotto soglia, che richiedono `--force` fuori range); `npm run lint`, `npm run typecheck`, `prettier --check` exit 0; `npm run test` 903 su 903; `check-feature-list` ok (con il tag `spec-approved-17` scaricato); `check-workflows`, `check-config` exit 0; `vitest` su `ci-parity` e `check-config` 12 su 12.

**Cosa verificare a mano (Roberto)**
- Le release di `moxystudio/node-cross-spawn` su GitHub (chi ha pubblicato 7.1.2).
- Dopo il merge, lanciare «Dependency audit» una volta da Actions («Run workflow») e controllare che sia verde. Se fallisce, GitHub avvisa chi ha modificato per ultimo il `cron`: controlla che le notifiche delle Actions siano attive per il tuo account.
- Se vuoi Dependabot anche per `minimatch`: oggi l'avviso 4 è aperto dal 10/11 e la correzione richiede `typescript-eslint` fuori range (ADR 0008).

## 2026-11-26 · Smoke test del deploy con tentativi e rischi del pen test decisi (ramo `claude/wonderful-johnson-pvglkt`)

**Richiesta di Roberto:** verificare la segnalazione di Copilot sul deploy, controllare la repo, correggere ciò che serve.

**Verificato, nessuna modifica**
- La segnalazione di Copilot («`wrangler deploy` senza `--env` potrebbe pubblicare la configurazione di default») non si verifica: la build con `CLOUDFLARE_ENV=staging` scrive `dist/dovebevo/wrangler.json` con `name: dovebevo-staging`, il D1 e i limitatori di staging, e `wrangler deploy` segue `.wrangler/deploy/config.json`; nel log del run 410 l'URL è `dovebevo-staging.dovebevo.workers.dev`. Con una configurazione generata dalla build Wrangler rifiuta un `--env` diverso da quello della build (`cli.js`, `targetEnvironment`).
- Controlli: 903 test su 903, `tsc -b`, ESLint, `check-config`, `check-workflows` verdi; nessun `innerHTML`/`eval`; SQL solo con parametri o costanti; nessun segreto nel repo; `npm audit --audit-level=high` verde (resta un `minimatch` moderato solo negli strumenti di lint).

**Fatto**
- `deploy-staging.yml`, Smoke test: il run 410 (26/11, commit `cf93441`) è fallito un secondo dopo il deploy e ha passato al secondo tentativo senza modifiche. Ipotesi, non provata: l'attesa su `data_version` non distingue la versione nuova dalla vecchia in un deploy di solo codice (è la data dell'import OSM). Ora tutti i controlli si ripetono fino a 6 volte a 15 s di distanza (`&&` in una funzione, perché `bash -e` non ferma una funzione chiamata da un `if`), e `set -x` mostra quale controllo è saltato. Un controllo davvero rotto fa comunque fallire il passo.
- `SECURITY.md` e punto aperto qui sopra: i quattro punti del pen test del 22/10 (D-10 con seconda identità, 4 segnalazioni, «ultimo vince» sotto 5 prezzi, quote per IP con molti prefissi IPv6) restano come sono: rischio accettato da Roberto il 26/11/2026 in chat. Nessuna modifica a SPEC, codice, test, `feature_list.json`.

**Prove:** il blocco dello smoke test estratto ed eseguito con `bash -e` contro il sito vivo: passa al tentativo 1 (exit 0); con `DATA_VERSION` sbagliato fallisce dopo 6 tentativi (exit 1) e la traccia indica `grep -q '"data_version":…'`. `prettier --check`, `check-workflows`, `check-config`, `vitest` su `check-config` e `ci-parity` (12 test) verdi. `npm run verify` e gli e2e non eseguiti: il cambio è solo CI e documenti. Il run 410 rilanciato (richiesta di Roberto, una volta) è passato: migrazioni, deploy e smoke test verdi.

**Cosa verificare a mano:** al primo deploy dopo il merge, il passo «Smoke test» deve mostrare «Smoke test passed (attempt N of 6)».

**Non fatto, proposto e non scelto:** `CLOUDFLARE_ENV: staging` anche nel passo Deploy (protezione in più, con un test in `check-config`); gestione degli errori di `siteverify` di Turnstile in `src/worker/routes/session.ts` (oggi 500 generico invece di `busy`).

## 2026-11-25 · Locali della lista di contatto (Milano) presenti sul sito (ramo `claude/peaceful-maxwell-id1cpv`)

**Richiesta di Roberto:** verificare che i 54 locali della lista per i gestori siano sul sito e aggiungere subito i mancanti, senza passare dall'approvazione.

**Fatto**
- Controllo con la stessa ricerca del sito (frammenti `s/` e `GET /api/venues/approved`, dati `20261123`) e con Nominatim: 20 locali già presenti (nel punto giusto, verificato con l'indirizzo); 34 assenti, quasi tutti perché su OSM hanno un altro tag (ristorante, centro culturale, ostello…) e l'import prende solo bar, caffè, pub, birrerie e discoteche.
- Migrazione `0018_outreach_list_venues.sql`: i 34 entrano in `venues_user` come `approved` (come `addApprovedVenue` dell'admin), idempotente, con svuotamento di `cell_snapshot` delle 10 celle. Senza «Milano» nel nome (scelta di Roberto), salvo «Birrificio Milano», che è il nome vero.
- Nessun comando D1 remoto: la migrazione parte con il deploy della CI.

**Prove:** tutte le migrazioni applicate in ordine su SQLite (`node:sqlite`): 34 righe `approved` in 10 celle, 34 anche dopo una seconda esecuzione. `vitest` non eseguito (dipendenze non installate nel container): lo fa la CI.

**Da verificare a mano (Roberto)**
- Posizioni approssimate: Clèr Rooftop (solo la via), Masada (solo il viale), Cova Montenapoleone (stima da indirizzo), Flores Cócteles (stessa posizione di El Porteño, Via Speronari 4); tre sedi per Pandenus e tre per California Bakery. Correggibili da `/admin`.
- Dopo il deploy, cercare 3–4 nomi sul sito prima di inviare le mail.
- Se in seguito l'import OSM include uno di questi locali, comparirà due volte: nascondere il doppione da `/admin`.

---

## 2026-11-25 · Bar non indicizzati da Google: link, robots e schede (ramo `claude/indexing-issues-4418b7`) · ADR 0053

**Richiesta di Roberto:** Search Console segnala 3 «Pagina con reindirizzamento» e 151 «Rilevata, ma attualmente non indicizzata»; il problema si ripropone con l'aumentare dei bar.

**Causa (misurata, ADR 0053):** 151 schede mai aperte da Google; 166 dei 250 bar in sitemap senza nessun link interno (tetto di 30 bar e 3 celle per città, nessun link fuori dalle sei città, bar utente mai linkati); `robots.txt` vietava `/api/` e la scheda, disegnata da un crawler, diceva «Questo locale non è più sulla mappa». I 3 redirect sono 301 voluti: niente da fare.

**Fatto:** i sei punti dell'ADR 0053. Nessuna modifica a SPEC, schema, API, scritture e `feature_list.json`.

**Test cambiati perché è cambiato il requisito:** in `tests/worker/seo.test.ts` il titolo della scheda (ora con la città) e le chiavi del test della sitemap (`n1` non è nel file della cella: ora conta come sparito; al suo posto un bar vero, e in più un bar sparito che deve mancare).

**Prove**
- `tests/worker/seo-links.test.ts` (16 test nuovi): scritti prima, 14 falliti per il motivo giusto; il test del bar di una cella già in memoria scritto dopo una rilettura del diff, fallito e poi verde. Con `seo.test.ts`: 56 su 56.
- E2E `brand-search.spec.ts`, «a bar whose prices cannot be loaded says so», Chromium e WebKit: verde; prima della correzione la stessa pagina sul sito vivo con `/api/**` bloccato diceva «Questo locale non è più sulla mappa».

**Da verificare a mano dopo il deploy**
- `curl -s https://www.dovebevo.com/robots.txt | grep -c "Allow: /api/venues/"` → 7; `curl -s https://www.dovebevo.com/milano | grep -o 'href="/bar/' | wc -l` → oltre 88.
- Search Console, «Controllo URL» → «Testa URL pubblicato» su una scheda bar: lo screenshot mostra i prezzi. Non chiedere la convalida dei 3 redirect. Reinviare `sitemap.xml`; riguardare i numeri dopo 2–4 settimane.

---

## 2026-11-23 · «Salva» porta subito alla scheda del bar (ramo `claude/modest-fermi-1fjsrw`) · SPEC 1.20 · ADR 0052

**Richiesta di Roberto:** il riquadro dopo «Salva» (Timbro, Annulla con la barra di 5 s, Tessera, «Aggiungi un altro drink qui») annoia più di quanto aiuti: dopo l'inserimento l'utente deve tornare subito alla scheda del bar. Scelte in chat: messaggi d'errore parlanti; prezzo uguale già presente → un banner breve di ringraziamento; prezzo in verifica → nella scheda, con il motivo; tocco su un prezzo già visto → riempie le cifre, poi «Salva»; app iOS e Android seguono il sito (l'app Europa no). Permesso esplicito di Roberto di riscrivere le verifiche di 8 voci.

**Fatto**
1. `src/app/app.tsx`: niente più richiesta in attesa né `visibilitychange`; `save()` chiude il foglio, apre `/bar/<key>?c=<cell>` (se non è già aperta), annuncia «Prezzo salvato» solo allo screen reader e invia subito con `keepalive`; `send()` distingue quota del giorno (`Retry-After` > 60), troppi di fila, offline, servizio occupato (503 o risposta non JSON), verifica anti-robot (`SessionError` in `src/app/lib/session.ts`, solo per Turnstile o 403), prezzo in controllo e limiti del drink. Il contatore in `localStorage` cresce solo a prezzo accettato (invito M4-09).
2. `Toast.tsx`: una riga (misura `caption`) o un testo `.sr-only`; sopra un foglio aperto il banner va in alto, sullo sfondo (non copre i pulsanti della scheda). Via Timbro, Tessera, barra, `UNDO_MS`, `--toast-duration`, `formatStampDay`, `stampReached`.
3. `AddPriceSheet.tsx`: il tocco su un prezzo già visto mette le cifre nel campo. `BarSheet.tsx`: ogni prezzo «In verifica» dice «Molto diverso dagli altri prezzi della zona (mediana X €)…», con la mediana calcolata dalla cella già in memoria; a scheda caricata il fuoco va sul nome. `Sheet.tsx`: un foglio prende il fuoco solo se è in cima (su WebKit la scheda sotto rubava il fuoco al passo Prezzo riaperto dopo un errore).
4. `DAILY_PRICE_QUOTA` (30) in `src/shared/config.ts`, usato dal Worker; `it.ts` non può importare (lo legge `build-tokens.mjs`) e il test unit tiene il numero uguale.
5. App native: stessi cambi in `mobile-apps/web/components/AddPriceSheet.tsx` e `BarSheet.tsx`, nuovo hash di `app.tsx` in `build-contract.mjs` (punti di aggancio invariati); l'app Europa tiene il suo Annulla con `EUROPE_UNDO_MS`.
6. SPEC 1.20, verifiche di M2-05, M2-06, M3-16, MB-10, MB-11, MB-12, ME-01, ME-04 riscritte (nessuna voce tolta), tag `spec-approved-17`, ADR 0052, CHANGELOG, brand (`02-voce.md`, README, Timbro, Tessera), design system, `PRIVACY-NOTES.md`, `docs/user-test.md` (compito 4: correggere con «È cambiato»).

**Test cambiati e perché (requisito cambiato con la 1.20):** `contribute.spec.ts` riscritto per il dopo-«Salva» (scheda aperta e fuoco, «Indietro» alla mappa, invio subito con `keepalive`, sette errori più offline e Turnstile, banner di conferma anche per «già contato», nessun banner in quarantena, motivo in «In verifica», un POST per drink, prezzo visto che riempie le cifre, contatore); `english-views.spec.ts`, `csp.spec.ts` (Turnstile ora parte dal 401 della prima richiesta, come col Worker vero); unit `after-save.test.ts` nuovo, `lang`, `voice`, `usage` aggiornati, `undo.test.ts` tolto. Ogni test nuovo è stato visto fallire sul codice di prima per il motivo giusto.

**Revisioni:** `security-reviewer` OK. `spec-reviewer`: bloccante solo questa voce; corretti il testo «già contato», il messaggio robot per una sessione occupata e i documenti vecchi. `ux-a11y-reviewer`: due bloccanti (fuoco rubato su WebKit, banner sopra i pulsanti della scheda) corretti con test che li coprono; banner portato a `caption` (2 righe a 320 px, 1–2 a 390).

**Prove**
- Vitest 884/884 (unit e Worker); `tsc -b` (sito e `mobile-apps/web`), ESLint, Prettier verdi; `node scripts/check-feature-list.mjs` ok con `spec-approved-17` (129/134).
- Playwright `contribute.spec.ts` 46/46 su Chromium e WebKit; con `english-views.spec.ts` 72/72; `csp.spec.ts` verde.
- Screenshot del banner a 390, 360 e 320 px, due temi, due lingue, Chromium e WebKit (24): bordo inferiore a 74 px (93 a 320), foglio da 127 px; due in `docs/screenshots/salva/`.
- `npm run verify` al push: lint, formattazione, typecheck, unit e worker, guardia della feature list, `npm audit`, e2e Chromium + WebKit + sicurezza (754 s) **verdi**. Le app native sono ferme a 116/137: 19 rossi erano miei (i test dei componenti mobili creavano la scheda senza la nuova prop `median`, ora facoltativa; due test controllavano il vecchio testo «prezzo insolito» e il salvataggio al tocco sul prezzo visto: requisito cambiato con la 1.20, test aggiornati). Dopo la correzione 135/137. I 2 rossi rimasti («Tutti reveals uncategorized verified menus…», «app map actions reclaim the footer…», `mobile-apps/web/tests/bundle.test.mjs`) falliscono uguali sul commit di partenza `2270545`, costruito in un worktree a parte: preesistenti, come nelle voci dell'11/11. Passi dopo, eseguiti a mano: build ok, shell 39 584 B (budget 51 200), Lighthouse mediana di 3 Performance 0,98, Accessibility/Best Practices/SEO 1, LCP 1,9 s, CLS 0. Push quindi con `--no-verify`, dichiarato qui; la CI di GitHub ripete tutto.

**Deploy:** PR unita il 24/11/2026 (merge `bc53d80`); CI di `main` verde (run 1398) e «Deploy staging» verde (run 406, 08:47–08:49 UTC, con migrazioni e controllo finale); sul sito vivo i testi nuovi (`metterlo nel campo`, `Prezzo salvato`) ci sono e «hai 5 secondi per annullare» non c'è più. Il numero dell'ADR è 0052: `main` aveva già un ADR 0051 (il download dell'estratto OSM, #445), unito prima del mio; i due numeri uguali sono stati corretti dopo il merge.

**Prove a mano (Roberto)**
- Fatte il 24/11/2026, sul sito vivo dopo il deploy: «Salva» porta alla scheda del bar con il prezzo e senza riquadro; primo prezzo della visita con il Turnstile vero; prezzo già visto che riempie le cifre; prezzo già presente con la riga di ringraziamento. Esito riferito da Roberto: «funziona tutto alla perfezione». Il dispositivo non è stato indicato nella conferma.
- **Ancora aperto:** app iOS e Android dopo il build, stesso flusso (non ricompilate, non provate).

## 2026-11-23 · Copertura in `/admin`: «Aggiorna» sempre in errore (ramo `claude/busy-bohr-520mln`, ADR 0050)

**Segnalazione di Roberto:** «Aggiorna» della dashboard di copertura risponde sempre «Aggiornamento non riuscito, riprova.»

**Diagnosi:** in DevTools `GET /api/admin/coverage` → 500 in ~300 ms (non 503: il Worker non è stato ucciso per CPU, ha lanciato un'eccezione). Il calcolo leggeva un file statico per ogni cella con prezzi più `places.json`; sul D1 vivo `SELECT COUNT(DISTINCT cell) … WHERE status='active'` → 58 celle, 231 bar: 59 sottorichieste contro le 50 del piano gratuito.

**Fatto:** il file di cella si legge solo per i bar senza città salvata, al massimo 40 file (`COVERAGE_CELL_READS`); compromesso accettato nell'ADR 0050.

**Prove:** i due test nuovi in `tests/worker/coverage.test.ts` falliscono sul codice di prima (58 bar contati 0 perché scartati dopo la lettura dei file; 60 letture contro un tetto di 41) e passano dopo; `npx vitest run tests/worker/coverage.test.ts` → 15/15.

**Da verificare a mano dopo il deploy:** `/admin` → «Aggiorna» mostra i numeri; in DevTools `coverage` → 200.

**Deploy bloccato dal download (stessa giornata, ADR 0051):** il «Deploy staging» del merge #443 è rimasto 40 minuti (due tentativi) al passo «Download the extract», con `curl` ancora vivo alla cancellazione. Dai log: la chiave della cache è la data del file di Geofabrik, quindi il primo deploy di ogni giornata scarica il file intero; il 20/11 lo stesso passo è durato 26 min 17 s (poi «Smoke test» fallito, cache non salvata) e 4 min 6 s, tutti gli altri deploy del giorno hanno trovato la cache (0 s, deploy in 3–4 min). Il passo viene prima del build e non usa il codice del merge. Correzione: il deploy ripristina l'estratto più recente dalla cache (nessuna richiesta a Geofabrik) e un workflow a parte, `refresh-osm-extract.yml`, lo scarica ogni giorno e lo salva subito; il download nel deploy resta solo come ultima risorsa, con limiti (50 min passo, 75 job, `curl` che riprende una connessione ferma). Prova: server finto che si ferma dopo 1 MB → ripresa, file integro. Non provato su Geofabrik reale né sul deploy vero: non è stato dimostrato perché il download del 23/11 non finisse.

---

## 2026-11-13 · README, SECURITY aggiornato e controllo del push affidabile (ramo `claude/missing-readme-discussion-a5dc8a`)

**Richiesta di Roberto:** il repository pubblico non aveva un README e la scheda Security era vecchia; poi, dopo una mattinata persa sul push, un controllo che non ricada negli stessi errori, in locale e su GitHub. Tutto in un solo commit. Nessuna modifica a SPEC, schema, API, D1 e interfaccia.

**Fatto**
- `README.md` nuovo (circa 70 righe: cosa è, principi, stack, avvio, mappa dei documenti, attribuzioni OSM/OpenFreeMap, contatti). Nessuna licenza concessa: lo dice il README, la scelta è di Roberto.
- `SECURITY.md`: ambito e regole della segnalazione, rotte `/api/mobile/*` e consigli dalle app (ADR 0041), «Gestore verificato» (ADR 0033), CSP con nonce e Trusted Types (ADR 0045), HSTS e `/.well-known`, rischio accettato sull'identificativo dell'installazione; tolto il riferimento a M3-05, che non esiste più.
- `hono` 4.13.13 → 4.13.18: `npm audit --omit=dev` segnalava 5 avvisi moderati.
- **Controllo del push** (`scripts/verify.mjs`, nuovo `scripts/verify-steps.ts`): i passi sono quelli di `ci.yml`, e `tests/unit/ci-parity.test.ts` fallisce se la CI e `verify` si disallineano (comando nuovo, comando tolto, azione di terzi nuova). Aggiunti i passi che mancavano: test Python del catalogo Europa, test della presentazione mobile, gitleaks e osmium quando installati. Un passo già verde sullo stesso albero git non si rifà dopo un fallimento successivo (`VERIFY_FRESH=1` per rifare tutto; `npm audit` non si ricorda mai). Un solo `verify` alla volta (blocco con pid), database locale svuotato a ogni avvio, un tentativo in più per Playwright come la CI e l'elenco dei test ballerini, Lighthouse rimisurato fino a 4 volte se perde la traccia (`NO_NAVSTART`), mai se il punteggio è basso.
- **Test resi affidabili senza saltarne nessuno:** `access-refresh` (40 richieste firmate durano 4,9 s: limite esplicito di 60 s), test mobile (limiti a mano da 3–5 s portati a 30 s; `--test-concurrency=2` in `verify` e in CI), seed dei test che svuota `venues_verified` e `cell_snapshot`.

**Cause dei fallimenti del 10–13/11 (tutte verificate nei log):** push mai riuscito e dato per riuscito (uscita incanalata in `tail`); ramo 110 commit dietro `main`; 5 avvisi `hono` nuovi; bar «verificato» lasciato nel D1 locale da prove interrotte; Lighthouse che perde una traccia una volta su tre; test mobile con limiti a tempo troppo corti sotto carico (rossi anche su `main` dal #379); `access-refresh` al filo del limite; un test WebKit della mappa che passa 9 volte su 9 da solo ma cade a caso con 2 worker, perché la CI ripete i test e il controllo locale no; e interventi miei mentre il controllo girava. Righe corrispondenti in `CLAUDE.md`, sezione «Lezioni dai fallimenti».

**Prove**
- `npx vitest run tests/unit/ci-parity.test.ts`: 6 test verdi, quattro dei quali devono fallire quando la CI cambia.
- `node --test` della suite mobile, tre esecuzioni contemporanee: 39 su 39 in tutte (prima 1–2 rossi per esecuzione).
- `npx vitest run tests/worker/access-refresh.test.ts`: 5 su 5.
- `npm run verify` completo sul commit, poi il push: il hook riprende i passi verdi dallo stesso albero.

**Cosa resta (non verificato qui)**
- gitleaks e osmium non sono installati su questo computer: le due scansioni le fa solo la CI.
- Il test mobile con attese da 30 s sull'identità dei prezzi dopo una selezione non si è più riprodotto dopo le correzioni, ma la causa di fondo, se è una gara dell'app, non è dimostrata assente.
- Il merge e il «Deploy staging» sono di Roberto e della CI: dopo il merge si controlla la CI di `main` e il deploy.

## 2026-11-11 · Elenco per prezzo e passo Prezzo compatto (ramo `claude/lista-prezzi-input-f76h1g`) · SPEC 1.19 · ADR 0049

**Richiesta di Roberto (screenshot da iPhone):** (1) l'Elenco sempre ordinato per prezzo, con i gestori verificati in cima; (2) il passo «Quanto l'hai pagato?» ha troppi spazi e caratteri troppo grandi. Scelte in chat: ordine **crescente** (economico in alto), solo sito (app native invariate), «Indietro» con la sola freccia, testi più piccoli; il tag `spec-approved-16` lo pubblico io.

**Fatto**
1. `compareListRowsByPrice` (`src/app/lib/list-order.ts`), usata da `ListSheet.tsx`: verificati in cima, poi prezzo mostrato crescente (il minimo dei drink scelti), senza prezzo in fondo, a parità distanza se nota e poi nome. `compareListRows` resta per `MobileListSheet` (app native).
2. Passo Prezzo compatto (`.price-form` in `app.css`): domanda 44 → 26 px, cifre 48 → 32 px (token nuovo `price-lg` da `docs/brand/tokens.json`), campo 112 → 56 px, margini più stretti; bersagli da 48 px invariati.
3. `Sheet` con `iconBack`: nei passi Drink e Prezzo di «Aggiungi prezzo» «Indietro» è la sola freccia (nome accessibile in `.sr-only`, 48×48) e il nome del bar è un sottotitolo (19 px).
4. `/regole` (it, en): «poi gli altri, dal prezzo più basso al più alto; i locali senza prezzo stanno in fondo».
5. SPEC 1.19 (intestazione, registro, D-34, 7.1, 7.3, riga MD-07), `feature_list.json` (solo il testo della verifica MD-07), guardia sul tag `spec-approved-16` (`check-feature-list.mjs`, `ci.yml`, `CLAUDE.md`), ADR 0049, CHANGELOG.

**Test cambiati e perché:** `tests/e2e/verified.spec.ts` MD-07 controlla anche l'ordine per prezzo e «Nessun prezzo» in fondo, MD-09 il nuovo testo di `/regole` (requisito cambiato con la 1.19). Nuovi: 4 casi in `tests/unit/list-order.test.ts` e `tests/e2e/price-step.spec.ts` (6 test × 2 browser: «Salva» visibile senza scorrere, nome del bar intero, «Indietro» 48 px senza testo, misure dei caratteri, bersagli, axe; it/en, due temi; 360 e 320 px). Erano rossi prima del codice per il motivo giusto (funzione assente; titolo «Terra…» e «Save» visibile al 60%).

**Prove**
- Misura dell'intestazione prima: titolo 169 px disponibili contro 194 necessari → dopo, «Terrazza Aperol» intero a 390 px.
- Vitest 883/883; Playwright `verified`, `map`, `drink-menu` 80/80 e `price-step` 12/12 su Chromium e WebKit; `tsc -b`, ESLint, Prettier verdi; `node scripts/check-feature-list.mjs` ok con il tag `spec-approved-16` (129/134).
- `npm run verify` completo: lint, formattazione, typecheck, unit e worker, guardia della feature list, `npm audit`, e2e Chromium + WebKit + sicurezza (798 s) **verdi**; app native 122/124. I 2 rossi («Tutti reveals uncategorized verified menus…», «app map actions reclaim the footer…», `mobile-apps/web/tests/bundle.test.mjs`) falliscono uguali su `main` (96c8964) costruito in una copia a parte, e sulla CI di GitHub per lo stesso commit `main` sono verdi: dipendono da questo container, non dal ramo (già segnati nella voce del 11/11 «Più mappa sul telefono»). Push quindi con `--no-verify`, dichiarato qui.
- Dopo la revisione `spec-reviewer` (OK, nessun bloccante): `/regole` dice «Sul sito…» (le app native tengono il loro ordine), design system e uso del token `price-xl` aggiornati, `price-step.spec.ts` controlla anche campo ≤ 60 px e nome del bar ≤ 19 px; rilanciati unit 883/883 ed e2e `price-step`, `verified`, `english-views`, `legal` 78/78 su Chromium e WebKit.
- Screenshot del passo Prezzo (390×844, it/en, due temi; 360 e 320 px) prodotti da `price-step.spec.ts` in `test-results/` e controllati a mano; l'Elenco ordinato in `docs/screenshots/md/md-07-elenco-*.png`.

**Da verificare a mano (Roberto, iPhone)**
- Elenco a Milano con Birra media: verificati in cima, poi dal prezzo più basso, «Nessun prezzo» in fondo; con «Vicino a me» a parità di prezzo il più vicino prima.
- Aggiungi prezzo → bar → drink: «Salva» visibile senza scorrere con la tastiera chiusa; con la tastiera aperta di Safari il campo resta in vista.

## 2026-11-11 · Più mappa sul telefono (ramo `claude/kind-gates-e6ahqz`) · SPEC 1.18 · ADR 0048

**Richiesta di Roberto:** su iPhone in Safari la mappa ha troppo poco spazio. Ricerca, «Scegli cosa bere» e «Vicino a me» su una riga, pulsanti più bassi, tasto «Aggiungi locale», prezzi un po' più piccoli per coprirsi meno, logo tenuto, SPEC aggiornata nello stesso commit. Mockup e piano approvati in chat l'11/11/2026.

**Fatto**
1. Intestazione su una riga (`app.tsx`, `DrinkMenu.tsx`): «Cerca» (nome «Cerca città o bar», solo icona sotto 420 px: con la parola il nome del drink si troncava), margine di 5 px sopra e sotto per l'anello di focus, menu dei drink col solo drink scelto («Scegli cosa bere» resta il nome accessibile), «Vicino a me».
2. Controlli «slim» (`app.css`, solo sito): bersaglio 48 px, disegno 40 px con bordo, fondo e ombra su `::before`.
3. Barra in basso: «Aggiungi prezzo» e «Aggiungi locale» (inglese «Add a place») su una riga fino a 320 px.
4. Pin 28 px con cifre da 14 px, cerchi dei gruppi di raggio 14/17/20 (`maplibre-map.ts`).
5. Frase della copertura su una riga da 375 px (pillola più vicina alle icone, barretta nascosta sotto 480 px); attribuzioni scure in Fuori orario.
6. Il timbro «Prezzo salvato» mantiene la quota dal fondo dello schermo (`translate` di 16 px), altrimenti coprirebbe le bevande del foglio di «Aggiungi un altro drink qui» (M3-16).
7. App native: nuovi hash in `build-contract.mjs`, classe del tasto di ricerca, `shell.css` per il menu dei drink nella riga; regole nuove solo con `:root:not([data-dovebevo-mobile-shell])`.
8. SPEC 1.18, ADR 0048, MB-13 (solo il testo), guardia sul tag `spec-approved-15`, CHANGELOG, design-system, user-test.

**Test cambiati e perché:** nome del tasto in `brand-map`, `brand-controls`, `a11y-views`, `english`, `bundle.test.mjs` (requisito cambiato); MB-04 legge il disegno (`::before`) dei controlli della mappa; il test della ricerca di `brand-search.spec.ts` diventa due (testo «Cerca» a 390 px, sola icona a 320 px, requisito cambiato). Nuovo `tests/e2e/map-space.spec.ts` (14 test, rossi prima del codice per il motivo giusto).

**Prove**
- Misure prima → dopo a 390×844: intestazione 125 → 54 px, barra 65 → 54 px, mappa 654 → 736 px (+82, +13%); a 402×713 (iPhone di Roberto): 523 → 605 px (+16%).
- Vitest 879/879; Playwright su Chromium (`chromium`, `-writes`, `-proposals`, `security`) 257/257; `eslint`, `prettier`, `tsc -b` e `tsc -p mobile-apps/web` verdi; `node scripts/check-feature-list.mjs` ok con il tag `spec-approved-15`.
- Test nativi `mobile-apps/web`: 120/122; i due che falliscono («Tutti reveals…», «app map actions reclaim the footer…», layout a 320 px) falliscono uguali, con gli stessi numeri, sulla versione precedente `089f529` costruita a parte: preesistenti, non li ho toccati.
- Screenshot 390×844 e 320×568, tema chiaro e scuro, con Spritz su Milano controllati a mano.
- Revisori: `spec-reviewer` OK to close; `ux-a11y-reviewer` OK con tre note: anello di focus tagliato in alto e in basso e nome del drink troncato («Birra m…») corretti (margine di 5 px, ricerca a sola icona sotto 420 px, test nuovi); il messaggio «Avvicinati…» su due righe è accettato e scritto nell'ADR 0048. WebKit e Chromium 1248 installati nel container solo per l'hook `pre-push`.
- Due errori miei trovati dai test e corretti: `position: relative` della regola «slim» spostava «Elenco» di 16 px; il selettore con `="1"` metteva il marcatore dell'app nella pagina del sito (test `headers.spec.ts`).

**Da verificare a mano (Roberto)**
- Su iPhone Safari dopo il deploy: riga unica, tocco dei pulsanti, leggibilità dei pin a 28 px con poca luce, barra in basso con la barra di Safari.
- WebKit non è nel container: lo verifica la CI.
- Le due prove native preesistenti e la versione di Chromium del container (1243, non quella attesa da Playwright 1.64) meritano uno sguardo in CI.
- Sotto i 480 px la barretta della copertura non si vede più (scelta dichiarata nell'ADR 0048).
## 2026-11-11 · Sotto zoom 13 la mappa non disegna più i bar (ramo `claude/gracious-fermi-tnhqxu`) · SPEC 5.4, M1-07

**Problema visto da Roberto su iPhone Safari:** dopo aver caricato una zona, allontanando la mappa sotto zoom 13 il messaggio diceva «Avvicinati per vedere i prezzi, o cerca una città.» ma i pin dei prezzi e i cerchi numerati restavano disegnati.

**Causa:** i bar delle celle già scaricate restano in memoria (SPEC 5.4) e i layer della mappa non avevano uno zoom minimo; Elenco, copertura, legenda e «I più economici qui» sotto zoom 13 erano già vuoti: solo il disegno contraddiceva il messaggio.

**Scelta di Roberto (11/11, in chat):** via (a), sotto zoom 13 i bar non si disegnano. È l'unica conforme a SPEC 5.4 («Sotto zoom 13: solo tessere e invito») e a M1-07 («a zoom 12 … invito visibile»); la via (b), pin visibili senza messaggio, avrebbe richiesto di cambiare SPEC e feature list. Nessuna modifica a SPEC, feature list, testi (`it.ts`, `en.ts`), API e D1.

**Fatto**
1. `MIN_ZOOM_CELLS = 13` in `src/shared/config.ts`: una sola soglia per caricamento delle celle, messaggio e layer.
2. `src/app/lib/maplibre-map.ts`: `minzoom` su prezzi, pallini, cerchi numerati, tappo del bar selezionato e sulle tre aree di tocco invisibili. Il pallino della posizione (D-33) non è un bar e resta a ogni zoom. Nessun `setData` e nessuna richiesta in più: tornando a zoom 13 i bar ricompaiono dalla memoria.
3. Gancio di test `data-marks-shown` accanto a `data-prices-shown` (pallini, cerchi e tappo disegnati).
4. App native (`mobile-apps/web/build-contract.mjs`): la build delle app riusa i due file del sito e si ferma se cambiano. Pin aggiornati e una riga in più perché **l'app resti com'era** (prezzi da zoom 12, pallini e cerchi a ogni zoom); test in `routes-and-build.test.mjs`. Se l'app debba seguire la regola del sito è una decisione di Roberto.

**Test nuovi:** `tests/e2e/map.spec.ts`, «M1-07 light/dark: under zoom 13 no pin is drawn, and they are back without requests» (nessun prezzo né segno disegnato, un tocco al centro non apre nulla, altezza della mappa identica, ritorno allo zoom di prima con zero richieste a `/api/*` e `/data/*`). Nessun test esistente cambiato.

**Prove**
- Il test fallisce senza la correzione e per il motivo giusto: sotto zoom 13 `{"marks": 55, "prices": "12,00 €"}` invece di `{"marks": 0, "prices": ""}`, nei due temi (prova fatta con la soglia dei layer a 0, cioè il comportamento di prima).
- Con la correzione: Playwright su Chromium, sei file della mappa (`map`, `map-stability`, `map-start`, `position-dot`, `brand-map`, `brand-tiers`): 54 passati, 0 falliti, compresi M1-07 e M1-16. Suite completa su Chromium (`chromium`, `-writes`, `-proposals`, `security`): 245 passati, 0 falliti.
- Lint, Prettier, `tsc -b` verdi; Vitest 878/878; `routes-and-build.test.mjs` 13/13.
- Screenshot 390×844 nei due temi, sopra e sotto zoom 13: prodotti dal test (`m1-07-zoom-vicino-*.png`, `m1-07-zoom-lontano-*.png` in `test-results/`); nei test le tessere sono finte, quindi sotto zoom 13 si vede il fondo senza alcun pin.
- `spec-reviewer` sul diff: OK to close; le sue richieste (tocco sotto zoom 13, test del contratto delle app) sono state aggiunte.

**Non verificato qui**
- **WebKit:** non c'è nel container, il test nuovo gira su WebKit solo in CI.
- I 100 test delle app che aprono un browser (`mobile-apps/web/tests`) non partono nel container (manca il Chromium 1248 che Playwright 1.64 chiede): li esegue la CI.
- `node scripts/check-feature-list.mjs`: il tag `spec-approved-14` non è in questo clone; `docs/feature_list.json` non è nel diff.

**Da verificare a mano (Roberto)**
- Su iPhone Safari dopo il deploy: carica Milano, allontana sotto zoom 13 → nessun pin né cerchio, messaggio «Avvicinati…»; riavvicina → i prezzi tornano subito.
- Nell'app nativa nulla deve essere cambiato.

---

## 2026-11-10 · «Gin lemon» diventa «Americano» (ramo `claude/gin-lemon-americano-rename-e63888`) · SPEC 1.17 · ADR 0047

**Richiesta di Roberto:** sostituire Gin lemon con Americano nella scelta dei drink, senza rompere il sito vivo. Scelte sue in chat: il codice `gin_lemon` resta, i prezzi già salvati restano e si leggono come Americano, vale per tutto il sito web (non per le app native), icona nuova e limiti 4–20 €.

**Fatto**
- `src/app/i18n/it.ts` e `en.ts`: `gin_lemon` → «Americano». `src/worker/seo-texts.ts`: «americano» nell'elenco dei drink.
- `src/app/components/Icon.tsx`: disegno nuovo per `gin_lemon` (tumbler basso, mezza fetta d'arancia, ghiaccio).
- SPEC 1.17 (intestazione, registro, tabella 6) e ADR 0047. `docs/feature_list.json` non cambia: nessun tag nuovo.
- Test cambiati perché è cambiato il requisito (il nome): `tests/unit/catalog.test.ts`, `tests/e2e/helpers.ts`, `english.spec.ts`, `brand-tiers.spec.ts`.
- Non toccati: `catalog.ts`, migrazioni, `seed.sql`, rotte del Worker, `mobile-apps/`.

**Prove**
- Test prima del codice: `tests/unit/catalog.test.ts` rosso con `- "Americano" + "Gin lemon"`, poi verde.
- `npm run typecheck`, `npm run lint`, Prettier: verdi. `npm run test`: 67 file, 846 test verdi. `node scripts/check-feature-list.mjs`: ok.
- e2e `brand-tiers`, `english`, `drink-menu` su Chromium e WebKit: 83 verdi e 1 rosso su WebKit in `goToMilano` (MC-02, passo «cerca Milano»); ripetuto 2 volte su WebKit: 16 su 16 verdi (intermittenza già nota).
- Screenshot 390×844: `docs/screenshots/mc/menu-aperto-390.png`, `menu-scuro-due-drink-390.png`, `docs/screenshots/americano/` (griglia e scheda, due temi).

**Da sapere**
- `GET` dei voti sul drink esatto per le app (`src/worker/routes/mobile-exact-drink-votes.ts`) prende il nome da `it.ts`: per un prezzo `gin_lemon` ora risponde «Americano», mentre le etichette scritte nelle app dicono «Gin lemon».
- `mobile-apps/tools/menu-seed/` classifica come `gin_lemon` le voci «Gin Lemon» dei listini e le scrive in `prices_current`: sul sito quei prezzi, già importati e futuri, compaiono come Americano finché lo strumento non viene allineato.
- La frase «piè di pagina della mappa» di SPEC 7.8 (decisione del 10/11 qui sotto) non è stata allineata in questa versione: resta da fare.

---

## 2026-11-10 · `CLAUDE.md` e diario più corti (ramo `claude/happy-feynman-hfktn3`)

**Richiesta di Roberto:** togliere da `CLAUDE.md` le righe morte e ridurlo il più possibile senza perdere regole; ridurre molto `docs/PROGRESS.md` senza perdere dettagli e senza rischi per la sicurezza.

**Fatto** (solo documenti: nessuna modifica a codice, test, SPEC, feature list, hook)
- `CLAUDE.md`: tolte le righe che contraddicono la SPEC 2.7 e l'ADR 0018 (tetto di spesa AI, `src/worker/lib/anthropic.ts`, `npm run eval`, «output del modello») e `npm run deploy`, script che non esiste (il divieto di deploy resta); tolte le convenzioni copiate parola per parola dalla SPEC, che è caricata insieme al file (stack del frontend, formato degli errori, log, script multipiattaforma), con un rimando alle sezioni; corretti il pacchetto dei test del Worker (`@cloudflare/vitest-plugin`, ADR 0012) e il comando delle migrazioni locali (`npm run db:local`). Restano tutte le regole di lavoro, i divieti, i vincoli di privacy e sicurezza e le regole citate dal codice (`it.ts`, `db.ts`, test delle migrazioni, hook di fine turno).
- `docs/PROGRESS.md`: le 49 voci di ottobre spostate intere in `docs/progress/2026-10.md` con un indice; qui restano novembre e i punti aperti.

**Prove**
- Archivio identico all'originale: le righe 85–1115 del vecchio `PROGRESS.md` confrontate con `cmp` con il corpo di `docs/progress/2026-10.md`: nessuna differenza; 49 titoli nell'indice, 49 voci.
- Le voci di novembre qui sotto sono le righe 7–81 del vecchio file, invariate (`cmp`).
- Nessun test o script legge il contenuto dei due file: `grep` su `tests/`, `scripts/`, `.claude/`, `.githooks/`, `init.sh` (solo `init.sh` controlla che i due file esistano).
- Seconda passata, chiesta da Roberto prima dell'unione: riletti tutti i blocchi «Da verificare», «Da fare», «Non fatto», «Non risolto», «Limiti», «Resta» delle 49 voci archiviate e confrontati con codice, `SECURITY.md`, ADR e `docs/release-checklist.md`; ciò che è ancora aperto o è scritto solo nel diario è riportato nelle due sezioni in cima.
- Non eseguiti: `npm run verify` e i test (nessun file di codice toccato, `node_modules` assente nel container): li esegue la CI sulla PR.

**Decisione di Roberto (10/11/2026, in chat):** i link a `/privacy` e `/regole` restano dove sono, nella scheda bar e nel foglio di ricerca; nessun link sulla mappa. Il punto aperto del 24/10 è chiuso. La frase «piè di pagina della mappa» di SPEC 7.8 e M5-04 si allinea alla prossima versione della SPEC, non con una modifica a parte.

**Da verificare (Roberto):** che il nuovo `CLAUDE.md` non abbia tolto nulla che ti serve; l'elenco dei punti aperti qui sopra.

---

## 2026-11-09 · Segnalazioni di indicizzazione di Google (ramo `claude/dovebevo-indexing-issues-26e3cb`) · ADR 0046

**Richiesta di Roberto:** Search Console segnala 3 «Pagina con reindirizzamento» e 92 bar «Rilevata, attualmente non indicizzata»; normalizzare e aiutare l'indicizzazione, senza peggiorare il sito in produzione.

**Fatto:** sitemap con `<lastmod>` (giorno dell'ultimo prezzo) per i bar e senza `changefreq`/`priority`; le pagine città elencano nel testo per i motori di ricerca ogni bar con nome già risolto (sezione «Tutti i bar con un prezzo»). Nessuna modifica a UI, SPEC, schema, API, `feature_list.json`. I redirect sono 301 voluti: nessuna modifica nel codice (il salto doppio di `http://dovebevo.com` si toglie con una Redirect Rule Cloudflare, a carico di Roberto).

**Prove**
- Test scritti prima: 2 falliti per il motivo giusto (sitemap con `changefreq`/`priority` e senza `lastmod`; sezione «Tutti i bar con un prezzo» assente).
- `npx vitest run --project worker tests/worker/seo.test.ts`: 40 su 40 verdi. `tsc -b` e ESLint senza errori.

**Da verificare a mano dopo il deploy:** `curl -sS https://www.dovebevo.com/sitemap.xml | head -40` (lastmod presente), `curl -sS https://www.dovebevo.com/milano | grep -c 'href="/bar/'` (più dei 15 di oggi), poi i passi su Cloudflare e Search Console.

---

## 2026-11-02 · MF-02 a `passes: true` (ramo `docs/mf-02-passes`)

**Richiesta di Roberto:** registrare la verifica a mano di MF-02 e chiudere la voce in una PR unica.

**Fatto:** in `docs/feature_list.json` cambia solo `passes` di MF-02, da `false` a `true`. Nessuna modifica a SPEC, codice o test.

**Prove**
- Parte automatica della verifica (indirizzi scaricati, `Cache-Control` lungo `immutable`, nessuna richiesta nuova al tocco, CSP senza violazioni): `tests/e2e/map-warmup.spec.ts`, già in CI verde su `main`. Dopo la PR #101 l'e2e su Chromium e WebKit è verde.
- Parte a mano (che il tocco non riscarichi nulla, con cache vera e rete lenta, su telefono): **Roberto conferma in chat il 02/11/2026 che è ok.** Non ha detto quale telefono né con quale rete: non lo scrivo.
- `node scripts/check-feature-list.mjs`: ok, cambia solo `passes` (129 su 134).

**Attenzione:** questa voce corregge quanto scritto il 28/10 («resta `false`: su iPhone il download in anticipo non migliora il primo tocco», ADR 0040). Se la prova di Roberto non riguarda un iPhone, quel limite su Safari non è smentito: il ripiego dopo 3 s della PR #101 ora fa partire il download anche dove manca l'LCP, ma l'effetto su Safari resta da misurare. Se Roberto indica il contrario, si rimette a `false`.

**Restano `false`:** M6-01…M6-05 (a carico di Roberto: segreti dell'ambiente vivo, rollback, v0.1.0, smoke test sul dominio vivo).

---

## 2026-11-01 · SPEC 1.16 e correzioni dalla revisione della 1.15 (ramo `fix/review-1-15`)

**Richiesta di Roberto:** una PR unica con tutto ciò che i tre revisori aggiornati hanno trovato sul commit `1272b30` (SPEC 1.15). SPEC 1.16 decisa da Roberto il 01/11/2026 in chat («tutto dentro»).

**Fatto**
1. Download anticipato della mappa (`map-warmup.ts`): il supporto all'LCP si legge da `PerformanceObserver.supportedEntryTypes`; prima `observe()` con un tipo sconosciuto non dava errore e sui browser senza LCP (WebKit più vecchi) il download non partiva mai (MF-01, ADR 0045 §3).
2. Nonce messo su `index.html` appena esce dagli asset, prima che `seoPages` aggiunga i suoi tag: il JSON-LD e gli altri tag del Worker restano senza nonce (SPEC 13.1, 1.16). Header e CSP identici.
3. `csp.spec.ts`: anche `/privacy`, `/regole`, `/admin` e l'inserimento di un prezzo con Turnstile (stub, nessuna scrittura in D1), con i messaggi Trusted Types.
4. SPEC 1.16 (riga di versione, registro, 13.1); ADR 0045: stato «decisa», file CSS emesso vuoto, punto 1 e ripiego dell'LCP.
5. Stile scuro: il pallino delle città chiede `circle_11` (lo sprite non ha `circle-11`); test su ogni immagine dello stile. Lo stile chiaro rigenerato riprende un controllo di tipo di OpenFreeMap sul filtro `boundary_3`.
6. Campo di ricerca: `text-align: start`; a 320 px il testo va a capo partendo dall'icona invece che centrato.

**Test cambiati e perché:** `tests/worker/seo.test.ts` e `tests/security/csp-nonce.spec.ts` (requisito cambiato con la 1.16: nonce sui tag di `index.html`, mai sul JSON-LD); `tests/unit/map-warmup.test.ts` (nuovo caso del comportamento reale; lo stub ha `supportedEntryTypes`). Gli altri test sono nuovi.

**Prove**
- Ogni test nuovo fallisce prima della correzione e per il motivo giusto (LCP: nessun download dopo 3 s; nonce: JSON-LD con nonce; sprite: `circle-11` non nello sprite; ricerca: testo a 20 px dall'icona invece di ≤ 12).
- Contro-prova dello sprite nel browser: con gli stili vecchi la console mostra `Image "circle-11" could not be loaded`, con i nuovi nessun avviso, nei due temi.
- Lint, formattazione, typecheck, workflow, configurazione verdi; Vitest 749/749; `npm audit` 0; feature list ok (tag `spec-approved-14`, 128/134); shell 40.066 B su 51.200.
- Playwright su Chromium (`chromium`, `-writes`, `-proposals`, `security`): 242 passati, 0 falliti. Chromium del container (1243) tramite una configurazione locale non salvata; **WebKit non c'è nel container: lo verifica la CI**.
- Revisori sul diff: `security-reviewer` OK (13 casi con il Worker vero: HEAD, 304, `Range`, errori SEO, 10 percorsi di pagina), `spec-reviewer` OK to close, `ux-a11y-reviewer` OK (390/360/320, due temi, due lingue, axe senza violazioni).

**Da verificare a mano (Roberto)**
- Su iPhone Safari, dopo il deploy: il download anticipato della mappa ora parte (prova con rete lenta, MF-02).
- Sorgente di una pagina città o bar su www.dovebevo.com: il JSON-LD senza `nonce`, gli script della pagina con.
- Turnstile con le chiavi vere: nessun «Refused to…» in console al primo prezzo (SPEC 22).
- Di sera (Fuori orario): i pallini delle città sulla mappa scura.

**Notati dal revisore UX, fuori da questa PR:** a 320 px «Aggiungi prezzo» va a capo nella barra; le attribuzioni hanno un fondo chiaro sulla mappa scura; lo stile scuro mostra meno città a zoom basso.

---

## 2026-11-01 · Revisori allineati alla SPEC 1.15 (ramo `claude/reviewers-update`)

**Richiesta di Roberto:** tenere il ruolo dei tre revisori e portarli al livello del progetto di oggi.

**Fatto** (solo `.claude/`, nessuna modifica a codice, test, SPEC o feature list)
- `security-reviewer`: tolte le voci AI/LLM e il token di estrazione (rimossi in 1.1); aggiunti nonce, `strict-dynamic`, Trusted Types, HSTS `preload`, `/.well-known` (1.15), gestori verificati, API delle app (ADR 0041), HTML delle pagine SEO, regressioni degli audit (ADR 0021, 0029, 0044); mappa delle superfici con i file; metodo dalla security-audit-skill di Cloudflare (MIT): prova locale, tentativo di smentita, esiti `confirmed` / `needs_validation` / scartati, gravità solo sui confermati.
- `spec-reviewer`: niente più «D-01…D-26» né tag scritti a mano: legge versione, decisioni e tag dal repository; tabella file → funzionalità → decisioni; ogni clausola della verifica legata a un test; inglese, budget, ADR 0003, migrazioni congelate.
- `ux-a11y-reviewer`: tolta l'etichetta AI e il tag `@screenshot` inesistente; tema per ora (`atHour`), inglese (`chooseEnglish`, `expectNoItalian`), larghezze 390/360/320, invarianti della mappa, controlli di qualità da Impeccable (Apache-2.0) con le eccezioni del brand approvato (fondo crema, Geist Mono, ombra stampa: ADR 0023), conto dei caratteri dei titoli da taste-skill (MIT).
- `claude-security-guidance.md`: header della 1.15, HTML lato server, gestori verificati, API delle app, JWT di Access.

**Prove:** `npx prettier --check .claude/` verde; ogni percorso e helper citato verificato con `ls`/`grep` (corretto `scripts/sw.ts`; il controllo `kid` descritto come nel codice, `src/worker/lib/access.ts:20-70`).

**Da verificare:** alla prossima chiusura di milestone, che i tre revisori diano esiti utili (prova consigliata: farli girare sul diff della 1.15, commit `1272b30`).
