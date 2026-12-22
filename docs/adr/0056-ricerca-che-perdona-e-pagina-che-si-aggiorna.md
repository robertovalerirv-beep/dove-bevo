# 0056 · La ricerca perdona una lettera, non mostra i bar nascosti, e una pagina vecchia si ricarica

- **Stato:** decisa da Roberto il 21/12/2026 in chat (card «Approvo B1 e B2»; il punto 3 è la correzione del guasto visto lo stesso giorno su Edge) · **Data:** 2026-12-21 · SPEC 1.24, tag `spec-approved-19`: cambiano le verifiche M4-07, M4-12 e M4-14. Non cambia schema, D1, scritture.

## Contesto
Dopo la 1.22 e la 1.23 restavano due limiti della ricerca, già scartati nell'ADR 0055 perché cambiavano la SPEC:
- una lettera sbagliata («campatino», «miano») non trovava niente: la regola era il prefisso esatto (7.6);
- un bar nascosto dall'admin compariva tra i risultati e solo dopo la scelta la scheda diceva «Non c'è più» (D-32): la ricerca non sapeva quali bar erano nascosti, perché i frammenti sono statici e la cella si legge solo dopo la scelta.

Lo stesso giorno, dopo il deploy delle 16:43, Roberto su Edge non riusciva più ad aprire le pagine finché non ha premuto Ctrl+Maiusc+R. Causa: ricerca, mappa vera, inglese, privacy e regole sono file caricati a richiesta, con l'hash nel nome; il deploy li sostituisce e i vecchi spariscono. Una pagina aperta prima del deploy (una scheda lasciata aperta, l'app ripresa dallo sfondo) chiede il file vecchio, riceve la pagina dell'app al posto del JavaScript e il caricamento fallisce: ricerca e mappa non si aprono. Il service worker non c'entra: la pagina passa sempre dalla rete (7.7).

## Decisione
1. **Una lettera di tolleranza** (`src/app/lib/search-match.ts`): una parola digitata di almeno 4 lettere vale anche se una sua lettera è sbagliata, manca o è in più rispetto all'inizio di una parola del nome, purché le prime due lettere siano giuste. Vale per i bar e per le città. I risultati per approssimazione vengono dopo quelli esatti, con lo stesso ordine interno. Si cerca nello stesso frammento già scaricato: nessuna richiesta in più; per i prefissi divisi a 3 lettere (5.1) l'errore conta quindi dalla quarta.
2. **Bar nascosti fuori dai risultati:** `GET /api/venues/approved` porta anche `h`, le chiavi dei bar OSM nascosti (al massimo 5.000), lette nella stessa `batch` della lista dei bar approvati: una lettura D1 in più per visita, nessun dato nuovo (le stesse chiavi escono già dalle celle). La ricerca li scarta prima di tagliare a 8 risultati. Una risposta senza `h` (versione vecchia, app) vale come lista vuota. La scheda «Non c'è più» resta per chi arriva da un link o per un bar nascosto dopo che la lista è arrivata.
3. **Pagina vecchia dopo un deploy** (`src/app/lib/stale-build.ts`): all'evento `vite:preloadError` (un file caricato a richiesta non arriva) la pagina richiede `/` e confronta il suo file principale con quello in uso. Se è cambiato, c'è stato un deploy: la pagina si ricarica, una volta. Se è lo stesso (offline, file davvero rotto) non si ricarica, così non può girare a vuoto; niente viene salvato sul dispositivo.

## Alternative scartate
- **Distanza di modifica su tutta la parola o dalla prima lettera:** con 3 lettere un errore lascia 2 lettere giuste e trova quasi tutto; un errore nelle prime due cambia il frammento e chiederebbe altri file.
- **Scaricare i frammenti vicini per gli errori nelle prime lettere:** più richieste per ogni ricerca (D-30 vuole zero richieste in più).
- **Togliere i bar nascosti dai frammenti all'import:** l'import non legge D1 e i frammenti si rigenerano solo al deploy; un bar nascosto oggi resterebbe visibile fino al deploy successivo.
- **Tenere i file vecchi dopo il deploy:** gli asset statici di Workers servono solo la versione corrente.
- **Ricaricare sempre alla prima `vite:preloadError`, con un segno in `sessionStorage` contro i giri a vuoto:** scrive sul dispositivo (ME-03 vuole le chiavi di oggi e basta) e ricaricherebbe anche offline.
