# 0057 · Le pagine città sono pagine vere e ogni bar sta sotto la sua città

- **Stato:** proposta, da confermare da Roberto con la PR · **Data:** 2026-12-22 · completa gli ADR 0025, 0046 e 0053. Non cambia SPEC, schema, API, scritture e `docs/feature_list.json`.

## Contesto
Search Console (22/12/2026): 33 schede bar con una data di «Ultima scansione» e non indicizzate. A novembre (ADR 0053) il caso era diverso: schede mai aperte. Ora Google le apre e le scarta. Misure sul sito vivo:
- Le 33 rispondono 200, con canonical giusto, senza `noindex`, tutte in sitemap: nessun blocco tecnico.
- Il testo e i link degli ADR 0025, 0046 e 0053 stavano in `<noscript>`. Chi esegue JavaScript, come Google, non li ha nella pagina: disegnate con Chromium, `/torino` e `/copertura` erano la mappa ferma dell'Italia, con **zero bar e zero link interni**, e una scheda non linkava nessun'altra scheda. I link di novembre c'erano nell'HTML, non nella pagina. Anche una persona arrivata da Google su `/torino` vedeva l'Italia.
- Su 586 bar in sitemap, 39 stavano in «Altre zone» senza città (36 proposti dagli utenti, salvati senza città) e 24 in `/copertura` avevano il testo generico «Prezzi di un bar» (54 celle da aprire, tetto 30).

## Decisione
1. **Pagine città e `/copertura`:** il Worker scrive nel `<body>` un `<main id="hub">` visibile (logo, «Apri la mappa», testo e link di prima, Privacy e Regole) e l'app lì non parte (`main.tsx`). «Apri la mappa» apre la mappa sulla città (`/?at=`, già esistente). Niente testo nascosto: persone e motori leggono la stessa pagina. `app_open` si conta come prima.
2. **Scheda bar:** in fondo «Altri bar con un prezzo in zona», i 5 più vicini per distanza (nessuna precedenza ai gestori verificati), e i link alla città e a `/copertura`. Scegliendone uno la visita continua (lingua e drink restano) e «Chiudi» porta sempre alla mappa. Nessuna richiesta in più: sono i dati della cella già letti.
3. **Ogni bar sotto la sua città:** chi non ha città in D1 prende il luogo più vicino, la stessa regola della copertura in `/admin` (ADR 0022). «Altre zone» resta solo per un bar di cui non si trova la posizione. Il numero di bar in testa alla pagina città è quello dell'elenco, bar degli utenti compresi (prima esclusi). La scheda di un bar proposto dice la città nel titolo.
4. **Nomi:** il tetto di 30 file vale per quelli non ancora in memoria (fino a 200 celle); una pagina con nomi mancanti non si mette in cache, così la visita dopo la completa.

La home e le schede tengono il blocco `<noscript>` per chi non esegue JavaScript.

## Conseguenze
- File aperti per richiesta ≤ 35 come prima (test); in D1 una `LEFT JOIN` per chiave primaria sui soli bar degli utenti.
- L'app iOS e Android non cambia (scheda propria); cambia l'hash di `app.tsx` nel contratto di build.
- Le pagine città sono solo in italiano, come le altre pagine per i motori di ricerca (SPEC 7.11).
- **Nessuna garanzia:** l'indicizzazione la decide Google. Una scheda con un solo prezzo resta contenuto sottile e può restare fuori; più prezzi per bar aiutano più di qualunque tag.
- Rollback con `git revert`: nessun dato toccato.
