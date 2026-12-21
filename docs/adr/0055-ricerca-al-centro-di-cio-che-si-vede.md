# 0055 · Ciò che si cerca finisce al centro di ciò che si vede

- **Stato:** decisa da Roberto il 21/12/2026 in chat («Pacchetto A», poi «procedi») · **Data:** 2026-12-21 · SPEC 1.22: la scelta di un risultato fa ancora ciò che dice 7.6 (città a zoom 14, bar a zoom 17 con la scheda aperta) e la verifica di M4-14 resta vera. Non cambia schema, API, D1, scritture, `docs/feature_list.json`.

## Contesto
Un amico di Roberto ha trovato la ricerca «non fluida» (foto del 21/12): ha scelto un locale per nome, l'admin l'aveva tolto dalla mappa, e si è trovato su una mappa vuota con un titolo troncato («Questo locale non…») e nessun modo di tornare indietro. Roberto aggiunge che, cercando Milano, la città non sembra al centro: vuole che la parola cercata, città o bar, sia sempre al centro della pagina.

Misure a 390×844: la mappa va da 54 a 790 px, il suo centro è a 422 px. La scheda del bar parte da circa 128 px (con prezzi) o 365 px (senza): il bar cercato finiva sotto la scheda (test `search-centre.spec.ts` sul codice di prima: y = 422 contro un bordo della scheda a 117). Per una città il punto era già al centro (entro 30 px), ma a zoom 14 nessuna scritta dice dove si è: l'etichetta «Milano» della mappa di base sparisce a quello zoom.

## Decisione
1. **Bar scelto dalla ricerca:** la mappa vola subito verso il bar (come prima) e, quando la scheda sa che il bar c'è, lo rimira mettendolo al centro della striscia di mappa libera tra i controlli in alto e la scheda (`flyTo` con `offset`, `src/app/lib/free-area.ts`). La scheda cresce quando arrivano i prezzi: per 3 s ogni nuova altezza rimira. Se la striscia è più bassa di 48 px il bar sta subito sopra la scheda. Anche da un link (mappa ancora lontana) il bar va sopra la scheda.
2. **Città scelta:** resta al centro della mappa, come prima (lì «Aggiungi prezzo» cerca i bar più vicini, M2-07; la parte libera sotto i controlli sposterebbe il centro di circa 15 px e cambierebbe i bar proposti), e il suo nome è scritto lì, in una pillola come le altre della mappa (`Marker` di MapLibre, solo testo, non focalizzabile, `pointer-events: none`). Sparisce al primo gesto sulla mappa o al movimento successivo.
3. **Locale tolto:** titolo corto «Non c'è più» (si legge intero a 390 px), sotto la frase di sempre e il pulsante «Cerca un altro locale», che riapre la ricerca con il testo già scritto se si veniva da lì. Per il resto della visita quel locale non compare più tra i risultati (in memoria, nessun dato salvato).
4. **Distanza nei risultati dei bar**, solo se la posizione è già concessa: calcolata sul dispositivo, nessuna richiesta in più (14).
5. Gli altri spostamenti (Vicino a me, Vista iniziale delle app, `?at=`) non cambiano: l'offset vale solo per il bar sopra la sua scheda.

## Alternative scartate
- **`padding` della camera di MapLibre:** resta sulla mappa dopo il volo e sposta ogni movimento successivo; `offset` vale per un volo solo.
- **Nascondere l'invito all'installazione quando una scheda è aperta:** romperebbe M4-09, che lo vuole visibile sopra la scheda aperta dopo il secondo prezzo; sta già sotto lo sfondo scuro del foglio.
- **Togliere i locali nascosti dai risultati prima del tocco, tollerare gli errori di battitura:** cambiano D-32 e la regola del prefisso di 7.6; vanno nella SPEC 1.22 (pacchetto B), da approvare.

## Conseguenze
- La pillola con il nome copre per un momento i prezzi sotto di lei; il primo gesto la toglie.
- `app.tsx` e `maplibre-map.ts` cambiano: nuovi hash in `mobile-apps/web/build-contract.mjs`. Le app native ricevono città e bar centrati e la pillola; la loro scheda del bar è propria e non ha «Cerca un altro locale».

## Aggiunta 1.23 (21/12/2026): la ricerca si apre dall'alto

Problema visto da Roberto su iPhone con Safari: digitando «mil» la lista partiva da «Città · 30 bar» e Milano, il primo risultato, era sopra lo schermo insieme alla casella. Causa: ogni foglio è un `<dialog>` ancorato in basso (`margin: auto auto 0`) e alto quanto il suo contenuto; con i risultati il foglio cresce verso l'alto. Su Safari la tastiera copre la metà bassa senza accorciare la pagina, quindi la parte che cresce verso l'alto esce dallo schermo.

Decisione: solo il foglio della ricerca è ancorato in alto (`.sheet--top`), con la casella in cima e i risultati che crescono verso il basso; a ogni nuovo testo il foglio torna in cima (primo risultato visibile). Gli altri fogli restano in basso, dove arriva il pollice.

Alternative scartate: leggere `visualViewport` e ridimensionare il foglio sull'area sopra la tastiera (più codice, dipende da eventi che Safari manda in ritardo); tenere la casella fissa e far scorrere solo la lista dentro un riquadro interno (più CSS, e il foglio in basso continuerebbe a crescere verso l'alto).
