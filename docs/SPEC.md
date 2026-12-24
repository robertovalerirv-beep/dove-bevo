# Dove bevo — Specifica della Fase 0

> **Versione 1.26 · 24/12/2026 · la 1.26 scrive che i café di OpenStreetMap restano fuori dall'import, tranne quelli confermati da Roberto, e toglie dalla sitemap ogni bar sparito da OpenStreetMap (5.1, ADR 0059); nessuna modifica a schema, API, D1, scritture e interfaccia; decisa da Roberto il 24/12/2026 in chat e, non cambiando `docs/feature_list.json`, non richiede un nuovo tag: la guardia resta sul tag `spec-approved-20`. Storico: versione 1.25 · 23/12/2026 · la 1.25 porta la mappa a tutto schermo: ricerca, drink, «Vicino a me», lingua, Elenco e i due tasti galleggiano sopra la mappa e i bar con un prezzo si scorrono in basso come schede, dal più economico; scheda e segnaposto sono legati (scorri e la mappa va su quel bar, tocchi un prezzo e arriva la sua scheda) e un tocco sulla scheda apre lo scontrino, che sale dal basso e si chiude trascinandolo; via l'anello blu dal nome del bar, ombra dura solo sul tasto principale e sui prezzi «Affare», «Confermo» in un tocco sulla riga (7.1, 7.2, 7.3, 15, D-28, D-39, ADR 0058); le app iOS, Android e Windows non cambiano aspetto; nessuna modifica a schema, API, D1, scritture e dati raccolti; decisa da Roberto il 23/12/2026 in chat e, cambiando i testi delle verifiche M1-16, MB-04, MB-07, MB-09, MB-13, MB-16 e ME-02 e aggiungendo MP-01…MP-05 in `docs/feature_list.json`, vale con il tag `spec-approved-20`. Storico: versione 1.24 · 21/12/2026 · la 1.24 perdona gli errori di battitura e toglie i vicoli ciechi rimasti nella ricerca: una parola di almeno 4 lettere trova lo stesso un bar o una città se ha una lettera sbagliata, mancante o in più dalla terza lettera in poi, e questi risultati vengono dopo quelli esatti; i bar nascosti dall'admin non compaiono più tra i risultati (prima comparivano e, scelti, dicevano «Non c'è più»); una pagina aperta prima di un aggiornamento del sito che non trova più un suo file si ricarica da sola una volta, invece di lasciare ricerca, mappa o inglese senza risposta (7.6, 7.7, D-32, ADR 0056); `GET /api/venues/approved` porta anche le chiavi dei bar nascosti (una lettura D1 in più per visita, nella stessa richiesta); nessuna modifica a schema, D1 e scritture; decisa da Roberto il 21/12/2026 in chat e, cambiando i testi delle verifiche M4-07, M4-12 e M4-14 in `docs/feature_list.json`, vale con il tag `spec-approved-19`. Storico: versione 1.23 · 21/12/2026 · la 1.23 tiene visibile ciò che si cerca anche con la tastiera aperta: il foglio della ricerca si apre dall'alto, con la casella in cima e i risultati sotto, dal primo; mentre si scrive la casella non si sposta e il primo risultato resta subito sotto, e per vedere gli altri si scorre verso il basso (prima il foglio era ancorato in basso e cresceva verso l'alto: su iPhone, con la tastiera di Safari, casella e primi risultati finivano sopra lo schermo) (7.6, ADR 0055); nessuna modifica a schema, API, D1, scritture e app native; decisa da Roberto il 21/12/2026 in chat e, non cambiando `docs/feature_list.json`, non richiede un nuovo tag: la guardia resta sul tag `spec-approved-18`. Storico: versione 1.22 · 21/12/2026 · la 1.22 fa vedere ciò che si cerca: un bar scelto dalla ricerca finisce sopra la sua scheda (prima finiva sotto), una città resta al centro della mappa con il suo nome scritto lì fino al primo gesto, un locale tolto dall'admin non è più un vicolo cieco («Non c'è più» e «Cerca un altro locale», e per il resto della visita non torna tra i risultati), e i risultati dei bar dicono la distanza se la posizione è già concessa (7.2, 7.6, ADR 0055); nessuna modifica a schema, API, D1 e scritture; decisa da Roberto il 21/12/2026 in chat e, non cambiando `docs/feature_list.json`, non richiede un nuovo tag: la guardia resta sul tag `spec-approved-18`. Storico: versione 1.21 · 10/12/2026 · la 1.21 dà all'admin le leve per parlare con i gestori: per ogni bar pubblico conta in forma anonima, per giorno, le aperture della scheda (di cui dalla ricerca per nome e da un link) e i tocchi su «Indicazioni» (tabella `venue_daily`, migrazione `0019`), e in `/admin` aggiunge «Locali da agganciare» e il report del singolo locale da stampare, con i prezzi rispetto alla zona e il posto nell'Elenco (D-38, 7.9, 8, 12, 14, ADR 0054); il sito pubblico non cambia (Elenco, gestori verificati in cima, pin, ricerca, scheda); decisa da Roberto il 10/12/2026 in chat; cambiando il testo della verifica MD-11 e aggiungendo MI-01…MI-04 in `docs/feature_list.json`, vale con il tag `spec-approved-18`. Storico: versione 1.20 · 23/11/2026 · la 1.20 toglie il riquadro che compariva per 5 secondi dopo «Salva» (Timbro, Annulla con la barra, Tessera, «Aggiungi un altro drink qui»): il prezzo parte subito e si apre la scheda del bar con il prezzo appena inserito; un tocco su un prezzo già visto in zona mette le cifre nel campo e poi serve «Salva»; gli errori dicono il motivo preciso; un prezzo in verifica dice perché non è in elenco (D-10, D-15, D-29, 7.3, ADR 0052); vale anche per le app iOS e Android, che seguono il sito; nessuna modifica a schema, API, D1 e scritture; è decisa da Roberto il 23/11/2026 in chat e, cambiando i testi delle verifiche M2-05, M2-06, M3-16, MB-10, MB-11, MB-12, ME-01 e ME-04 in `docs/feature_list.json`, vale con il tag `spec-approved-17`. Storico: versione 1.19 · 11/11/2026 · la 1.19 ordina l'Elenco della mappa per prezzo, dal più basso, con i bar con «Gestore verificato» sempre in cima e quelli senza prezzo in fondo, e rende più compatto il passo Prezzo di «Aggiungi prezzo» (domanda e cifre più piccole, meno spazi, «Indietro» con la sola freccia, nome del bar leggibile), così «Salva» si vede senza scorrere (7.1, 7.3, D-34, MD-07, ADR 0049); le app native non cambiano; nessuna modifica a schema, API, D1 e scritture; è decisa da Roberto l'11/11/2026 in chat e, cambiando il testo della verifica MD-07 in `docs/feature_list.json`, vale con il tag `spec-approved-16`. Storico: versione 1.18 · 11/11/2026 · la 1.18 dà più spazio alla mappa sul telefono: ricerca, «Scegli cosa bere» e «Vicino a me» stanno su una riga sola in alto, i controlli della mappa sono disegnati bassi (40 px) su un bersaglio di 48 px, il secondo tasto della barra in basso si chiama «Aggiungi locale» (in inglese «Add a place»), i segnaposto dei prezzi e i cerchi dei gruppi sono un po' più piccoli, le attribuzioni in Fuori orario hanno il fondo scuro e la frase della copertura sta su una riga (7.1, D-28, 15, MB-13, ADR 0048); nessuna modifica a schema, API, D1 e scritture; è decisa da Roberto l'11/11/2026 in chat e, cambiando il testo della verifica MB-13 in `docs/feature_list.json`, vale con il tag `spec-approved-15`. Storico: versione 1.17 · 10/11/2026 · la 1.17 cambia il nome mostrato del sesto drink del catalogo da «Gin lemon» ad «Americano», con un'icona nuova; il codice `gin_lemon` resta in catalogo, D1, API e app native, i limiti restano 4–20 € e i prezzi già salvati con quel codice si leggono come prezzi dell'Americano (6, ADR 0047); nessuna modifica a schema, API, D1 e scritture; è decisa da Roberto il 10/11/2026 in chat e, non cambiando `docs/feature_list.json`, non richiede un nuovo tag: la guardia resta sul tag `spec-approved-14`. Storico: versione 1.16 · 01/11/2026 · la 1.16 restringe il nonce delle pagine ai soli tag di `index.html`: i tag che il Worker aggiunge per i motori di ricerca (JSON-LD e gli altri) restano senza nonce, così un errore futuro nei loro modelli resta bloccato dalla CSP (13.1, ADR 0045); nessuna modifica a schema, API, D1, scritture e interfaccia; è decisa da Roberto il 01/11/2026 in chat e, non cambiando `docs/feature_list.json`, non richiede un nuovo tag: la guardia resta sul tag `spec-approved-14`. Storico: versione 1.15 · 29/10/2026 · la 1.15 chiude le segnalazioni di Google Search Console senza peggiorare l'interfaccia: pagine servite dal Worker con un nonce per richiesta, tema e CSS dentro la pagina, CSP con `strict-dynamic`, Trusted Types, HSTS `preload`, 404 su `/.well-known/*`, download della mappa dopo l'LCP, immagini in WebP (ADR 0045); nessuna modifica a schema, API, D1 e scritture; è decisa da Roberto il 29/10/2026 in chat, e, non cambiando `docs/feature_list.json`, non richiede un nuovo tag: la guardia resta sul tag `spec-approved-14`. Storico: versione 1.14 · 29/10/2026 · la 1.14 rende tollerante l'import dei bar da OpenStreetMap: una voce che non valida (nome oltre 120 caratteri, coordinate fuori dal riquadro Italia) viene saltata e scritta nel log, e l'import fallisce solo oltre 25 voci saltate (5.1, ADR 0043); nessuna modifica a schema, API, interfaccia, scritture e feature list; è decisa da Roberto il 29/10/2026 in chat e, non cambiando `docs/feature_list.json`, non richiede un nuovo tag: la guardia resta sul tag `spec-approved-14`. Storico: versione 1.13 · 28/10/2026 · la 1.13 chiude l'inglese e la mappa: il titolo della pagina sulla mappa resta «Dove bevo» in entrambe le lingue (ME-03); i link delle attribuzioni della mappa diventano alti almeno 24 px (WCAG 2.5.8, MG-01); all'apertura compare al centro della mappa il pulsante «Clicca sulla mappa o cerca una città» e il messaggio «Avvicinati…» in alto compare solo dopo il primo tocco (D-37, MH-01, MH-02); il download in anticipo resta, ma su Safari/iPhone non migliora il primo tocco (ADR 0040); nessuna modifica a schema, API, D1 e scritture; è decisa da Roberto il 28/10/2026 in chat, e vale con il tag `spec-approved-14`. Storico: versione 1.12 · 28/10/2026 · la 1.12 corregge il modo in cui si scarica in anticipo il file della mappa: non più `<link rel="prefetch">`, che Safari e iPhone non eseguono (misurato con WebKit), ma `fetch` a bassa priorità degli stessi tre file (D-35, MF-01, MF-02, ADR 0039); nessuna modifica a schema, API, D1 e scritture; è decisa da Roberto il 28/10/2026 in chat, e valeva con il tag `spec-approved-13`. Storico: versione 1.11 · 28/10/2026 · la 1.11 porta la mappa pronta al primo tocco (il file della mappa si scarica in anticipo, senza eseguirlo; D-35, ADR 0037) e l'interfaccia pubblica in inglese, scelta da un menu in alto a sinistra e mai salvata (D-36, ADR 0038); nessuna modifica a schema, API, D1 e scritture; è decisa da Roberto il 28/10/2026 in chat, e valeva con il tag `spec-approved-12`. Storico: versione 1.10 · 27/10/2026 · la 1.10 sceglie un solo ambiente vivo: l'ambiente `staging` (Worker `dovebevo-staging`, il suo D1, i suoi segreti, il dominio `www.dovebevo.com`) è il sito in produzione; il secondo ambiente `production` non esiste e si crea più avanti, solo se Roberto lo decide (ADR 0036, che completa l'ADR 0035); cambiano le righe M6-02, M6-04 e M6-05 e i testi di ambienti, CI/CD, prerequisiti e milestone M6; nessuna modifica a schema, API, interfaccia e scritture; è decisa da Roberto il 27/10/2026 in chat, e valeva con il tag `spec-approved-11`. Storico: versione 1.9 · 25/10/2026 · la 1.9 aggiunge l'offerta «Gestore verificato» per i gestori dei locali: spunta blu con «Gestore verificato» e «Sponsorizzato» accanto al nome, posto in cima all'Elenco e orari di apertura scritti nella scheda prima dello scontrino, attivati e scritti solo dall'admin; l'utente continua a non pagare e a non registrarsi (D-34, 7.10, MD-01…MD-11, ADR 0033); è decisa da Roberto il 25/10/2026 in chat, e valeva con il tag `spec-approved-10`. Storico: versione 1.8 · 24/10/2026 · la 1.8 aggiunge sulla mappa un pallino piccolo della posizione, che compare solo dopo «Vicino a me» e resta fermo finché non lo si ritocca, e riduce le attribuzioni a una sola riga piccola nell'angolo, sempre visibili (7.1, D-33, MC-05, ADR 0031); è decisa da Roberto il 24/10/2026 in chat, e valeva con il tag `spec-approved-9`. Storico: versione 1.7 · 21/10/2026 · la 1.7 toglie dalla mappa la frase della zona senza prezzi («Qui nessuno ha ancora segnato un prezzo…»): appesantisce la schermata e non dà valore (7.1, D-28, MB-13); è decisa da Roberto il 21/10/2026 in chat, e valeva con il tag `spec-approved-8`. Storico: versione 1.6 · 21/10/2026 · la 1.6 sostituisce la lista dei drink con i nove voluti da Roberto, senza formati né millilitri in nessun punto (ADR 0028), e al posto della riga di chip mette un solo menu «Scegli cosa bere» a caselle multiple, con il prezzo più basso tra i drink scelti sul segnaposto (7.1, 6, D-04, M1-09, MC-01…MC-04); è decisa da Roberto il 21/10/2026 in chat, e valeva con il tag `spec-approved-7`. Storico: versione 1.5 · 21/10/2026 · la 1.5 porta l'Annulla da 10 a 5 secondi, riduce la barra della mappa ai soli due tasti "Aggiungi prezzo" e "Aggiungi locale mancante" ("Elenco" diventa un'icona sulla mappa, "Manda la mappa a un amico" sparisce) e fissa che la mappa non cambia mai altezza (ADR 0027, D-15, D-28, M1-16); è decisa da Roberto il 21/10/2026 in chat, e vale con il tag `spec-approved-6` (la 1.4 e il tag `spec-approved-5` stanno sul ramo `brand-v2-map`, non unito a `main`). Storico: versione 1.3 · 16/10/2026 · la 1.3 aggiunge la brand identity v1 (ADR 0023) e la ricerca dei bar per nome in tutta Italia (ADR 0024); è approvata da Roberto il 16/10/2026 in chat, e vale con il tag `spec-approved-4`. Storico: versione 1.2 · 15/10/2026 · la 1.2 aggiunge la dashboard di copertura in `/admin` (ADR 0022, M5-11…M5-16) ed è autorizzata da Roberto il 15/10/2026 in chat, e valeva con il tag `spec-approved-3`; versione 1.1 · 14/10/2026 · la 1.0 è approvata da Roberto l'11/10/2026 (tag `spec-approved`); la 1.1 è autorizzata da Roberto il 13/10/2026 (prompt v3.2) e il 14/10/2026 in chat, e valeva con il tag `spec-approved-2`.**
>
> **Registro delle modifiche 1.26:** (1) i bar con `amenity=cafe` non si importano (il codice lo faceva già, la 5.1 diceva il contrario); fanno eccezione quelli confermati da Roberto, elencati per chiave in `scripts/osm-import/osm.ts`: oggi My Home Café e Lucky bar a Milano e Special Coffee a Roma, che tornano sulla mappa con i prezzi già inseriti; (2) l'import scrive anche `bars.json`, le chiavi dei bar di ogni cella: sitemap, pagine città e `/copertura` riconoscono con una sola lettura ogni bar sparito da OSM (prima solo nelle 30 celle aperte per pagina). Nessuna modifica a schema, API, D1, scritture, interfaccia e feature list.
>
> **Registro delle modifiche 1.25:** (1) la mappa del sito occupa tutto lo schermo (7.1): intestazione e barra in basso non hanno più una fascia propria, i loro controlli stanno sopra la mappa, che non si ridimensiona mai (M1-16); il simbolo esce dalla mappa e resta in `/privacy` e `/regole`; la foto d'apertura ha la larghezza dello schermo e sfuma in alto e in basso, così coincide con la mappa vera; (2) schede (D-39): da zoom 13 i bar visibili con un prezzo dei drink scelti, al massimo 20, solo per prezzo crescente come «I più economici qui» (i gestori verificati restano primi solo nell'Elenco); scorrerle porta la mappa su quel bar, toccare un segnaposto con il prezzo porta la sua scheda, un tocco sulla scheda al centro apre lo scontrino; un bar senza prezzo si apre subito; dove non ci sono prezzi non ci sono schede né frasi; l'ordine cambia solo quando la mappa la muove la persona; una scheda vista non è una scheda aperta (D-38); (3) scontrino (7.2): sale dal basso, si chiude anche trascinandolo; «Confermo» è un segno di spunta sulla riga, «È cambiato» e «Segnala un errore» stanno sotto «Modifica o segnala»; il prezzo appena salvato si evidenzia; (4) righello della zona (minimo, mediana, massimo) sulla scheda e nel passo Prezzo, con almeno 5 prezzi (D-12); (5) aspetto (15): ombra dura solo su tasto principale e prezzi «Affare», ombra morbida sugli altri controlli della mappa; i gruppi di bar senza prezzo sono cerchi chiari; l'anello di focus resta su ogni comando da tastiera e non compare più sui titoli che ricevono il fuoco dal codice; con `prefers-reduced-motion` nessun movimento; (6) senza posizione nota, «Aggiungi prezzo» parte dal bar della scheda scelta (D-16); (7) le app native non cambiano aspetto: seguono solo il nuovo sorgente nel contratto di build. Nessuna modifica a schema, API, D1 e scritture.
>
> **Registro delle modifiche 1.24:** (1) errori di battitura (7.6): una parola digitata di almeno 4 lettere vale anche se differisce di una sola lettera (sbagliata, mancante o in più) da una parola del nome, purché le prime due lettere siano giuste; vale per i bar e per le città; questi risultati vengono dopo quelli esatti, nello stesso ordine; nessuna richiesta in più: si cerca nello stesso frammento, quindi per i pochi prefissi divisi a 3 lettere (5.1) l'errore conta dalla quarta lettera; (2) bar nascosti (D-32): `GET /api/venues/approved` porta, oltre ai bar utente approvati, `h` con le chiavi dei bar OSM nascosti dall'admin, letti nella stessa `batch`; la ricerca li scarta prima di mostrare i risultati, così non si sceglie più un bar che non c'è; la scheda «Non c'è più» (1.22) resta per chi arriva da un link; (3) dopo un aggiornamento (7.7): i file del sito hanno l'hash nel nome e i vecchi spariscono al deploy; una pagina aperta prima (una scheda lasciata aperta, l'app ripresa dallo sfondo) che non riesce a caricare un suo file chiede di nuovo la pagina e, se è cambiata, si ricarica da sola una volta; se la pagina è la stessa (offline, file davvero rotto) non si ricarica, così non gira a vuoto; caso reale: Edge di Roberto il 21/12/2026, ricerca e pagine ferme fino a Ctrl+Maiusc+R; (4) le app iOS e Android usano la stessa ricerca dei bar (`search.ts`) e ne seguono i punti 1 e 2 per i bar; la loro ricerca delle città è propria e non cambia; i loro file sono dentro l'app e il punto 3 non le riguarda. Nessuna modifica a schema, D1 e scritture.
>
> **Registro delle modifiche 1.23:** (1) il foglio della ricerca è ancorato in alto (gli altri fogli restano in basso): casella in cima, risultati sotto in ordine dal primo, altezza al massimo l'85% dello schermo e il resto si scorre verso il basso; (2) mentre si scrive la casella resta ferma e a ogni nuovo testo la lista torna al primo risultato; (3) caso reale: iPhone con Safari, la tastiera copre la metà bassa dello schermo senza accorciare la pagina, quindi un foglio ancorato in basso che cresce coi risultati spinge casella e primi risultati sopra lo schermo; (4) le app iOS e Android hanno una loro ricerca e non cambiano. Nessuna modifica a schema, API, D1, scritture e feature list.
>
> **Registro delle modifiche 1.22:** (1) bar scelto dalla ricerca, o aperto da un link con la mappa lontana: la mappa lo mette al centro della striscia di mappa libera tra i controlli in alto e la scheda del bar (prima era al centro della mappa intera, sotto la scheda); la scheda cresce quando arrivano i prezzi e per 3 s il bar viene rimirato; (2) città scelta dalla ricerca: resta al centro della mappa (lì «Aggiungi prezzo» cerca i bar più vicini, M2-07) e il suo nome è scritto in una pillola, solo testo e non toccabile, che sparisce al primo gesto sulla mappa o al movimento successivo; (3) locale tolto dall'admin (D-32): la scheda ha il titolo «Non c'è più», la frase «Questo locale non è più sulla mappa.» e il pulsante «Cerca un altro locale», che riapre la ricerca con il testo già scritto se si veniva da lì; per il resto della visita quel locale non compare tra i risultati (solo in memoria); (4) risultati dei bar con la distanza, solo se la posizione è già concessa, calcolata sul dispositivo (14); (5) le app iOS e Android seguono il sito (nuovi hash di `app.tsx` e `maplibre-map.ts`), la loro scheda del bar è propria. Nessuna modifica a schema, API, D1, scritture e feature list.
>
> **Registro delle modifiche 1.21:** (1) interesse per ogni locale (D-38, 12): `venue_viewed` porta chiave e cella di **ogni** bar pubblico (prima solo dei verificati) e la provenienza da un elenco chiuso (`search` dalla ricerca per nome, `link` se la visita è partita dall'indirizzo del bar); nuovo evento `directions` al tocco su «Indicazioni»; (2) il Worker somma in `venue_daily` (giorno, bar, cella, aperture, indicazioni, da ricerca, da link) solo per un bar pubblico in quella cella, una volta per indirizzo, bar, tipo e giorno (HMAC a sale giornaliero in `dedup`), mai chiave, cella o provenienza in `metrics_daily`; righe tenute 400 giorni; (3) la migrazione `0019` porta in `venue_daily` le aperture dei verificati già contate; «Gestori verificati» legge da lì (MD-11 riscritta); (4) `/admin`: sezione «Locali da agganciare» (bar per aperture su 30 o 90 giorni, stato, filtri) e `/admin/locale/<chiave>?c=<cella>`, report da stampare o salvare in PDF con interesse, prezzi rispetto alla mediana della zona, posto nell'Elenco con e senza «Gestore verificato», partecipazione dei clienti (7.9); rotte `GET /api/admin/interest` e `GET /api/admin/venue/:key`; (5) `/privacy` e `PRIVACY-NOTES.md` lo dicono; (6) le app iOS e Android seguono il sito per le aperture (nuovo hash di `app.tsx`), non per «Indicazioni» (la loro scheda è propria); nessun contatore per zona (scelta di Roberto). Il sito pubblico non cambia.
>
> **Registro delle modifiche 1.20:** (1) dopo «Salva» nessun riquadro (7.3): via Timbro, «Annulla» con la barra dei 5 s, Copertura +1, Tessera e «Aggiungi un altro drink qui»; il foglio si chiude e si apre la scheda del bar (dalla mappa è un passaggio di pagina: «Indietro» torna alla mappa); «Prezzo salvato» è annunciato solo allo screen reader e il fuoco va sul nome del bar; (2) il prezzo parte subito, sempre con `keepalive` (D-15): `UNDO_MS` sparisce; un altro drink dello stesso bar si aggiunge da «Aggiungi un prezzo qui» della scheda, con una sua richiesta (quote e righe D1 per prezzo invariate); (3) un tocco su un prezzo già visto in zona mette le sue cifre nel campo, poi serve «Salva» (resta dentro i 4 tocchi di 2.2); (4) errori con il motivo preciso, nel passo Prezzo riaperto con le cifre: quota del giorno, troppi prezzi di fila, offline, servizio occupato, verifica anti-robot non riuscita, prezzo segnalato e in controllo, fuori dai limiti del drink (con i limiti); (5) prezzo uguale a quello presente: un banner di una riga che sparisce da solo, «Grazie, il prezzo inserito da te conferma il prezzo che era già presente.»; (6) prezzo in quarantena (D-10): nessun banner, nella scheda la sezione «In verifica» dice il motivo, «Molto diverso dagli altri prezzi della zona (mediana X €)»; la quarantena non scatta mai per il primo prezzo della zona, solo con ≥ 5 prezzi attivi e oltre ±50% dalla mediana (11); (7) la Tessera non si mostra più (D-29); il contatore dei prezzi resta in `localStorage` per l'invito all'installazione (7.7, M4-09); (8) le app iOS e Android seguono il sito (stesso `app.tsx`, nuovo hash nel contratto di build); l'app Europa non cambia. Nessuna modifica a schema, API, D1 e scritture.
>
> **Registro delle modifiche 1.19:** (1) Elenco (7.1, D-34, MD-07): i bar con «Gestore verificato» restano in cima, con spunta e «Sponsorizzato»; dentro ciascun gruppo l'ordine è per prezzo crescente (il prezzo mostrato, cioè il più basso tra i drink scelti), i bar senza prezzo vanno in fondo; a parità di prezzo vale la distanza se la posizione è nota, poi il nome; prima l'ordine era per distanza, oppure prima i bar con un prezzo e poi alfabetico; `/regole` lo spiega; (2) passo Prezzo (7.3): domanda alla misura dei titoli (26 px, era 44), cifre da 32 px (token `price-lg`, era 48) in un campo alto 56 px (era 112), margini più stretti; i bersagli restano da 48 px; (3) nei passi di «Aggiungi prezzo» «Indietro» mostra solo la freccia (nome accessibile «Indietro»/«Back» invariato, bersaglio 48×48) e il nome del bar è un sottotitolo (19 px), così a 390 px si legge per intero; (4) le app native (`mobile-apps/`) tengono il loro ordine e il loro passo Prezzo. Nessuna modifica a schema, API, D1 e scritture.
>
> **Registro delle modifiche 1.18:** (1) intestazione su una riga, alta 48 px più 5 px sopra per l'anello di focus (7.1): simbolo, «Cerca», menu dei drink e «Vicino a me»; il menu mostra solo il drink scelto (o i drink, con i puntini se non entrano) e «Scegli cosa bere» resta il suo nome accessibile, senza essere scritto; sotto i 420 px (ogni iPhone tranne i Max) la ricerca è la sola icona, con lo stesso nome «Cerca città o bar», così il nome del drink non si tronca; (2) controlli bassi (15): sulla mappa i controlli sono disegnati alti 40 px dentro un bersaglio di 48 px (bordo, fondo e ombra a timbro sono sul disegno; fuoco e pressione sul bersaglio), quindi il vincolo dei 48 px resta; (3) barra in basso (D-28, MB-13): i due tasti sono «Aggiungi prezzo» e «**Aggiungi locale**» (inglese «**Add a place**»), su una riga fino a 320 px; (4) segnaposto dei prezzi alti 28 px con cifre da 14 px (erano 32 e 15) e cerchi dei gruppi di raggio 14, 17 e 20 px (erano 16, 20 e 24), per coprirsi meno; (5) frase della copertura su una riga a 375 px e più: la pillola sta più vicina alle due icone e, sotto i 480 px, la barretta della copertura (solo un disegno, nascosto allo screen reader) non si disegna; la frase non cambia; (6) in Fuori orario la fascia delle attribuzioni ha il fondo scuro e il testo chiaro (testo, misura e link da 24 px invariati); (7) le app native (`mobile-apps/`) non cambiano nell'aspetto: il loro contratto di build segue il nuovo sorgente (nuovi hash e nuova classe del tasto di ricerca) e il nome del secondo tasto cambia anche lì perché legge lo stesso testo. Nessuna modifica a schema, API, D1 e scritture.
>
> **Registro delle modifiche 1.17:** (1) il drink con codice `gin_lemon` si chiama «Americano» in italiano e in inglese nel sito (menu «Scegli cosa bere», Aggiungi prezzo, scheda bar, Elenco, admin, testo per i motori di ricerca), con un'icona nuova (6, ADR 0047); (2) il codice `gin_lemon` non cambia: nessuna migrazione, nessun cambio ad API e vincoli delle tabelle; i prezzi già salvati restano e si leggono come Americano (scelta di Roberto); (3) le app native in `mobile-apps/` non cambiano e continuano a scrivere «Gin lemon». Limiti 4–20 € invariati.
>
> **Registro delle modifiche 1.16:** (1) il Worker mette il nonce su `<script>`, `<style>` e `<link rel="modulepreload">` di `index.html` appena esce dagli asset, prima di aggiungere i tag per i motori di ricerca; il JSON-LD e ogni altro tag aggiunto dal Worker restano senza nonce (13.1, ADR 0045). Prima un'iniezione di HTML in quei modelli, oggi impedita dall'escape, sarebbe stata eseguita come script nostro. Header e CSP invariati. Nessuna modifica a schema, API, D1, scritture e interfaccia.
>
> **Registro delle modifiche 1.15:** (1) ogni pagina passa dal Worker, che le dà un nonce nuovo a ogni richiesta (4, 13.1, ADR 0045): la CSP delle pagine diventa `script-src 'nonce-…' 'strict-dynamic' 'self' https://challenges.cloudflare.com` e `style-src 'self' 'nonce-…'`; le API e i file tengono la CSP fissa di prima; (2) lo script del tema e il CSS della shell stanno dentro `index.html` (la cache offline tiene la pagina, senza un file CSS a parte, 7.7) e il precaricamento dell'immagine non chiede più priorità alta: nessuna richiesta blocca il primo disegno; (3) Trusted Types: `require-trusted-types-for 'script'` con una sola regola `default` che accetta come URL di script solo i file di `/assets/`, `/sw.js` e lo script di Turnstile (13.1); (4) HSTS con `preload` nell'header (13.1); l'invio a hstspreload.org resta a Roberto (21); (5) il download in anticipo della mappa parte dopo il disegno dell'immagine principale (LCP), non subito dopo `load` (D-35, 7.1); (6) `/.well-known/*` risponde 404 tranne `security.txt` (13.8); (7) le immagini di partenza della mappa sono WebP (`scripts/build-map-images.mjs`). Misure in ADR 0045 (FCP 1,56 → 1,22 s, LCP 2,41 → 1,98 s, Performance 0,95 → 0,99). Nessuna modifica a schema, API, D1 e scritture.
>
> **Registro delle modifiche 1.14:** (1) import OSM tollerante (5.1, 5.3, ADR 0043): prima una sola voce non valida fermava l'import e quindi ogni deploy, anche un aggiornamento di sicurezza, finché OpenStreetMap, che chiunque modifica, non veniva corretto; ora la voce è saltata, il motivo è nel log del deploy (`skipped bar n123: name longer than 120`) e l'import fallisce solo se le voci saltate sono più di 25, segno di un file rotto; restano bloccanti i limiti di 15.000 file, 1 MB per file e 40 KB gzip per frammento; (2) nessuna modifica a schema, API, interfaccia e scritture.
>
> **Registro delle modifiche 1.13:** (1) pulsante centrale all'apertura (D-37, 7.1, MH-01, MH-02): finché la mappa è la foto ferma, al centro c'è il pulsante «Clicca sulla mappa o cerca una città» (inglese «Tap the map or search for a city»); si tocca il pulsante o la mappa e la mappa vera parte; il messaggio «Avvicinati per vedere i prezzi, o cerca una città.» in alto compare solo dopo il primo tocco, come prima; (2) prova di Roberto su iPhone: il download in anticipo (D-35) non migliora il primo tocco su Safari; il codice resta per gli altri browser e MF-02 resta aperta; (3) attribuzioni (7.1, MG-01): una riga sola e piccola come prima, ma con i link alti almeno 24 px (WCAG 2.5.8): `axe` non li esclude più; (4) ME-03 (7.11): il titolo della pagina segue la lingua solo in `/privacy` e `/regole`, sulla mappa resta «Dove bevo», nome di marca; (5) M1-07: il messaggio «Avvicinati…» si legge dopo il primo tocco. Nessuna modifica a schema, API e scritture.
>
> **Registro delle modifiche 1.12:** (1) download in anticipo del file della mappa (D-35, ADR 0039): al posto di `<link rel="prefetch">`, che Safari/iPhone non esegue, dopo `load` e a telefono libero un `fetch` a bassa priorità scarica lo stesso file di MapLibre, il suo CSS e il suo worker, senza eseguirli; non parte se il telefono ha il risparmio dati attivo (`Save-Data`); (2) i file in `/assets/*` (il cui nome ha l'hash) hanno cache lunga `immutable`, così il tocco li riusa senza richieste di conferma; (3) MF-02: con il certificato autofirmato dei test Chrome non salva i file in cache, quindi il test automatico controlla gli indirizzi scaricati, la cache lunga e l'assenza di richieste nuove; la prova che il tocco non riscarica nulla è una verifica a mano su telefono. Nessuna modifica a schema, API e scritture.
>
> **Registro delle modifiche 1.11:** (1) mappa pronta (D-35, 7.1): dopo il caricamento della pagina e a telefono libero, nella sola pagina della mappa, il browser scarica in anticipo il file di MapLibre, il suo CSS e il suo worker, senza eseguirli; la mappa continua a partire al primo gesto (ADR 0014), ma il tocco non aspetta più il download; nessun banner; (2) inglese (D-36, 7.11): l'interfaccia pubblica ha una seconda lingua, scelta da un menu a tendina in alto a sinistra sulla mappa (nell'intestazione in `/privacy` e `/regole`); la scelta vale finché la pagina è aperta e non è salvata: si riparte sempre dall'italiano; `/admin`, messaggi d'errore dell'API, pagine per i motori di ricerca e manifest restano italiani; numeri, date e valuta restano `it-IT`; (3) testi: `src/app/i18n/it.ts` (italiano) e `src/app/i18n/en.ts` (inglese, solo la parte pubblica); privacy e regole in inglese sono una bozza da rileggere; (4) nuove voci MF-01…MF-03 e ME-01…ME-08. Il bottone primario resta «Aggiungi prezzo»; nessuna modifica a schema, API e scritture.
>
> **Registro delle modifiche 1.10:** (1) un solo ambiente vivo (ADR 0036): `staging` serve il dominio `www.dovebevo.com` ed è il sito in produzione; ogni merge su `main` con CI verde lo aggiorna (16); (2) il blocco `env.production`, il D1 `dovebevo-production`, i secret e l'environment GitHub `production` non si creano ora: restano un passo futuro, a decisione di Roberto, con il modello `docs/templates/deploy-production.yml.example`; (3) M6-02 riguarda i segreti dell'ambiente vivo, M6-04 il tag `v0.1.0` su `main` senza un secondo deploy, M6-05 lo smoke test sul dominio vivo; (4) la prova del rollback (M6-03) si fa sull'ambiente vivo: per qualche minuto il dominio serve la versione precedente.
>
> **Registro delle modifiche 1.9:** (1) «Gestore verificato» (D-34, 7.10): un gestore che ha firmato con Roberto ottiene, finché l'admin lo tiene attivo, la spunta blu con «Gestore verificato» e «Sponsorizzato» accanto al nome nell'Elenco e nella scheda, il posto in cima all'Elenco e i suoi orari scritti nella scheda prima dello scontrino; (2) si attiva, si disattiva e si scrivono gli orari solo da `/admin`: contratti, pagamenti, scadenze e dati dei gestori restano fuori dall'app e dal codice; (3) tabella `venues_verified` (migrazione `0008`), campo `g` nella risposta della cella e `o` nella scheda (9.2); (4) aperture della scheda dei soli bar verificati contate per giorno (12, 14); (5) `/regole` spiega la spunta, «Sponsorizzato» e l'ordine dell'Elenco; (6) nuove voci MD-01…MD-11 e milestone MD. Prezzi, pin, ricerca, «I più economici qui», mediane, colori e pagine per i motori di ricerca non cambiano.
>
> **Registro delle modifiche 1.8:** (1) pallino della posizione (D-33): un cerchio di 12 px disegnato sul dispositivo dove «Vicino a me» ha trovato il telefono; non compare per le altre letture della posizione (Aggiungi prezzo), non segue il telefono (niente `watchPosition`) e si sposta solo a un nuovo tocco del pulsante; nessuna richiesta di rete in più; (2) attribuzioni in una riga sola, piccole, nell'angolo in basso a destra (a capo solo su un telefono stretto o con il testo spaziato, con la legenda sempre sopra), sempre visibili e con lo stesso testo (2.8 invariato); (3) nuova voce MC-05. Nessuna modifica a schema, API e scritture.
>
> **Registro delle modifiche 1.7:** la frase "Qui nessuno ha ancora segnato un prezzo. Il primo sei tu: ci vogliono 10 secondi." (zona con copertura sotto il 5%) non compare più in nessun punto; la zona senza prezzi è la stessa schermata delle altre, con la stessa barra a due tasti, la legenda e l'invito all'installazione dove previsti; voce MB-13 riscritta, soglia del 5% eliminata dal codice. Nessuna modifica a schema, API e scritture.
>
> **Registro delle modifiche 1.6:** (1) catalogo di 9 drink (Birra media, Spritz, Negroni, Sbagliato, Gin tonic, Gin lemon, Calice di vino, Analcolico, Acqua) che sostituisce il vecchio: tolti birra 0,2 e 0,5 l, bottiglia, prosecco e bibita (6, D-04); (2) il concetto di formato sparisce: un prezzo per bar, drink e fascia, `size_ml` esce da schema, API, formato compatto e interfaccia (8, 9.2, D-12, D-26, 11); migrazione `0006_no_sizes.sql`, che archivia in `archive_sizes_*` le righe dei drink tolti; (3) la riga di chip della mappa diventa il menu «Scegli cosa bere» a caselle multiple; con più drink il segnaposto mostra il prezzo più basso e la copertura conta i bar con almeno uno dei drink (7.1); (4) voci M1-09, M1-15, M1-16, M2-08, M2-12, MB-05, MB-10 riscritte, nuove MC-01…MC-04. Il bottone primario resta «Aggiungi prezzo»; la barra a due tasti della 1.5 non cambia.
>
> **Registro delle modifiche 1.3:** (1) brand identity v1 da `docs/brand/` (ADR 0023, sostituisce l'ADR 0011 per i valori visivi): temi Bancone e Fuori orario, token generati da `docs/brand/tokens.json`, Bricolage Grotesque e Geist Mono, gradini Affare/Giusto/Salato con glifo, pin su canvas, scontrino, timbro, copertura e Tessera, nuovo vincolo 2.10; (2) mappa scura in Fuori orario (D-27, deroga a 4 e al MASTER di M0); (3) "Aggiungi locale mancante" esce dalla mappa (D-28); (4) Tessera (D-29); (5) ricerca dei bar per nome in tutta Italia con indice statico a frammenti, senza server (D-30, ADR 0024): M4-06 sostituita da M4-11…M4-16; (6) parole vietate nei testi (D-31); (7) limiti della ricerca (D-32); (8) budget font ≤ 70 KB (15); (9) nuove voci MB-01…MB-17 (sezione 18) e milestone MB (19). Il bottone primario resta "Aggiungi prezzo"; nessuna modifica a schema, migrazioni, API e scritture.
>
> **Registro delle modifiche 1.2:** nuova dashboard di copertura in `/admin` (7.9), calcolata solo con il pulsante «Aggiorna»: bar con almeno un prezzo pubblico per città e avanzamento verso il gate (150 bar nel Comune di Milano); sei nuove voci M5-11…M5-16 nella sezione 18; nessuna modifica a schema, migrazioni e scritture.
>
> **Registro delle modifiche 1.1:** (1) tolta la lettura dei listini con AI: sezioni 7.4, 10, 13.4–13.5, D-09, D-17, D-25 e M3-01…M3-10 (ADR 0018); (2) bar proposti dagli utenti, li rende pubblici solo l'admin: 7.5, 7.9, D-05, M4-01/M4-02 sostituite da M3-11…M3-14 (ADR 0019); (3) nuovi vincoli: l'utente non paga mai, nessuna AI (2.7); (4) nuove funzionalità M3-15…M3-20: "Vicino a me" diagnosticabile, "Aggiungi un altro drink qui", inserimento da listino, degrado gentile, lettura delle celle a costo costante (ADR 0020); (5) codici di errore: aggiunti `conflict` 409 e `busy` 503, tolto `ai_paused`.
> Fonte: `docs/BRIEF.md` v2 più l'intervista dell'11/10/2026 (decisioni in sezione 3). Questo documento è autosufficiente: in caso di conflitto **prevale SPEC sul BRIEF**. Le funzionalità e le loro verifiche (sezione 18) sono copiate in `docs/feature_list.json`; dopo l'approvazione cambia solo il campo `passes`.

---

## 1. Prodotto

**Dove bevo** è una mappa gratuita dei bar italiani con i prezzi reali di birre e drink, inseriti dagli utenti. Entro in un bar, ordino uno spritz, apro l'app e in pochi secondi registro quanto l'ho pagato. Chiunque vede dove si beve a quale prezzo, vicino a sé o in qualsiasi città.

- Nome in una sola costante: `APP_NAME = "Dove bevo"` in `src/shared/config.ts`.
- Dominio in una sola costante: `APP_DOMAIN = "dovebevo.example"` (dalla 1.10 `www.dovebevo.com`, ADR 0035). Staging su `*.workers.dev`.
- Utente tipo: 20–45 anni, telefono in mano, poco tempo. Servizio destinato a maggiorenni.
- Rischio principale: **mappa vuota**. Ogni scelta riduce il costo di un contributo (pochi tocchi, più drink per bar, inserimento da listino dell'admin) e mostra valore anche con pochi prezzi (bar sempre visibili, freschezza chiara).

## 2. Vincoli non negoziabili

1. **Nessuna registrazione**, né per consultare né per contribuire.
2. **Inserire un prezzo richiede al massimo 4 tocchi più le cifre**: `Aggiungi prezzo` → bar (proposto per vicinanza) → drink → cifre → `Salva`.
3. **Nessun onboarding, nessun cookie banner**: solo il cookie tecnico di sessione (13.2), nessun tracciamento.
4. **Costo fisso zero**: piani gratuiti Cloudflare, mappe OpenFreeMap, GitHub pubblico. Nessuna spesa variabile; mai passare a un piano a pagamento per far funzionare l'app.
5. **Privacy per costruzione**: le regole della sezione 14 sono vincolanti come questa lista.
6. **Accessibilità WCAG 2.2 AA** e reattività da app nativa su un telefono di fascia media.
7. **Nessuna AI e nessun pagamento** (v1.1, ADR 0018): l'app non usa modelli linguistici (AI Act art. 50 non applicabile) e l'utente non paga mai, in nessuna forma: niente abbonamenti, paywall, donazioni obbligatorie, account, pubblicità profilata, codice di pagamento.
8. **Attribuzioni sempre visibili** sulla mappa: OpenFreeMap, © OpenMapTiles, © OpenStreetMap contributors (ODbL).
9. **Codice minimo**: meno codice e meno dipendenze sono un requisito. Prima di aggiungere un modulo si verifica se browser, Workers o SQLite fanno già il lavoro.
10. **Identità visiva da una sola fonte** (v1.3, ADR 0023): colori, tipografia, spazi, raggi, ombre e bordi vengono solo da `docs/brand/tokens.json`, che genera `src/app/styles/tokens.css` e i colori del manifest; nessun esadecimale fuori dai file generati. Il colore non è mai l'unico segnale (glifo, numero e bordo `ink`). Movimento solo con CSS e Web Animations API, spento da `prefers-reduced-motion`. Nessun dato nuovo: copertura, prezzi suggeriti e Tessera si calcolano sul dispositivo da dati già scaricati o già conservati (12), senza richieste a `/api/*`, righe D1 o chiavi `localStorage` in più. CSP invariata.

Ordine di priorità in caso di conflitto: vincoli → sicurezza e privacy → accessibilità → codice minimo → design system.

## 3. Decisioni dell'intervista e chiarimenti

| ID | Tema | Decisione |
|---|---|---|
| D-01 | Dominio | Segnaposto `dovebevo.example` in `APP_DOMAIN`; il dominio vero arriva in M6. Cache API inattiva su `workers.dev` (accettato). Dal 25/10/2026 il dominio è `www.dovebevo.com`, collegato al Worker `dovebevo-staging` (ADR 0035). |
| D-02 | Repository | GitHub **pubblico**: Actions, Dependabot e secret scanning gratuiti. |
| D-03 | Dati OSM | I file dei bar sono **generati a ogni deploy** dal job CI (sezione 5.3). Il PBF scaricato è messo in cache di Actions con chiave = data del file Geofabrik, così più deploy nello stesso giorno non lo riscaricano. In locale e negli e2e si usa un **fixture versionato** (alcune celle di Milano) in `tests/fixtures/data/`. |
| D-04 | Catalogo | 9 drink e limiti della sezione 6, senza formati. Le voci del menu «Scegli cosa bere» della mappa sono le stesse che si possono inserire (sezione 6). |
| D-05 | Bar pending | Visibili **solo nella scelta del bar di "Aggiungi prezzo"**, con etichetta "Nuovo, da confermare". Mai sulla mappa finché l'admin non li approva (v1.1: conferme e prezzi non approvano più, ADR 0019). |
| D-06 | Eventi | `POST /api/events` è **esente da sessione e da `Content-Type: application/json`** (`sendBeacon` invia `text/plain`). Protezioni: `Origin`, body ≤ 2 KB, schema chiuso zod, ≤ 10 eventi, rate limit per IP-HMAC. Scrive solo contatori aggregati. |
| D-07 | Segnalazioni | Solo motivi a scelta chiusa, nessun testo libero (sezione 7.2). |
| D-08 | Ricerca città | `places.json` contiene solo `place=city` e `place=town`. |
| D-09 | Quota foto | Rimosso in 1.1 (ADR 0018). |
| D-10 | Prezzi in quarantena | Non compaiono sulla mappa; nella scheda bar compaiono nella sezione "In verifica" con "Confermo". Una conferma da un'altra sessione (o lo stesso prezzo inserito da un'altra sessione) li attiva. Dalla 1.20 la sezione dice perché: «Molto diverso dagli altri prezzi della zona (mediana X €)», con la mediana se nota; dopo `Salva` nessun banner, la scheda basta. |
| D-11 | Formato dei file cella | Oggetto `{ "c": [[cityId, "Nome"]], "v": [[key, name, kind, lat, lon, addr, ci]] }`: `ci` indicizza la tabella città **del file**, `cityId` è l'ID del nodo OSM del luogo. Motivo: i dati si rigenerano a ogni deploy, quindi un indice in `places.json` non sarebbe stabile tra versioni. |
| D-12 | Colori sulla mediana | Solo con ≥ 5 prezzi attivi dello stesso drink nella cella, fascia normale. Più economico (**Affare**, `↓`) < 0,9 × mediana, più caro (**Salato**, `↑`) > 1,1 × mediana, altrimenti nella media (**Giusto**, `=`; nomi e glifi dalla v1.3). Sotto 5 prezzi: colore neutro. Soglie in configurazione. Il valore è sempre scritto. |
| D-13 | Happy hour | La mappa mostra il prezzo normale; se esiste solo quello in happy hour lo mostra con l'etichetta "HH". La scheda bar mostra entrambi. |
| D-14 | Fuso orario | Ogni "giorno" (data del prezzo, quote, sale giornaliero, budget AI) è calcolato in `Europe/Rome`. |
| D-15 | Invio del prezzo (fino alla 1.19 «Annulla») | Dalla 1.20 il prezzo parte appena si preme `Salva`, con `fetch(..., { keepalive: true })`: chiudere l'app subito dopo non lo perde. Non c'è più l'Annulla di 5 s né `UNDO_MS` (ADR 0052); un prezzo sbagliato si corregge con «È cambiato» nella scheda (11). Fino alla 1.19 il prezzo partiva allo scadere dei 5 s di «Annulla» oppure al passaggio in background. |
| D-16 | Bar più vicini | Calcolati sul dispositivo dalla posizione se concessa, altrimenti dal centro della mappa. |
| D-17 | Tetto AI per ambiente | Rimosso in 1.1 (ADR 0018). |
| D-18 | Fonte del prezzo | `prices_current` ha la colonna `source` (fonte dell'ultima osservazione). In 1.1 l'API accetta solo `manual`. |
| D-19 | Admin | Cloudflare Access protegge `/admin*` e `/api/admin/*`; il Worker verifica comunque il JWT `Cf-Access-Jwt-Assertion` (firma RS256 con WebCrypto, `aud` e scadenza). Rotte admin aggiunte alla tabella API. |
| D-20 | Configurazione Claude Code | Proposta in `.claude/settings.proposed.json`; diventa `.claude/settings.json` solo dopo approvazione. Gli hook usano `node` per leggere il JSON (niente `jq` su Windows); "migrazione già applicata" = file presente sul branch `main`. |
| D-21 | Guardia della feature list | All'approvazione si crea il tag git `spec-approved`. La CI confronta `docs/feature_list.json` con la versione del tag ignorando solo `passes`. |
| D-22 | Rate Limiting binding | Disponibilità sul piano gratuito da verificare in M0; se manca si usano solo le quote D1 e Roberto viene avvisato. |
| D-23 | Età | Nessuna verifica dell'età (vietato l'onboarding): "servizio per maggiorenni" in `/regole` e nel piè di pagina. |
| D-24 | Ambiente di sviluppo | Windows con Git Bash: script npm multipiattaforma (niente `rm -rf`, si usa Node), `init.sh` eseguito con Git Bash. L'import OSM completo gira solo in CI (Linux); in locale opzionale via WSL. |
| D-25 | Foto per le evals | Rimosso in 1.1 (ADR 0018). |
| D-26 | Storico di un bar | `GET /api/venues/:key/prices` restituisce al massimo le ultime 10 osservazioni per drink, solo data. |
| D-27 | Mappa scura (v1.3) | In Fuori orario la mappa usa uno stile derivato da OpenFreeMap Dark; in Bancone uno derivato da Positron. Entrambi generati da `scripts/build-map-styles.mjs` con i token `map-*` e serviti da `public/map/` con cache immutabile; tessere, glifi e sprite restano su `tiles.openfreemap.org`. Decisione di Roberto del 16/10/2026 (deroga a 4 e al MASTER di M0). **Dal 19/10/2026 (ADR 0025) il tema si sceglie dall'ora del dispositivo, non dall'impostazione del sistema:** Bancone dalle 06:00 alle 21:29, Fuori orario dalle 21:30 alle 05:59. |
| D-28 | Barra della mappa (v1.3, rivista in 1.5) | La barra in basso ha sempre e solo due tasti: "Aggiungi prezzo" e "Aggiungi locale" (7.5; fino alla 1.17 «Aggiungi locale mancante»). Ciò che la vista mostra non ne cambia mai l'altezza, altrimenti la mappa si ridimensiona, ricarica le celle e salta (M1-16): la legenda e l'invito all'installazione (7.7) sono scritti sulla mappa, "Elenco" è un'icona sulla mappa. "Manda la mappa a un amico" non esiste più (basta copiare l'indirizzo del sito). Il bar mancante si raggiunge anche dal passo Bar di "Aggiungi prezzo" e dalla ricerca senza risultati. **Dalla 1.25** i due tasti non hanno una fascia propria: stanno sopra la mappa, sotto le schede (D-39). |
| D-29 | Tessera (v1.3, tolta dalla schermata in 1.20) | Fino alla 1.19 timbri a 1, 5, 10, 25 e 50 prezzi inseriti, dal contatore già in `localStorage` (12), mostrati dopo `Salva`. Dalla 1.20 la Tessera non si mostra (ADR 0052); il contatore resta, perché serve all'invito all'installazione (7.7). Nessun dato sul server, nessuna chiave nuova, nessuna classifica. |
| D-30 | Ricerca per nome (v1.3) | Qualunque bar OSM d'Italia si trova per nome dalla casella di ricerca, con un indice statico a frammenti per prefisso di parola generato all'import (5.1, ADR 0024). Zero richieste a `/api/*` e zero letture D1 per ricerca. Nessuna ricerca per quartiere. |
| D-31 | Parole vietate (v1.3) | Un test fallisce se `it.ts` contiene, senza accenti e per radice: «sbronz», «ubriac», «sballo», «shot», «chupito», «brindis», «brinda», «bevi di più», «bere di più», «a volontà», «open bar», «senza limiti», «tracanna», «alcolic» (escluso «analcolico»). Elenco approvato da Roberto il 16/10/2026; si aggiorna solo con il suo ok. Si parla di prezzi e posti, mai di bere tanto (L. 125/2001, art. 13). |
| D-33 | Pallino della posizione (v1.8) | Dopo «Vicino a me» riuscito la mappa disegna un cerchio di 12 px (token `map-me`, bordo chiaro, con un alone tenue dello stesso colore che lo distingue per forma dai bar senza prezzo; nessun alone di precisione) nel punto trovato, sotto i prezzi e non toccabile. Solo quel pulsante lo accende: la posizione letta per "Aggiungi prezzo" non lo mostra. È statico: niente `watchPosition`, si sposta solo a un nuovo tocco; se la nuova lettura fallisce resta l'ultimo. Disegnato sul dispositivo, nessuna richiesta in più (14). Decisione di Roberto del 24/10/2026. |
| D-32 | Limiti della ricerca (v1.3) | Non si trovano per nome i 997 bar con nomi fatti solo di parole vuote («Bar», «Caffè»). **Dal 19/10/2026 (ADR 0025) i bar utente approvati si trovano per nome**, da `GET /api/venues/approved` (una lettura per visita, senza il testo digitato). I bar nascosti dall'admin restano nei frammenti: dopo la scelta la cella li segnala (`h`, ADR 0017) e compare «Questo locale non è più sulla mappa». Decisioni di Roberto del 16/10/2026. **Dalla 1.24 (ADR 0056)** la stessa richiesta porta anche le chiavi dei bar nascosti e la ricerca non li mostra più; «Questo locale non è più sulla mappa» resta per chi arriva da un link. |
| D-34 | Gestore verificato (v1.9) | Offerta ai gestori dei locali, con contratto firmato fuori dall'app. Finché l'admin la tiene attiva: spunta blu (token `verified`, mai senza testo) con «Gestore verificato» e «Sponsorizzato» accanto al nome, **solo** nell'Elenco e nella scheda; nell'Elenco i bar verificati vengono prima degli altri e, dalla 1.19, tra loro e tra gli altri l'ordine è per prezzo crescente, con i bar senza prezzo in fondo; nella scheda gli orari settimanali scritti dall'admin (giorni chiusi e fino a 2 fasce al giorno) prima dei prezzi. Nessun «aperto ora» né calcolo sull'ora: l'utente legge gli orari. Le chiusure straordinarie le gestisce l'admin modificando gli orari. Non cambiano pin, ricerca, «I più economici qui», mediane, colori, pagine per i motori di ricerca (art. 23 c. 1 lett. m-bis Codice del Consumo: la pubblicità a pagamento è sempre dichiarata). Attivazione, orari e disattivazione solo da `/admin`; contratti, pagamenti, scadenze e dati dei gestori restano fuori dall'app e dal codice. Un bar nascosto o non approvato non mostra mai la spunta. Decisione di Roberto del 25/10/2026 (ADR 0033). |
| D-35 | Mappa pronta (v1.11, rivista in 1.12) | Dopo `load`, dopo il disegno dell'immagine principale (LCP, dalla 1.15: così non le ruba banda) e a telefono libero, nella sola pagina della mappa (mai in `/privacy`, `/regole`, `/admin`) il browser scarica in anticipo, senza eseguirli (`fetch` a bassa priorità: `<link rel="prefetch">` non funziona su Safari/iPhone, ADR 0039), il file di MapLibre, il suo CSS e il suo worker. Non parte se il telefono ha il risparmio dati attivo (`Save-Data`). I file in `/assets/*` hanno cache lunga `immutable` (nome con hash), così il tocco li riusa. MapLibre continua a partire al primo gesto (ADR 0014): il tocco non aspetta più il download. Nessun banner, nessuna cache nel service worker, nessuna richiesta a `/api/*`. I budget del capitolo 15 restano. Decisioni di Roberto del 28/10/2026 (ADR 0037, 0039). |
| D-36 | Lingua dell'interfaccia (v1.11) | Interfaccia pubblica in italiano (sempre all'apertura) e in inglese, scelta da un menu a tendina in alto a sinistra sulla mappa, di fronte all'Elenco; in `/privacy` e `/regole` il menu è nell'intestazione. La scelta vale finché la pagina è aperta e non è scritta da nessuna parte (nessuna chiave in `localStorage`, nessun cookie): chi riapre il sito riparte dall'italiano. Il file inglese si scarica solo se scelto. Restano italiani: `/admin`, messaggi d'errore dell'API, pagine per i motori di ricerca, manifest, `lang` di `index.html`. Numeri, date e valuta restano `it-IT`. Privacy e regole in inglese sono una bozza da rileggere prima del rilascio. Il test delle parole vietate (D-31) resta solo su `it.ts`. Decisione di Roberto del 28/10/2026 (ADR 0038). |
| D-38 | Interesse per ogni locale (v1.21) | Per dare all'admin dati da mostrare ai gestori, ogni bar pubblico ha un conteggio anonimo per giorno: aperture della scheda, di cui dalla ricerca per nome e da un link (visita partita dall'indirizzo del bar: Google, un link condiviso), e tocchi su «Indicazioni» (tocchi, non arrivi). Il client manda chiave e cella del bar, mai la posizione di chi guarda né il testo cercato; il Worker conta solo un bar pubblico di quella cella, una volta per indirizzo, bar, tipo e giorno, in `venue_daily` (400 giorni). Lo vede solo l'admin (7.9): il sito pubblico non cambia. Nessun conteggio per zona. Decisione di Roberto del 10/12/2026 (ADR 0054). |
| D-37 | Pulsante centrale all'apertura (v1.13) | All'apertura, finché la mappa è la foto ferma (prima del primo gesto, ADR 0014), al centro della mappa c'è un pulsante «Clicca sulla mappa o cerca una città» (inglese: «Tap the map or search for a city»), alto almeno 48 px: si può toccare il pulsante o la mappa e la mappa vera parte. In questa fase il messaggio «Avvicinati per vedere i prezzi, o cerca una città.» in alto non compare; dopo il primo tocco il pulsante sparisce e il messaggio in alto torna come prima (D-28). Non cambia l'altezza della mappa (M1-16), non compare se la mappa parte subito (indirizzo con coordinate) e non fa richieste di rete. Prova di Roberto su iPhone del 28/10/2026: il download in anticipo (D-35) non migliora il primo tocco su Safari; resta per gli altri browser. Decisione di Roberto del 28/10/2026 (ADR 0040). |
| D-39 | Schede sulla mappa (v1.25) | Sul sito, da zoom 13, i bar visibili con un prezzo dei drink scelti si scorrono in basso come schede: nome, indirizzo, prezzo con gradino, righello della zona se i prezzi sono almeno 5. Al massimo 20, **solo per prezzo crescente** (a parità il più recente), senza precedenza ai gestori verificati, che restano primi solo nell'Elenco (D-34). La scheda scelta dalla persona è il tappo sulla mappa; l'ordine è fermo mentre scorre e si ricalcola quando la mappa la muove lei o cambiano drink e prezzi. Nessuna richiesta in più oltre alle celle nuove che entrano nella vista; lo scorrimento non è contato (D-38). Nessuna scheda dove non ci sono prezzi, mentre si piazza il segno di un bar nuovo e su schermi alti meno di 500 px (resta l'Elenco). Decisione di Roberto del 23/12/2026 (ADR 0058). |

## 4. Stack e architettura

**Principio:** ciò che cambia una volta al mese (i bar) è **statico**; ciò che cambia ogni minuto (i prezzi) sta in **D1**. Il Worker esegue `/api/*` e, dalla 1.15, ogni pagina (per darle il suo nonce, ADR 0045); i file (asset, dati, immagini) non lo eseguono.

- **Hosting:** un solo Cloudflare Worker con static assets. In `wrangler.jsonc` (Wrangler ≥ 4.20):
  ```jsonc
  "assets": { "directory": "./dist/client", "binding": "ASSETS",
              "not_found_handling": "single-page-application", "run_worker_first": ["/*", "!/assets/*", …] },
  "observability": { "enabled": true, "logs": { "invocation_logs": false } }
  ```
  Le richieste ai file (`/assets/*`, `/fonts/*`, `/data/*`, immagini, manifest, service worker) non eseguono il Worker; le pagine sì (1.15). I log di invocazione sono spenti: si logga solo ciò che scriviamo noi (13.8).
- **Ambienti (1.10, ADR 0036):** oggi un solo ambiente vivo, `staging`, con Worker, D1, segreti e Cron Trigger propri; serve il dominio `www.dovebevo.com` ed è il sito in produzione. Un secondo ambiente `production` (Worker, D1, segreti e Cron Trigger propri) si aggiunge solo su decisione di Roberto; il codice e i controlli di configurazione sono pronti ad accoglierlo.
- **Binding e variabili:** `ASSETS`, `DB` (D1), `RATE_LIMITER` (se disponibile), vars `DATA_VERSION`, `TURNSTILE_SITE_KEY`, `ACCESS_TEAM_DOMAIN`, `ACCESS_AUD`; segreti `TURNSTILE_SECRET`, `SESSION_HMAC_KEY`, `HASH_KEY`.
- **Frontend:** Vite + Preact + TypeScript strict, CSS con custom properties, niente Tailwind. Nessun router di terze parti: le viste (mappa, scheda bar, aggiungi prezzo, revisione listino, ricerca, privacy, regole, admin) sono gestite con `history` nativa.
- **Mappa:** MapLibre GL JS, stili derivati da OpenFreeMap `positron` (Bancone) e `dark` (Fuori orario), D-27. Import dinamico al primo gesto (ADR 0014); dal 1.11 il file si scarica in anticipo, senza eseguirlo (D-35); worker di MapLibre servito da noi con `setWorkerUrl` (niente `blob:`). Clustering nativo della sorgente GeoJSON.
- **Backend:** Hono su `/api/*`; **zod solo nel Worker** (nel client bastano i tipi condivisi).
- **Codice condiviso** in `src/shared/`: `config.ts`, `catalog.ts`, `geohash.ts` (encoder scritto da noi, ~30 righe), `api-types.ts` (tipi e formati compatti).
- **Database:** D1 per prezzi, conferme, segnalazioni, bar utente, contatori. Catalogo nel codice. Accesso ai dati in un modulo unico (`src/worker/lib/db.ts`).
- **Anti-bot:** Turnstile, caricato solo al primo contributo, validato server-side.

### 4.1 Dipendenze consentite (versioni esatte, lockfile)
- Runtime: `preact`, `maplibre-gl`, `hono`, `zod`.
- Sviluppo: `vite`, `@preact/preset-vite`, `@cloudflare/vite-plugin`, `wrangler`, `typescript`, `vitest`, `@cloudflare/vitest-pool-workers`, `@playwright/test`, `@axe-core/playwright`, `eslint`, `prettier`, `@lhci/cli`. (Eventuali pacchetti di configurazione di ESLint/TypeScript strettamente necessari vanno chiesti con motivo e peso.)
- Import OSM: `osmium-tool` da riga di comando più uno script Node senza dipendenze.
- Ogni altra dipendenza va chiesta con motivo e peso in KB gzip.

## 5. Dati statici dei bar

### 5.1 Import OSM (`scripts/osm-import/`)
1. Scarica `italy-latest.osm.pbf` da Geofabrik.
2. `osmium tags-filter` su nodi e aree (way chiuse e relation multipolygon) con `amenity` in `cafe`, `bar`, `pub`, `biergarten`, `nightclub` e sui nodi `place` in `city`, `town`. `osmium export` in GeoJSON-seq; le aree diventano un punto (centroide calcolato dallo script). Dei `cafe` lo script tiene solo quelli confermati da Roberto, elencati per chiave (v1.26, ADR 0059).
3. Lo script Node (nessuna dipendenza) produce `public/data/<DATA_VERSION>/`:
   - `v/<geohash5>.json` (D-11): `{ "c": [[cityId, "Milano"], ...], "v": [[key, name, kind, lat, lon, addr, ci], ...] }`.
     - `key`: `n123` / `w456` / `r789` (tipo e ID OSM). `kind`: 0 cafe, 1 bar, 2 pub, 3 biergarten, 4 nightclub. Coordinate a 5 decimali. `addr`: via e civico da `addr:*`, stringa vuota se assente. `ci`: indice in `c`, `-1` se nessuna città entro 15 km. `cityId`: ID del nodo OSM del `place` più vicino.
     - Bar senza `name` esclusi.
   - `places.json`: `[[cityId, name, lat, lon, nBars], ...]` ordinato per `nBars` decrescente, caricato al primo uso della ricerca.
   - `s/<prefisso>.json` (v1.3, ADR 0024): `[[key, name, lat, lon, cityId], ...]`, i bar con una parola del nome che inizia col prefisso di 2 caratteri (3 se il frammento supera 40 KB gzip); `s/index.json` elenca i prefissi divisi. Stessa normalizzazione del client (`src/shared/venue.ts`). Lo script fallisce se un frammento supera 40 KB gzip.
   - `bars.json` (v1.26, ADR 0059): `{ "<geohash5>": [key, ...] }`, le chiavi dei bar di ogni cella; lo legge solo il Worker, per non proporre ai motori di ricerca un bar sparito da OSM.
   - `LICENSE.txt`: database derivato da OpenStreetMap, ODbL 1.0, con attribuzione.
4. `DATA_VERSION` = data del PBF (`YYYYMMDD`, dal timestamp di replica del file).
5. Lo script **fallisce** se i file totali superano 15.000 (limite piattaforma 20.000) o se un file supera 1 MB. Un bar o una città che non valida (coordinate fuori dal riquadro Italia, nome > 120 caratteri) viene **saltato e scritto nel log** con chiave e motivo; lo script fallisce solo se le voci saltate sono più di 25 (v1.14, ADR 0043).
6. Un bar sparito da OSM sparisce dai file; i suoi prezzi restano in D1 come storico.

### 5.2 Licenza (ADR 0003)
I prezzi sono dati nostri collegati agli ID OSM e **non vengono mai scritti negli stessi file né nelle stesse proprietà dei dati OSM**, così restano fuori dallo share-alike secondo le linee guida OSMF sui database collettivi.

### 5.3 Consegna al deploy (D-03)
- Il job di deploy: ripristina dalla cache di Actions il PBF del giorno (chiave = `Last-Modified` di Geofabrik), altrimenti lo scarica; esegue l'import; scrive `public/data/<DATA_VERSION>/`; imposta la var `DATA_VERSION`; esegue `wrangler deploy`. Se l'import fallisce (file rotto, limiti superati, oltre 25 voci saltate), il deploy fallisce: nessun deploy con dati parziali.
- `public/data/` è in `.gitignore`. I file hanno `Cache-Control: public, max-age=31536000, immutable` via `public/_headers`.
- Sviluppo locale ed e2e: `init.sh` copia `tests/fixtures/data/` in `public/data/fixture/` con `DATA_VERSION=fixture`. Il fixture è un estratto reale (alcune celle di Milano centro) con il suo `LICENSE.txt`.

### 5.4 Flusso di lettura della mappa
- Sotto zoom 13: solo tessere e invito "Avvicinati o cerca una città".
- Da zoom 13: il client calcola le celle geohash5 visibili (al massimo 12; oltre, mostra l'invito ad avvicinarsi), scarica i file statici e chiama `GET /api/prices/:cell` per ciascuna. Le celle già scaricate restano in memoria per la visita.
- `GET /api/prices/:cell` legge `prices_current` per indice e `venues_user` della cella, restituisce array compatti (9.2), cache edge con Cache API per 60 s (inattiva su `workers.dev`). Obiettivo: < 2 ms di CPU per richiesta, misurato in M1.

## 6. Catalogo drink (`src/shared/catalog.ts`)

Dalla 1.6 un drink non ha formato né millilitri: un prezzo per bar, drink e fascia, e nessuna misura scritta in nessun punto dell'interfaccia o del codice. I limiti sono inclusivi, in euro; fuori limite → rifiuto con messaggio gentile.

| Codice | Nome | Limiti € |
|---|---|---|
| `beer_draft` | Birra media | 2,50–12 |
| `spritz` | Spritz | 2,50–15 |
| `negroni` | Negroni | 4–20 |
| `sbagliato` | Sbagliato | 4–20 |
| `gin_tonic` | Gin tonic | 4–20 |
| `gin_lemon` | Americano | 4–20 |
| `wine_glass` | Calice di vino | 2–15 |
| `alcohol_free` | Analcolico | 2–12 |
| `water` | Acqua | 0,50–6 |

Dalla 1.17 il drink con codice `gin_lemon` si chiama «Americano»: è cambiato solo il nome mostrato, il codice resta per non toccare D1, API e app native (ADR 0047).

Menu della mappa (v1.6): un solo pulsante «Scegli cosa bere» apre un elenco a caselle, una per drink, nell'ordine della tabella e con gli stessi nomi della griglia di "Aggiungi prezzo": ciò che si filtra si può inserire e viceversa. La scelta è multipla, resta almeno un drink spuntato (l'ultima casella non si toglie), il predefinito è la Birra media e la scelta resta in memoria per la visita. Con più drink la mappa mostra i bar che ne hanno almeno uno, ciascuno con il prezzo più basso tra i scelti (a parità, il più recente); il colore (D-12) è giudicato sulla mediana del drink di quel prezzo.

## 7. Funzionalità

Ogni funzionalità ha una verifica end-to-end nella sezione 18 (ID tra parentesi).

### 7.1 Mappa (schermata iniziale) — M1, M4
- Si apre sull'Italia. **"Vicino a me"** chiede la posizione e centra la mappa (zoom 15); senza permesso tutto funziona con la ricerca. La posizione resta sul dispositivo (14). Dalla 1.8 un pallino piccolo segna dove il telefono è stato trovato (D-33).
- **Mappa a tutto schermo** (v1.25): la mappa occupa l'intero schermo e ogni controllo ci sta sopra; niente di ciò che compare o sparisce la ridimensiona (M1-16).
- **Schede** (v1.25, D-39): i bar con un prezzo, dal più basso, da scorrere in basso, legate ai segnaposto; si usano anche con le frecce della tastiera.
- **Controlli in alto su una riga** (v1.18): «Cerca», menu dei drink, «Vicino a me» (il simbolo è uscito con la 1.25). «Cerca» è il testo visibile e «Cerca città o bar» il nome del pulsante; sotto i 420 px resta la sola icona.
- Menu **«Scegli cosa bere»** (sezione 6): un solo pulsante apre l'elenco a caselle dei drink; dalla 1.18 sul pulsante si legge solo il drink scelto (o i drink scelti), «Scegli cosa bere» è il nome accessibile. I segnaposto mostrano il prezzo più basso tra i drink scelti; i bar senza prezzo restano visibili e discreti. Clustering nativo.
- Colore rispetto alla mediana della cella (D-12), sempre con il valore scritto. Calcolato sul client dai dati della cella.
- Prezzi con `observed_on` oltre 90 giorni marcati "da confermare".
- **Pulsante centrale** (v1.13, D-37): all'apertura, finché la mappa è la foto ferma, al centro c'è «Clicca sulla mappa o cerca una città»; si tocca il pulsante o la mappa e la mappa parte; il messaggio «Avvicinati…» in alto compare dopo il primo tocco.
- **Mappa pronta** (v1.11, D-35): il file di MapLibre si scarica in anticipo nella tua visita, a pagina caricata, dopo il disegno dell'immagine principale e a telefono libero; la mappa vera parte comunque al primo gesto.
- Due tasti in basso, sempre su una sola riga (dalla 1.25 sopra la mappa): **"Aggiungi prezzo"** (primario) e "Aggiungi locale" (D-28). "Elenco" è un'icona sulla mappa, in alto a destra; dalla 1.11 di fronte a lei, in alto a sinistra, c'è il menu della lingua (D-36) e la riga di stato parte dopo di lui.
- **Copertura** (v1.3): "X bar su N qui hanno un prezzo" (un prezzo di almeno uno dei drink scelti; un bar vale una volta), dai dati già caricati. **Legenda** "↓ Affare · = Giusto · ↑ Salato" solo quando la zona ha i colori attivi (D-12).
- Attribuzioni sempre visibili, in una riga sola piccola nell'angolo in basso a destra (v1.8), con i link alti almeno 24 px (v1.13, WCAG 2.5.8, MG-01); in Fuori orario su fondo scuro con testo chiaro (v1.18).
- **Alternativa accessibile**: icona "Elenco" sulla mappa con la lista dei bar visibili (nome, prezzo del drink scelto, distanza se nota), navigabile da tastiera e screen reader; ogni voce apre la scheda bar. Dalla 1.9 i bar con «Gestore verificato» vengono per primi, con la spunta e «Sponsorizzato» (D-34); dalla 1.19 poi tutti dal prezzo più basso (il prezzo mostrato), i bar senza prezzo in fondo, a parità di prezzo per distanza se nota e poi per nome.

### 7.2 Scheda bar — M1 (lettura), M2 (azioni)
- Nome, indirizzo, tipo, città; prezzi per drink con data (solo giorno), numero di conferme, etichetta "HH" se happy hour; sezione "In verifica" per i prezzi in quarantena (D-10).
- Dalla 1.25 lo scontrino sale dal basso e si chiude anche trascinandolo verso il basso; sulla riga c'è «Confermo» (segno di spunta, 1 tocco) e «Modifica o segnala» apre le altre due azioni.
- Azioni per prezzo: **"Confermo"** (1 tocco), **"È cambiato"** (apre l'inserimento precompilato con bar, drink e fascia), **"Segnala un errore"** con motivi: Prezzo sbagliato (`wrong_price`), Bar chiuso definitivamente (`closed`), Bar inesistente (`not_exists`), Nome o indirizzo errato (`wrong_info`), Contenuto offensivo (`offensive`).
- Link "Indicazioni" in uscita: `geo:` su Android, Apple Maps su iOS, OpenStreetMap altrove; solo coordinate del bar.
- URL condivisibile `/bar/<key>?c=<cell>`.
- **Locale tolto** (v1.22, D-32, ADR 0055): titolo «Non c'è più», la frase «Questo locale non è più sulla mappa.» e «Cerca un altro locale», che riapre la ricerca (con il testo di prima se si veniva da lì); nella visita quel locale non torna tra i risultati.
- **Gestore verificato** (v1.9, D-34): accanto al nome la spunta con «Gestore verificato» e «Sponsorizzato»; sotto l'indirizzo e prima dei prezzi gli orari della settimana, un giorno per riga (fasce o «Chiuso»).

### 7.3 Aggiungi prezzo — M2
1. `Aggiungi prezzo`.
2. **Bar**: i 5 più vicini (D-16), calcolati sul dispositivo dai file statici già scaricati (se la zona non è ancora caricata, il client scarica le celle intorno al punto); oppure ricerca per nome tra i bar caricati. In fondo: i bar pending della cella (D-05) e "Non trovi il bar?".
3. **Drink**: griglia del catalogo, un tocco sceglie il drink (nessun formato da scegliere).
4. **Prezzo**: tastierino numerico (`inputmode="decimal"`), formato euro con virgola, interruttore "Happy hour", `Salva`. Dalla 1.19 il passo è compatto (domanda da 26 px, cifre da 32 px, campo alto 56 px) e su un telefono da 390×844 «Salva» si vede senza scorrere; nei passi di «Aggiungi prezzo» «Indietro» è la sola freccia e il nome del bar è un sottotitolo.
- Conteggio: dalla mappa, `Aggiungi prezzo` (1) → bar (2) → drink (3) → cifre → `Salva` (4).
- Nel passo Prezzo (v1.3): i **prezzi già visti in zona** per lo stesso drink, toccabili al posto delle cifre (dati della cella già caricati): dalla 1.20 il tocco mette le cifre nel campo e poi serve `Salva`; con almeno 5 prezzi la riga "In zona va da X a Y €, mediana Z €" e, dalla 1.25, il righello che segue le cifre mentre si scrivono.
- Dopo `Salva` (v1.20, ADR 0052): nessun riquadro. Il prezzo parte subito (D-15), il foglio si chiude e si apre la scheda del bar (dalla mappa con un passaggio di pagina: «Indietro» torna alla mappa), che mostra il prezzo appena il server risponde; «Prezzo salvato» è annunciato solo allo screen reader e il fuoco va sul nome del bar. Se il prezzo uguale c'era già, un banner di una riga che sparisce da solo: «Grazie, il prezzo inserito da te conferma il prezzo che era già presente.» Un prezzo in quarantena compare in «In verifica» con il motivo (D-10). Un altro drink dello stesso bar: «Aggiungi un prezzo qui» della scheda.
- Al primo contributo della visita: Turnstile e sessione (13.2), in modo trasparente se possibile.
- Errori annunciati con `aria-live`, nel passo Prezzo riaperto con le cifre ancora modificabili, con il motivo preciso (v1.20): quota del giorno raggiunta, troppi prezzi di fila, offline, servizio molto richiesto, verifica anti-robot non riuscita, prezzo segnalato e in controllo, prezzo fuori dai limiti del drink (con i limiti scritti).

### 7.4 Foto del listino (AI) — rimossa in 1.1
Rimossa con l'ADR 0018. Compenso: dopo `Salva`, "Aggiungi un altro drink qui" (stesso bar; dalla 1.20 è «Aggiungi un prezzo qui» della scheda che si apre dopo `Salva`, una richiesta per drink) e, in `/admin`, l'inserimento da listino (7.9).

### 7.5 Bar mancante — M3 (v1.1, ADR 0019)
- Dentro `Aggiungi prezzo`, passo "Bar": "Non trovi il bar?" → nome (2–80 caratteri) → tipo (bar, pub, locale serale) → pin sulla mappa (la posizione del bar, mai quella del dispositivo, arrotondata a 5 decimali, mappa a zoom ≥ 16) → conferma. Prima dell'invio il dispositivo mostra fino a 3 bar noti entro 150 m con nome simile. `POST /api/venues` → `venues_user` con stato `pending`; duplicato (nome normalizzato uguale entro 50 m da un bar OSM, proposto o approvato) → 409 con la chiave esistente.
- **Solo l'approvazione dell'admin rende pubblico un bar.** Nessuna approvazione automatica: né conferme, né prezzi inseriti. I pending compaiono solo nella scelta del bar (D-05, "Nuovo, da confermare"); i loro prezzi restano non pubblici, e fuori dalla mediana, finché il bar non è approvato. Tetto di 200 proposte in attesa.
- Approvato → `GET /api/prices/:cell` lo include con chiave `u<id>` e i prezzi diventano visibili; rifiutato → `removed`, resta come traccia 30 giorni e blocca lo stesso nome nello stesso punto.

### 7.6 Ricerca — M1, M4
- Città e paesi da `places.json` (D-08), confronto senza accenti e maiuscole, per prefisso e poi per sottostringa, al massimo 8 risultati ordinati per numero di bar.
- Bar per nome **in tutta Italia** (v1.3, D-30, ADR 0024): da 3 caratteri, frammento statico della prima parola significativa; ogni parola digitata è prefisso di una parola del nome; al massimo 8 bar insieme alle città; ordine: nome esatto, inizio del nome, distanza dal centro mappa o dalla posizione (solo se il permesso è già concesso, mai chiesto), alfabetico. La scelta porta la mappa a zoom 17 e apre la scheda; dalla 1.22 il bar sta al centro della parte di mappa sopra la scheda, i risultati dicono la distanza se la posizione è già concessa, una città scelta resta al centro della mappa con il suo nome scritto lì fino al primo gesto (ADR 0055). Dalla 1.23 il foglio della ricerca si apre dall'alto: casella in cima, primo risultato subito sotto e sempre visibile anche con la tastiera aperta, gli altri scorrendo verso il basso. Dalla 1.24 una parola di almeno 4 lettere trova anche con una lettera sbagliata, mancante o in più dalla terza in poi (bar e città), dopo i risultati esatti, e i bar nascosti dall'admin non compaiono (ADR 0056). Nessun risultato: "Non trovo questo locale" e "Non trovi il bar?" col nome già scritto. Limiti in D-32.
- Lista **"I più economici qui"** per il drink scelto nell'area visibile (prezzi attivi, al massimo 10, prezzo crescente, poi data più recente). M4.
- Nessuna ricerca lato server: nessun testo digitato lascia il dispositivo. Una sola richiesta per visita, `GET /api/venues/approved` (ADR 0025), porta l'elenco dei bar utente approvati e, dalla 1.24, le chiavi dei bar nascosti; per il resto zero richieste a `/api/*` e zero letture D1 per ricerca.

### 7.7 PWA — M4
- Manifest, icone, installabile. Service worker scritto a mano: precache della shell (HTML con il CSS dentro dalla 1.15, JS, font, icone) con nome versionato, nessuna cache di `/api/*` né di `/data/*` né delle tessere.
- Offline: la shell si apre e mostra "Sei offline: la mappa e i prezzi tornano con la connessione".
- Dopo un aggiornamento (v1.24, ADR 0056): se una pagina aperta prima non riesce a caricare un suo file, richiede la pagina e, se è cambiata, si ricarica da sola una volta; se è la stessa non si ricarica.
- Invito all'installazione solo dopo il secondo prezzo inserito (`beforeinstallprompt` dove disponibile; su iOS un suggerimento testuale una sola volta).

### 7.8 Pagine legali — M5
- `/privacy`: bozza da `PRIVACY-NOTES.md` (poi informativa iubenda, a cura di Roberto).
- `/regole`: cosa si inserisce, come si segnala, come un gestore chiede una correzione via email, servizio per maggiorenni.
- Link a entrambe nel piè di pagina della mappa e nella scheda bar.

### 7.9 Admin — M5
- `/admin` dietro Cloudflare Access (D-19): tre code con contatori e totale: **nuovi bar da confermare** (approva o rifiuta l'admin, mai in automatico; nome e tipo correggibili), **bar da cancellare da confermare** ("Elimina dalla mappa" o "Ignora"), **prezzi da rivedere** (`review` e `quarantined`); strumenti: ricerca e nascondi voci che non sono bar, aggiungi un bar, inserimento da listino con data di osservazione; metriche giornaliere (sezione 12); copertura per città = bar con almeno un prezzo attivo (D1) / bar totali (`places.json`).
- **Locali da agganciare (v1.21, D-38, ADR 0054):** sezione di `/admin`, caricata a richiesta, con i bar pubblici più aperti negli ultimi 30 o 90 giorni (`GET /api/admin/interest`): aperture, indicazioni, cercati per nome, da link o Google, stato (verificato, con prezzi, senza prezzi), filtri «Solo locali senza prezzi» e «Nascondi i gestori verificati». Ogni riga apre `/admin/locale/<chiave>?c=<cella>`, il report del locale da stampare o salvare in PDF: interesse degli ultimi 30 giorni contro i 30 prima e mese per mese (`GET /api/admin/venue/:key`), prezzi del locale con mediana e giudizio della zona (D-12) e posizione tra i prezzi della cella, posto nell'Elenco della cella con «Birra media» oggi e con «Gestore verificato», gestori verificati vicini, prezzi inseriti e confermati. Prezzi e posto sono calcolati dai dati pubblici della cella come fa la mappa.
- **Dashboard di copertura (v1.2, ADR 0022):** sezione in cima a `/admin`, calcolata **solo** quando si preme «Aggiorna» (nessun timer, polling o calcolo all'apertura); `GET /api/admin/coverage`, senza cache, con un minimo di 10 s tra due calcoli. «Bar con almeno un prezzo» = bar visibile sulla mappa con almeno un prezzo `active` (non contano quarantena, `review`, `removed`, bar utente non approvati, bar OSM nascosti). Mostra bar coperti, città coperte, prezzi pubblici, avanzamento verso il gate (Comune di Milano, 150 bar) e una tabella per città (bar con prezzo, bar totali da `places.json`, copertura, prezzi pubblici, ultimo inserimento); ogni bar ha una città: se il dato non la riporta (bar utente, bar OSM a più di 15 km da un luogo) il Worker usa il luogo più vicino di `places.json`; i bar utente approvati si sommano ai bar totali della loro città; la riga «Senza città» compare solo se la posizione di un bar è sconosciuta; toccando il nome di una città si apre l'elenco dei suoi locali con almeno un prezzo pubblico (nome, indirizzo, prezzi con data, link alla scheda), con un link secondario «Vedi sulla mappa». Costo: una scansione di `prices_current` (soglia 5.000 righe, avviso a 4.000 prezzi attivi).

### 7.10 Gestori verificati — MD (v1.9, ADR 0033)
- Sezione «Gestori verificati» in `/admin`, raggiungibile dall'intestazione della pagina e caricata a richiesta (come la dashboard di copertura).
- **Attiva:** l'admin cerca il bar (città e nome, oppure il link della scheda, come in «Trova un bar sulla mappa»), scrive gli orari (sette giorni da lunedì: «Chiuso» o fino a 2 fasce, la chiusura dopo mezzanotte è ammessa nell'ultima fascia; «Copia su tutti i giorni») e salva: `POST /api/admin/verified`. Il Worker ricava cella e nome dal file del bar o da `venues_user` (il client non è mai fonte di verità) e rifiuta un bar inesistente, nascosto o non approvato.
- **Elenco dei gestori verificati:** nome con link alla scheda, orari, aperture della scheda per giorno negli ultimi 30 giorni (12), «Modifica orari» e «Disattiva» (con conferma, `POST /api/admin/verified/remove`).
- Ogni salvataggio svuota la cella (ADR 0032): chi apre o ricarica la cella vede il cambio subito; chi l'ha già in memoria lo vede entro 60 s (cache del browser e della CDN, 5.4).
- In D1 nessun dato economico o personale: niente date di contratto o di pagamento, importi, contatti, documenti. Li tiene Roberto fuori dal progetto.

### 7.11 Lingua — ME (v1.11, ADR 0038)
- Menu a tendina «IT/EN» (bottone 48×48 px) in alto a sinistra sulla mappa; in `/privacy` e `/regole` nell'intestazione. Italiano all'apertura, sempre.
- Cambiando lingua si ridisegna la pagina senza ricaricarla: la mappa, la posizione e ciò che stai facendo restano. `html lang` segue la lingua; il titolo della pagina segue la lingua in `/privacy` e `/regole`, sulla mappa resta «Dove bevo» (nome di marca, uguale nelle due lingue).
- La scelta non è salvata (14): niente `localStorage`, niente cookie, niente richiesta al server. Il file inglese è un file a richiesta (15).
- Fuori dalla lingua scelta: `/admin`, messaggi d'errore dell'API, pagine per i motori di ricerca, manifest. Numeri, date, valuta e distanze restano `it-IT`.

## 8. Dati in D1

Nessuna tabella contiene dati personali. Migrazioni in `migrations/`, mai modificate dopo l'applicazione.

```sql
CREATE TABLE prices_current (            -- un prezzo valido per bar, drink, fascia (dalla 1.6, migrazione 0006: senza formato)
  venue_key TEXT NOT NULL, drink TEXT NOT NULL, hh INTEGER NOT NULL DEFAULT 0,
  cell TEXT NOT NULL, city INTEGER, price_cents INTEGER NOT NULL, observed_on TEXT NOT NULL,
  confirmations INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','quarantined','review','removed')),
  source TEXT NOT NULL CHECK (source IN ('manual','menu_photo')),
  PRIMARY KEY (venue_key, drink, hh)) WITHOUT ROWID;
CREATE INDEX pc_cell ON prices_current (cell, drink);

CREATE TABLE price_obs (                 -- storico, una riga per contributo
  id INTEGER PRIMARY KEY, venue_key TEXT NOT NULL, drink TEXT NOT NULL,
  hh INTEGER NOT NULL, price_cents INTEGER NOT NULL, observed_on TEXT NOT NULL,
  source TEXT NOT NULL CHECK (source IN ('manual','menu_photo')), status TEXT NOT NULL);
CREATE INDEX po_venue ON price_obs (venue_key, drink);

CREATE TABLE venues_user (id INTEGER PRIMARY KEY, name TEXT NOT NULL, kind INTEGER NOT NULL,
  lat REAL NOT NULL, lon REAL NOT NULL, cell TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('pending','approved','removed')),
  confirmations INTEGER NOT NULL DEFAULT 0);
CREATE INDEX vu_cell ON venues_user (cell, status);

CREATE TABLE reports (id INTEGER PRIMARY KEY, venue_key TEXT NOT NULL, drink TEXT, hh INTEGER,
  reason TEXT NOT NULL CHECK (reason IN ('wrong_price','closed','not_exists','wrong_info','offensive')), day TEXT NOT NULL);
CREATE TABLE dedup (k TEXT PRIMARY KEY, day TEXT NOT NULL) WITHOUT ROWID;   -- conferme, segnalazioni, token monouso
CREATE TABLE counters (k TEXT NOT NULL, day TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (k, day)) WITHOUT ROWID;
-- ai_usage: eliminata dalla migrazione 0004 (v1.1). Il valore 'menu_photo' di source resta ammesso dallo schema (migrazioni già applicate) ma l'API non lo accetta.
CREATE TABLE metrics_daily (day TEXT NOT NULL, event TEXT NOT NULL, prop TEXT NOT NULL, n INTEGER NOT NULL,
  PRIMARY KEY (day, event, prop)) WITHOUT ROWID;

CREATE TABLE venues_verified (           -- v1.9, migrazione 0008 (D-34): riga presente = gestore verificato
  venue_key TEXT PRIMARY KEY, cell TEXT NOT NULL, name TEXT NOT NULL,
  hours TEXT NOT NULL) WITHOUT ROWID;      -- orari: JSON di 7 giorni validato con zod (src/shared/hours.ts)
CREATE INDEX vv_cell ON venues_verified (cell);

CREATE TABLE venue_daily (               -- v1.21, migrazione 0019 (D-38): solo somme per bar e giorno
  day TEXT NOT NULL, venue_key TEXT NOT NULL, cell TEXT NOT NULL,
  views INTEGER NOT NULL DEFAULT 0, directions INTEGER NOT NULL DEFAULT 0,
  from_search INTEGER NOT NULL DEFAULT 0, from_link INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, venue_key)) WITHOUT ROWID;
```

- **Scrittura di un prezzo:** per un bar OSM il Worker legge il file della cella indicata dal client dal binding `ASSETS` e verifica che il bar ci sia, ricavandone cella e città (il client non è mai fonte di verità); per un bar `u<id>` legge `venues_user`. Poi `INSERT` in `price_obs` e upsert in `prices_current` nella stessa `batch()`.
- **Chiavi di `dedup` e `counters`:** `HMAC(HASH_KEY, giorno ‖ tipo ‖ sid o IP ‖ bersaglio)` in esadecimale troncato a 32 caratteri. Nessun ID di sessione o IP in chiaro.
- **Stima delle quote D1** (ADR in M1): un contributo ≈ 6 righe scritte (righe più indici), una cella letta = righe restituite. Con 1.000 utenti attivi al giorno: < 1% delle letture e < 5% delle scritture gratuite. Da misurare in M1.
- **Cron giornaliero** (uno per ambiente): elimina `counters` e `dedup` con `day` più vecchio di 2 giorni e, dalla 1.21, `venue_daily` più vecchio di 400 giorni.

## 9. API

### 9.1 Regole comuni
- JSON; errori `{ "error": { "code", "message" } }` con `message` in italiano, mai dettagli interni. Codici: `bad_request` 400, `unauthorized` 401, `forbidden` 403, `not_found` 404, `conflict` 409, `payload_too_large` 413, `unsupported_media_type` 415, `rate_limited` 429 (con `Retry-After`), `busy` 503, `internal` 500.
- Tutte le POST: controllo `Origin` uguale all'origine del servizio (assente o diverso → 403).
- Sessione (401 se assente o non valida): richiesta da tutte le POST tranne `/api/session` e `/api/events`.
- `Content-Type` (415 se diverso): `application/json` per tutte le POST tranne `/api/events` (D-06).
- Body JSON ≤ 16 KB, letto con limite anche senza `Content-Length`.
- Ogni ingresso validato con zod (`strict`, niente campi extra).
- Nessun CORS: nessun header `Access-Control-*`.

### 9.2 Rotte

| Metodo e percorso | Scopo | Protezioni specifiche |
|---|---|---|
| `POST /api/session` | `{ token }` Turnstile → cookie `__Host-sid` | siteverify senza IP, controllo `hostname` e `action`, rate limit |
| `GET /api/prices/:cell` | Prezzi della cella e bar utente | geohash5 validato `^[0-9b-hjkmnp-z]{5}$`, cache edge 60 s |
| `GET /api/venues/:key/prices` | Prezzi correnti e storico di un bar (D-26) | chiave validata, rate limit |
| `POST /api/prices` | 1–80 prezzi per **un** bar | sessione, quote, catalogo e limiti, anti-frode |
| `POST /api/prices/confirm` | Conferma di un prezzo | una per sessione per prezzo, quota |
| `POST /api/reports` | Segnalazione | una per sessione per prezzo o bar |
| `POST /api/venues` | Bar mancante | quota, nome 2–80, coordinate in Italia |
| `POST /api/venues/confirm` | Conferma di un bar pending | una per sessione per bar |
| `POST /api/events` | Contatori anonimi (un `sendBeacon` per visita) | D-06 |
| `GET /api/health` | `{ status: "ok", version, data_version }` | nessun dato sensibile |
| `GET /api/admin/*`, `POST /api/admin/*` | Revisione, metriche, budget | JWT Cloudflare Access (D-19) |

Formati compatti (tipi in `src/shared/api-types.ts`):
- `GET /api/prices/:cell` → `{ "p": [[key, drink, hh, price_cents, observed_on, confirmations, q]], "u": [[key, name, kind, lat, lon]], "pend": [[key, name, kind, lat, lon, confirmations]] }` con `q` = 1 se in quarantena. Prezzi `review` e `removed` esclusi. Dalla 1.9 anche `"g": [key]`, le chiavi dei bar della cella con «Gestore verificato» e pubblici (D-34).
- `GET /api/venues/:key/prices` → `{ "p": [...], "h": [...] }` (D-26); dalla 1.9 anche `"o"`, gli orari, se il bar ha «Gestore verificato»: 7 giorni da lunedì, ognuno `[]` (chiuso) o fino a 2 fasce `["HH:MM", "HH:MM"]`.
- `GET /api/venues/approved` → `{ "v": [[key, name, kind, lat, lon]], "h": [key] }`: i bar utente approvati e, dalla 1.24, le chiavi dei bar OSM nascosti dall'admin (al massimo 5.000), che la ricerca scarta.
- `POST /api/prices` ← `{ "venue": "n123", "cell": "u0nd9", "source": "manual", "items": [{ "drink", "hh", "price_cents" }] }`. `observed_on` lo decide il server. Risposta `{ "results": [{ "status": "active" | "quarantined" | "confirmed" | "rejected", "code"? }] }`.

## 10. AI: lettura dei listini — rimosso in 1.1
Rimossa con l'ADR 0018: il progetto non usa modelli linguistici. Il codice è recuperabile dal tag `pre-ai-removal`.

## 11. Qualità dei dati e anti-frode (`docs/data-quality.md`)

- Fuori dai limiti del catalogo → rifiuto con messaggio gentile ("Ci sembra un prezzo insolito per uno spritz: controlla le cifre").
- Oltre ±50% dalla mediana della cella per quel drink e fascia (con almeno 5 prezzi attivi) → `quarantined` (D-10).
- Stesso bar, drink, fascia e prezzo nello stesso giorno → diventa una conferma (della sessione, se non ha già confermato).
- Nuovo prezzo diverso su una chiave esistente → sostituisce il corrente (`confirmations` = 0) e resta nello storico.
- Più di 3 segnalazioni distinte su un prezzo → `review`, esce dalla mappa e dalla scheda finché Roberto non decide.
- Pagina `/admin` per revisione e metriche (7.9).

## 12. Misurazione dei gate (senza tracciamento)

Obiettivi: bar con almeno un prezzo valido per città, prezzi al giorno per fonte, quota di visite con contributo, ritorno entro 30 giorni.
- `localStorage` conserva solo la data del primo uso e il numero di prezzi inseriti (servono anche all'invito PWA).
- Eventi ammessi: `app_open`, `price_added`, `price_confirmed`, `venue_viewed` e, dalla 1.21, `directions`. Proprietà ammesse: `day_bucket` (`0`, `1-7`, `8-30`, `30+`), `source`, `drink`, `city`; dalla 1.21 `venue` e `cell` (il bar, non chi guarda) su `venue_viewed` e `directions` per ogni bar pubblico e `from` (`search` o `link`) su `venue_viewed`: il Worker li somma in `venue_daily` solo per un bar pubblico di quella cella, una volta per indirizzo, bar, tipo e giorno, e non li scrive mai in `metrics_daily` (D-38); fino alla 1.20 `venue` valeva solo per i gestori verificati (D-34). Il Worker incrementa solo `metrics_daily`; inoltre, per ogni beacon che contiene almeno un `price_added`, incrementa `(day, 'visit_contributed', '-')` per stimare la quota di visite con contributo.
- Il client accumula gli eventi della visita e li invia in un unico `sendBeacon` su `visibilitychange` → `hidden`.
- `/admin` mostra la copertura per città: bar con prezzo (D1) diviso bar totali (`places.json`).

## 13. Sicurezza (`SECURITY.md`)

Prima di M2: modello di minaccia **STRIDE** (asset: chiave API, budget, privacy, integrità dei prezzi, reputazione dei locali; attori: bot, spammer di prezzi, concorrenti, prompt injection nelle foto, XSS). Standard: **OWASP ASVS 5.0 livello 1** in `docs/security/asvs-l1.md` (requisito, stato, test) e **OWASP Top 10 LLM 2025** voci LLM01, 02, 05, 07, 09, 10.

### 13.1 Header
Impostati dal Worker per le API e per le pagine (con il nonce, ADR 0045) e da `public/_headers` per i file:
- `Content-Security-Policy` (dalla 1.15, ADR 0045): `default-src 'self'; script-src <S>; style-src <Y>; img-src 'self' data: blob:; connect-src 'self' https://tiles.openfreemap.org; worker-src 'self'; frame-src https://challenges.cloudflare.com; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests; require-trusted-types-for 'script'`. Per **API e file** `<S>` = `'self' https://challenges.cloudflare.com` e `<Y>` = `'self'`. Per **ogni pagina HTML** il Worker genera un nonce nuovo a ogni richiesta, lo mette su ogni `<script>`, `<style>` e `<link rel="modulepreload">` di `index.html` (dalla 1.16 prima di aggiungere i tag per i motori di ricerca, che restano senza nonce) e usa `<S>` = `'nonce-N' 'strict-dynamic' 'self' https://challenges.cloudflare.com` e `<Y>` = `'self' 'nonce-N'`; senza `'unsafe-inline'`; tolti ETag, Last-Modified e Content-Length della pagina. Trusted Types: una sola regola `default` (`src/app/lib/trusted-types.ts`) accetta come URL di script solo `/assets/*`, `/sw.js` e lo script di Turnstile e non permette di creare HTML né testo di script. Un test e2e fallisce su qualunque violazione CSP in console.
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` (dalla 1.15 il `preload` è nell'header; l'invio a hstspreload.org lo decide Roberto dopo aver verificato il dominio e i sottodomini) · `X-Content-Type-Options: nosniff` · `Referrer-Policy: strict-origin-when-cross-origin` · `Permissions-Policy: camera=(), microphone=(), geolocation=(self), payment=(), usb=()` · `Cross-Origin-Opener-Policy: same-origin` · `Cross-Origin-Resource-Policy: same-origin`.

### 13.2 Sessione anonima
Al primo contributo il client carica Turnstile, ottiene il token, chiama `POST /api/session`. Il Worker verifica con siteverify (senza inviare l'IP; controlla `success`, `hostname`, `action`) e rilascia `__Host-sid` = `base64url(id casuale 128 bit ‖ scadenza)` + firma HMAC-SHA256 (`SESSION_HMAC_KEY`), `HttpOnly; Secure; SameSite=Strict; Path=/`, 30 minuti. Confronto della firma a tempo costante. Scaduta la sessione, il client ripete Turnstile al contributo successivo. È un cookie tecnico: nessun banner.

### 13.3 Rate limit e quote
- Binding Rate Limiting di Workers (periodi 10 o 60 s) con chiave HMAC dell'IP, per i picchi (D-22).
- Quote giornaliere in `counters`, per sessione **e** per IP (entrambi HMAC con sale del giorno): 30 prezzi manuali, 50 conferme, 5 bar nuovi, 20 segnalazioni. Valori in configurazione. In più un tetto globale di 200 bar proposti in attesa (v1.1).

### 13.4 Contenuti degli utenti
Nessun testo degli utenti è trattato come HTML: Preact rende solo testo, vietato `dangerouslySetInnerHTML`. I nomi dei bar proposti sono validati (NFC, 2–80 caratteri, senza caratteri di controllo, URL, email o numeri di telefono).

### 13.5 Nessuna AI (v1.1)
L'app non usa modelli linguistici (ADR 0018): nessuna chiave API, nessun tetto di spesa, nessuna voce OWASP LLM applicabile; ogni voce LLM è marcata "non applicabile, nessun LLM".

### 13.6 Segreti
`TURNSTILE_SECRET`, `SESSION_HMAC_KEY`, `HASH_KEY` solo come secret di Wrangler, impostati da Roberto o dalla CI. `.dev.vars.example` senza valori. Scansione segreti in CI (secret scanning di GitHub più gitleaks sul diff).

### 13.7 Supply chain e CI
Lockfile, versioni esatte, `npm ci`, `npm audit --audit-level=high`, Dependabot per npm e Actions. Nessuno script da CDN tranne Turnstile. Actions di terzi fissate al commit SHA; `permissions: contents: read` di default; niente `pull_request_target`.

### 13.8 Log e varie
Log strutturati scritti da noi: solo codice errore, rotta (senza parametri), durata. Mai body, immagini, IP, celle, prezzi collegati a sessioni. Nessun CORS. `/.well-known/security.txt` (RFC 9116) e `robots.txt`; ogni altro percorso sotto `/.well-known/` risponde 404 in testo semplice (1.15), mai la pagina dell'app.

### 13.9 Test di sicurezza (`tests/security`)
Header presenti e CSP senza violazioni · 401 senza sessione · token Turnstile riusato rifiutato · 403 su `Origin` estraneo o assente · 413 e 415 sugli upload · 429 oltre le quote · 503 a tetto raggiunto, anche con 20 richieste concorrenti · output del modello con HTML reso come testo · prezzo fuori limite rifiutato · prezzo anomalo in quarantena · bar inesistente rifiutato · token di estrazione riusato o superato rifiutato · nessun segreto nel bundle · nessun EXIF nell'immagine inviata · nessuna coordinata dell'utente nelle richieste di rete (e2e).

## 14. Privacy (GDPR) — riflessa in `PRIVACY-NOTES.md`

- **Posizione:** usata solo sul dispositivo. Al server e alla CDN arrivano solo richieste di celle geohash5 (~5 km), che indicano dove si guarda la mappa, non dove si è. Mai coordinate, mai salvate, mai nei log. Le coordinate dei bar nuovi sono quelle toccate sulla mappa, non la posizione dell'utente.
- **Ricerca per nome** (v1.3): al CDN arriva il nome del frammento, cioè i primi 2 o 3 caratteri di una parola digitata, mai la posizione; la ricerca non chiede il permesso di posizione.
- **Lingua** (v1.11): la scelta italiano/inglese resta solo in memoria finché la pagina è aperta; non è scritta sul dispositivo e non arriva al server.
- **Gestori verificati** (v1.9): in D1 solo chiave, cella, nome del bar e orari; nessun dato del gestore. Le aperture della scheda di un bar verificato sono un conteggio per giorno, senza legame con le persone (12).
- **Interesse per ogni locale** (v1.21, D-38): per bar e giorno solo somme (aperture, di cui da ricerca e da link, tocchi su «Indicazioni»); nessun IP, sessione, posizione o testo cercato; il legame tra un indirizzo e un bar esiste solo in `dedup` (HMAC a sale giornaliero, cancellato entro 48 ore) per contarlo una volta al giorno; `/privacy` lo dice.
- **Contributi:** bar, drink, prezzo e **solo la data**. Nessun autore pubblico, nessun ID di sessione salvato con il prezzo. Il legame tra contributi della stessa sessione esiste solo in `counters` e `dedup` con sale giornaliero, cancellati entro 48 ore.
- **Foto:** l'app non invia né conserva foto.
- **Sub-responsabili:** Cloudflare (hosting, Turnstile, Access), OpenFreeMap (riceve dal browser le richieste delle tessere), GitHub (codice, nessun dato utente).
- Nessun dato di minori; servizio dichiarato per maggiorenni.

## 15. UX, accessibilità e performance

**Principi:** una schermata, un'azione primaria, default intelligenti, nessun vicolo cieco, italiano semplice. Uso con una mano e poca luce: target ≥ 48×48 px (dalla 1.18, sulla mappa, il bersaglio è la scatola di 48 px e il disegno del controllo è alto 40 px), contrasto alto, tema chiaro e scuro, `prefers-reduced-motion`. Annunci `aria-live` per caricamenti ed errori; test con axe. Tutti i testi per l'utente in `src/app/i18n/it.ts` (italiano) e, dalla 1.11, `src/app/i18n/en.ts` (inglese, solo la parte pubblica; l'admin è solo italiano).

**Aspetto e movimento (v1.25, ADR 0058):** ombra dura (`shadow-stampa`) solo su tasto principale e prezzi «Affare»; ombra morbida (`shadow-float`) sugli altri controlli della mappa; campi con bordo `ink` 2 px. L'anello di focus è sui comandi, non sui titoli messi a fuoco dal codice. Il movimento spiega un passaggio (scontrino che sale, prezzo appena salvato, righello), solo CSS e Web Animations API, spento da `prefers-reduced-motion`. Le regole valgono per il sito (`src/app/styles/site.css`); le app native tengono il loro aspetto.

**Budget bloccanti in CI (profilo mobile):** shell iniziale ≤ 50 KB gzip esclusa MapLibre · LCP ≤ 2,5 s · INP ≤ 200 ms · CLS ≤ 0,05 · font ≤ 70 KB in tutto (v1.3) · Lighthouse ≥ 90 Performance e ≥ 95 Accessibility, Best Practices, SEO.

### 15.1 Design system con UI UX Pro Max
1. La skill è installata (plugin `ui-ux-pro-max`); Python 3.13 presente.
2. In M0:
   ```
   python <percorso skill>/scripts/search.py "app mobile mappa prezzi birre e cocktail nei bar, nightlife italiana, community, uso rapido con una mano al bancone" --design-system -p "Dove bevo" --persist -f markdown
   ```
   poi override `--page` per mappa, scheda bar, aggiungi prezzo, ricerca. Output in `design-system/`.
3. Il design system va mostrato a Roberto e approvato prima di M1.
4. **Dalla v1.3** l'identità visiva arriva da `docs/brand/` (ADR 0023) e `design-system/` ne è la sintesi; la skill resta la fonte delle regole UX e della checklist. `MASTER.md` vale ovunque, il file di pagina prevale; linee guida React (compatibili con Preact); token in custom properties; **font self-hosted**, al massimo 2 file woff2; stile OpenFreeMap coerente con la palette. In conflitto prevalgono vincoli, sicurezza, accessibilità, poi la skill.
5. A ogni milestone con interfaccia: checklist pre-consegna della skill con esito riportato in PROGRESS, screenshot Playwright a 390×844.

## 16. CI/CD

- **PR:** lint, typecheck, unit, e2e (Chromium e WebKit, viewport 390×844, geolocalizzazione simulata, dati fixture), sicurezza, Lighthouse CI, `npm audit`, scansione segreti, guardia della feature list (D-21).
- **Merge su `main`** → import OSM (5.3), migrazioni D1 su staging, deploy in **staging**, smoke test (`/api/health`, una cella, header).
- **Produzione (1.10, ADR 0036):** l'ambiente `staging` è il sito vivo; il tag `v0.x.y` segna sul `main` con CI verde la versione rilasciata, senza un secondo deploy. Con un ambiente `production` separato (decisione futura di Roberto) il deploy tornerebbe a partire solo da un tag `v0.x.y`, con l'approvazione dell'environment GitHub, e le migrazioni passerebbero prima da staging.
- Rollback (`wrangler rollback` alla versione precedente) documentato in `docs/runbook-rollback.md` e provato su `staging` (l'ambiente vivo) prima del tag `v0.1.0`.
- Deploy, segreti e scritture sul D1 remoto: solo Roberto o la CI, mai Claude Code.

## 17. Struttura del repository

```
/
├── CLAUDE.md · init.sh · README.md · SECURITY.md · PRIVACY-NOTES.md · CHANGELOG.md · .dev.vars.example
├── .claude/          settings.json, hooks/, agents/, claude-security-guidance.md
├── .github/          workflows/, dependabot.yml
├── docs/             BRIEF, SPEC, PROGRESS, feature_list.json, adr/, security/asvs-l1.md, data-quality.md, runbook-rollback.md
├── design-system/    generato da UI UX Pro Max
├── scripts/osm-import/  scripts/check-feature-list.mjs
├── src/shared/       config.ts, catalog.ts, geohash.ts, api-types.ts
├── src/worker/       index.ts (Hono), routes/, lib/ (session, quota, db, access)
├── src/app/          views/, components/, lib/ (map, image, api, events), i18n/ (it.ts, en.ts, lang.ts), styles/, sw.ts
├── migrations/
├── public/           manifest, icone, font, _headers, robots.txt, .well-known/security.txt, data/ (generata, fuori da git)
└── tests/            unit, e2e, security, fixtures/data
```

## 18. Funzionalità e verifiche (copiate in `docs/feature_list.json`)

Le verifiche "e2e" sono test Playwright a 390×844 su Chromium e WebKit con dati fixture; "unit" sono Vitest (Worker con `@cloudflare/vitest-pool-workers`); "sec" sono test in `tests/security`. Una funzionalità è `passes: true` solo con output dei test, comandi con risultato e, se tocca l'interfaccia, screenshot confrontati col design system.

### M0
| ID | Funzionalità | Verifica |
|---|---|---|
| M0-01 | Tooling: lint, typecheck, test, format con le sole dipendenze consentite | `npm ci && npm run lint && npm run typecheck && npm run test` escono con 0; `package.json` contiene solo dipendenze della sezione 4.1 a versione esatta |
| M0-02 | Worker con static assets, fallback SPA e `/api/health` | e2e: `GET /` e `GET /bar/n1` restituiscono la shell; `GET /api/health` → 200 `{status:"ok",version,data_version}`; `GET /api/nonesiste` → 404 JSON `not_found` |
| M0-03 | Header di sicurezza su asset e API | sec: per `/`, un asset JS e `/api/health` tutti gli header di 13.1 sono presenti con i valori esatti; nessun header `Access-Control-*` |
| M0-04 | CSP senza violazioni | e2e: apertura della shell e della mappa senza messaggi CSP in console |
| M0-05 | Pipeline CI su PR | una PR di prova esegue tutti i job della sezione 16 e fallisce se uno fallisce (prova: PR con errore di lint volutamente rossa, poi verde) |
| M0-06 | Guardia della feature list | `node scripts/check-feature-list.mjs` passa con un cambio di `passes` e fallisce se si modifica `descrizione` o `verifica` o si rimuove una voce (test unit con i tre casi) |
| M0-07 | Deploy in staging da `main` con smoke test | dopo il merge il job di deploy è verde; `curl https://<staging>/api/health` → 200 con `data_version` dell'import |
| M0-08 | Supply chain | `npm audit --audit-level=high` verde in CI; Dependabot attivo per npm e Actions; tutte le Actions di terzi fissate a SHA; nessun `pull_request_target` (grep in CI) |
| M0-09 | Scansione segreti | gitleaks in CI fallisce su un segreto di prova in un branch di test; `.dev.vars.example` senza valori |
| M0-10 | Design system approvato | `design-system/MASTER.md` e override di pagina presenti; token in `src/app/styles/tokens.css`; font ≤ 2 woff2 self-hosted; approvazione di Roberto registrata in PROGRESS |
| M0-11 | Rate Limiting binding verificato | ADR con esito della verifica sul piano gratuito (D-22) |

### M1
| ID | Funzionalità | Verifica |
|---|---|---|
| M1-01 | Encoder geohash | unit: vettori noti (es. 45.4642, 9.19 → `u0nd9` a 5 caratteri), bordi ±90/±180, calcolo delle celle visibili ≤ 12 |
| M1-02 | Import OSM in file statici | unit dello script su un PBF di test: formato D-11, `key` corrette, centroidi delle aree, `places.json` solo city/town, `LICENSE.txt` presente; lo script fallisce oltre 15.000 file o con un file > 1 MB |
| M1-03 | Import completo in CI | log del job: numero di bar e file, tutti i file ≤ 1 MB, totale ≤ 15.000, durata |
| M1-04 | Cache immutabile dei dati | e2e/sec: `/data/<DATA_VERSION>/v/<cell>.json` ha `Cache-Control: public, max-age=31536000, immutable` |
| M1-05 | ADR licenza e quote D1 | `docs/adr/` contiene licenza ODbL (separazione prezzi) e stima quote con misure reali |
| M1-06 | Mappa iniziale sull'Italia con attribuzioni | e2e: all'apertura la mappa mostra l'Italia; attribuzioni OpenFreeMap, OpenMapTiles, OpenStreetMap visibili; screenshot 390×844 |
| M1-07 | Invito sotto zoom 13 e caricamento celle da zoom 13 | e2e: a zoom 12 nessuna richiesta `/api/prices` e invito visibile (dopo il primo tocco: prima, al centro c'è il pulsante di D-37); a zoom 14 su Milano richieste per ≤ 12 celle e segnaposto visibili |
| M1-08 | `GET /api/prices/:cell` | unit: formato compatto 9.2, `review`/`removed` esclusi, cella non valida → 400; misura CPU < 2 ms riportata in PROGRESS |
| M1-09 | Menu dei drink | e2e: nel menu «Scegli cosa bere» scegliendo "Spritz" i segnaposto mostrano il prezzo dello spritz; bar senza prezzo restano visibili e discreti |
| M1-10 | "Vicino a me" | e2e con geolocalizzazione simulata: la mappa si centra sulla posizione; con permesso negato appare l'invito alla ricerca e tutto resta usabile |
| M1-11 | Ricerca città | e2e: cerco "milano" → primo risultato Milano → la mappa si sposta e carica le celle |
| M1-12 | Scheda bar in lettura | e2e: apro un bar con prezzi fixture: nome, indirizzo, tipo, prezzi con data, conferme, link "Indicazioni"; URL `/bar/<key>` funziona anche ricaricando |
| M1-13 | Elenco accessibile dei bar visibili | e2e: l'icona "Elenco" (sulla mappa, non nella barra) mostra i bar visibili; navigazione solo da tastiera fino all'apertura di una scheda; axe senza violazioni |
| M1-14 | Nessuna coordinata dell'utente in rete | e2e con posizione simulata: nessuna richiesta (URL, header, body) contiene le coordinate simulate né loro arrotondamenti a 2+ decimali |
| M1-15 | Storico di un bar | unit: `GET /api/venues/:key/prices` restituisce correnti e ≤ 10 osservazioni per drink, solo data |
| M1-16 | La mappa non cambia mai altezza né si muove da sola | e2e Chromium e WebKit 390×844: l'altezza della mappa e della barra è identica con Birra, Spritz e Negroni scelti nel menu dei drink (zona con e senza prezzi); a ogni zoom da 13 in su (con Spritz e Negroni) nessun ridimensionamento della mappa durante lo zoom e, a riposo, nessun ridimensionamento né cambio di centro o zoom per 2 s; il test fallisce sul codice con la barra che cambia altezza; (SPEC 1.25) la mappa è alta quanto lo schermo e l'arrivo o la scomparsa delle schede non la ridimensiona né la muove |

### M2
| ID | Funzionalità | Verifica |
|---|---|---|
| M2-01 | STRIDE in `SECURITY.md` | documento con asset, attori, minacce e contromisure mappate ai test |
| M2-02 | Turnstile caricato solo al primo contributo | e2e: nessuna richiesta a `challenges.cloudflare.com` finché non si salva un prezzo |
| M2-03 | Sessione anonima | unit/sec: `POST /api/session` con token valido → cookie `__Host-sid` con attributi esatti e 30 min; token riusato → 403; firma alterata o scaduta → 401 |
| M2-04 | Controlli comuni delle POST | sec: 401 senza sessione, 403 con `Origin` estraneo o assente, 415 senza JSON, 413 oltre 16 KB, 400 con campi extra |
| M2-05 | Inserimento in 4 tocchi più le cifre | e2e: dalla mappa `Aggiungi prezzo` → primo bar proposto → Spritz → "7,50" → `Salva`: esattamente 4 tocchi; subito dopo `Salva` si apre la scheda del bar e il prezzo compare appena il server risponde (SPEC 1.20) |
| M2-06 | Annulla senza scritture | e2e (SPEC 1.20, l'Annulla non c'è più): dopo `Salva` nessun pulsante «Annulla» né barra di avanzamento e la `POST /api/prices` parte subito con `keepalive`, così chiudere l'app subito dopo non perde il prezzo; un errore riapre il passo Prezzo con le cifre ancora modificabili e il motivo (quota del giorno, troppi prezzi di fila, offline, servizio occupato, verifica anti-robot, prezzo in controllo, fuori limite) |
| M2-07 | Bar proposti per vicinanza | e2e: con posizione simulata i 5 bar proposti sono i più vicini secondo i dati fixture; senza posizione, i più vicini al centro mappa |
| M2-08 | Validazione prezzo e bar | sec: prezzo fuori limite → `rejected` con messaggio; bar inesistente nella cella → 400; drink fuori catalogo (anche prosecco, bibita, bottiglia) o campo `size_ml` → 400 |
| M2-09 | Quarantena anti-frode | sec: con 5 prezzi attivi a ~5 €, un prezzo a 9 € → `quarantined`, non in mappa, presente in "In verifica"; conferma da altra sessione → `active` |
| M2-10 | Stesso prezzo stesso giorno = conferma | unit: secondo inserimento identico da altra sessione → `confirmed`, `confirmations` +1, nessuna nuova riga corrente |
| M2-11 | "Confermo" in 1 tocco | e2e: un tocco su "Confermo" incrementa il contatore; secondo tocco della stessa sessione non incrementa |
| M2-12 | "È cambiato" precompilato | e2e: apre l'inserimento con bar, drink e fascia già scelti; basta cifre e `Salva` |
| M2-13 | Segnalazioni | e2e/unit: motivi chiusi; una per sessione per prezzo; alla quarta distinta il prezzo passa in `review` e sparisce |
| M2-14 | Quote e rate limit | sec: 31° prezzo manuale della giornata → 429 con `Retry-After`; stesso limite per IP con sessioni diverse |
| M2-15 | Pulizia giornaliera | unit: lo scheduled handler elimina `counters` e `dedup` più vecchi di 2 giorni e lascia gli altri |
| M2-16 | Nessun dato personale salvato | unit: dopo un flusso completo nessuna tabella contiene sid, IP o loro hash fuori da `counters`/`dedup` |

### M3
| ID | Funzionalità | Verifica |
|---|---|---|
| M3-11 | Proposta di un bar mancante | e2e Chromium e WebKit 390×844: `Aggiungi prezzo` → "Non trovi il bar?" → nome → tipo → pin sulla mappa → `Invia`, con tocchi e tempo contati; messaggio "Grazie: Roberto controlla che esista e poi compare sulla mappa"; prima dell'invio, fino a 3 bar noti entro 150 m con nome simile ("È uno di questi?") |
| M3-12 | Validazione, duplicati e abusi delle proposte | sec/unit: nome con URL, email, telefono o caratteri di controllo → 400; nome con HTML reso come testo; stesso nome normalizzato entro 50 m da un bar OSM, proposto o approvato → 409 con la chiave esistente; sesta proposta del giorno → 429; oltre 200 in attesa → risposta gentile; coordinate fuori dall'Italia → 400 |
| M3-13 | Un bar proposto è pubblico solo se lo approva l'admin | unit/e2e: un bar `pending` e i suoi prezzi non compaiono sulla mappa né tra i prezzi della cella, né nella sua scheda; compare solo nella scelta del bar con "Nuovo, da confermare"; conferme e prezzi non lo approvano mai e non muovono la mediana; dopo l'approvazione bar e prezzi sono pubblici; dopo il rifiuto no |
| M3-14 | Pannello admin a tre code | e2e con JWT di test: tre code con contatori e badge (nuovi bar, bar da cancellare, prezzi da rivedere); Approva/Rifiuta un bar; "Togli dalla mappa" nasconde un bar OSM ed elimina un bar utente approvato; "Tieni" archivia le segnalazioni; nessuna cancellazione senza azione dell'admin; axe senza violazioni |
| M3-15 | "Vicino a me" diagnosticabile | e2e Chromium e WebKit: permesso concesso, negato e timeout danno messaggi distinti e il focus passa alla ricerca; un solo modulo `locate()` per il pulsante e per `Aggiungi prezzo`; la posizione non compare nelle richieste di rete. La prova su iPhone e Android è di Roberto |
| M3-16 | Aggiungi un altro drink qui | e2e (SPEC 1.20): dopo `Salva` si apre la scheda del bar, il cui «Aggiungi un prezzo qui» apre l'inserimento con il bar già scelto (direttamente ai drink); nessun messaggio «Aggiungi un altro drink qui»; ogni drink parte con la sua `POST /api/prices` e le quote e le righe D1 per prezzo non cambiano (M3-20) |
| M3-17 | Inserimento da listino in admin | unit/e2e con JWT di test: in `/admin` si sceglie un bar, si compila una tabella di drink e prezzi con la data di osservazione; data futura o oltre 90 giorni → 400; i prezzi passano gli stessi controlli di catalogo e limiti dell'inserimento manuale |
| M3-18 | Nessun pagamento e nessuna AI | sec: nessun riferimento a processori di pagamento (`paddle`, `stripe`, `checkout`) né ad `anthropic` nel codice, nelle dipendenze e in `dist/` |
| M3-19 | Degrado gentile | e2e: se `/api/*` risponde con HTML e stato 200 il client mostra "Il servizio è molto richiesto, riprova più tardi", mantiene i dati già caricati e non scrive errori in console |
| M3-20 | Lettura di una cella a costo costante | unit worker: `GET /api/prices/:cell` legge al massimo 5 righe D1 con 300 prezzi nella cella; un contributo scrive al massimo 10 righe (test di regressione, ADR 0020) |

### M4
| ID | Funzionalità | Verifica |
|---|---|---|
| M4-03 | Colori sulla mediana | unit + e2e: con ≥ 5 prezzi colori più economico/media/più caro secondo D-12 con valore scritto; con < 5 colore neutro; contrasto AA in entrambi i temi |
| M4-04 | "I più economici qui" | e2e: lista ordinata per prezzo del drink scelto nell'area visibile, al massimo 10, esclusi quarantena e `review` |
| M4-05 | Freschezza | e2e: un prezzo con data > 90 giorni mostra "da confermare" in mappa e scheda |
| M4-07 | PWA installabile | Lighthouse/manifest valido; e2e: service worker registrato, precache della shell, nessuna voce `/api/*` o `/data/*` in cache; (SPEC 1.24) dopo un deploy una pagina aperta prima che non riesce a caricare un suo file si ricarica da sola una volta, solo se la pagina è cambiata: con la stessa pagina (offline o file rotto) non si ricarica |
| M4-08 | Shell offline | e2e: dopo una visita, offline la shell si apre e mostra il messaggio offline |
| M4-09 | Invito all'installazione | e2e: invito assente dopo il primo prezzo, presente dopo il secondo, una volta sola |
| M4-10 | Happy hour | e2e: con solo prezzo HH la mappa mostra "HH"; la scheda mostra entrambe le fasce |
| M4-11 | Indice di ricerca a frammenti nell'import (ADR 0024) | unit dello script: `s/<prefisso>.json` e `s/index.json` nel formato di 5.1, voci con `cityId` del nodo OSM, prefissi divisi a 3 caratteri sopra 40 KB gzip; lo script fallisce con un frammento > 40 KB gzip, oltre 15.000 file o con un file > 1 MB; import e client usano la stessa normalizzazione di `src/shared/venue.ts` (casi `Caffè`, `l'Osteria`, `Bar Sport`, `Più`, `Trattoria da Mario`); riga in `PRIVACY-NOTES.md` |
| M4-12 | Ricerca dei bar per nome in tutta Italia (sostituisce M4-06) | e2e Chromium e WebKit 390×844: scrivo 3 caratteri di un bar fixture fuori dalle celle caricate → compare; lo scelgo → la mappa va a zoom 17 e si apre la scheda, con tocchi e tempo contati; nessuna richiesta a `/api/*` durante la ricerca; `Caffè Roma` si trova con `caffe roma`, `roma caf` e `CAFFÈ`; `bar sport` richiede entrambe le parole e l'ordine delle parole non cambia i risultati; (SPEC 1.24) una parola di almeno 4 lettere trova anche con una lettera sbagliata, mancante o in più dalla terza in poi (`campatino`, `campaino`, `camparrino` → Camparino in Galleria; `miano` → Milano), dopo i risultati esatti e senza richieste in più; un errore nelle prime due lettere (`xamparino`) o una parola di 3 lettere non trovano per approssimazione |
| M4-13 | Ordine dei risultati della ricerca | e2e: con la mappa su Milano, "Bar Sport" mostra prima quelli di Milano; nome esatto prima dell'inizio del nome; il permesso di posizione non viene mai chiesto dalla ricerca |
| M4-14 | Ricerca: nessun risultato, errori, bar nascosti | e2e: nessun risultato → "Non trovo questo locale" e "Non trovi il bar?" col nome già scritto; frammento non scaricabile → messaggio gentile, la ricerca per città funziona, nessun errore in console; bar nascosto dall'admin → non compare tra i risultati, perché la sua chiave arriva con `GET /api/venues/approved` (SPEC 1.24); nascosto dopo che la lista è arrivata → dopo la scelta "Questo locale non è più sulla mappa" (D-32) |
| M4-15 | Accessibilità della ricerca | e2e: schema ARIA `combobox` con frecce, Invio ed Esc; numero di risultati in `aria-live`; parte corrispondente in `<mark>`; target ≥ 48×48 px; volo della mappa rispettoso di `prefers-reduced-motion`; axe senza violazioni nei due temi; screenshot di campo vuoto, digitazione, risultati, nessun risultato, errore |
| M4-16 | Peso e velocità della ricerca | build: codice di ricerca in un chunk a richiesta, shell ≤ 50 KB gzip; e2e: una ricerca tipica scarica ≤ 60 KB, risultati ≤ 150 ms con il frammento in memoria; misure in PROGRESS |

### MB (v1.3, brand identity v1, ADR 0023)
| ID | Funzionalità | Verifica |
|---|---|---|
| MB-01 | Token da una sola fonte | unit: `scripts/build-tokens.mjs` genera da `docs/brand/tokens.json` un CSS identico a `src/app/styles/tokens.css` committato (il test fallisce se diverso); CI: nessun colore esadecimale fuori dai file generati; `theme_color` e `background_color` del manifest dallo stesso script |
| MB-02 | Font del kit | build/e2e: 2 file woff2 (Bricolage Grotesque, Geist Mono) self-hosted, ≤ 70 KB in tutto, `font-display: swap`, `preload` del solo Bricolage, fallback con metriche misurate; Lighthouse CLS ≤ 0,05 |
| MB-03 | Contrasti verificati nei due temi | unit: per ogni coppia ammessa nelle note di `tokens.json`, rapporto ≥ 4,5:1 per il testo e ≥ 3:1 per bordi, pin e focus, in Bancone e in Fuori orario |
| MB-04 | Controlli del kit | e2e: tasto principale con bordo `ink` 2 px e ombra `shadow-stampa`, premuto scende di 3 px; gli altri controlli della mappa con ombra morbida `shadow-float` (SPEC 1.25), senza ombra dura; campi con bordo `ink` 2 px; focus a 3 px con 2 px di distanza su ogni elemento interattivo da tastiera e nessun anello sui titoli messi a fuoco dal codice (nome del bar); con `prefers-reduced-motion` nessuna animazione; screenshot 390×844 nei due temi |
| MB-05 | Icone dei drink | unit: ogni codice del catalogo (SPEC 6) ha un'icona inline con `currentColor` in un modulo unico; nessuna emoji |
| MB-06 | Stili della mappa Bancone e Fuori orario (D-27) | build/e2e: stili generati da `scripts/build-map-styles.mjs` in `public/map/` con cache immutabile, senza punti di interesse né etichette delle strade minori; glifi, sprite e tessere solo da `tiles.openfreemap.org`; attribuzioni visibili; al cambio di tema prezzi e bar tornano senza nuove richieste a `/api/*` o `/data/*`, tempo misurato |
| MB-07 | Pin e legenda | unit + e2e: gradino, glifo e prezzo corretti rispetto alla mediana (D-12); neutro sotto 5 prezzi; bordo tratteggiato oltre 90 giorni; tappo quando selezionato (scheda aperta o, dalla SPEC 1.25, scheda scelta in basso); ombra dura solo sui prezzi «Affare»; gruppi dei bar senza prezzo chiari, con il solo numero; HH come D-13; legenda solo con colori attivi; interazione peggiore ≤ 200 ms con 300 pin (misura in PROGRESS) |
| MB-08 | Copertura della zona | e2e: "X bar su N qui hanno un prezzo" uguale al calcolo a mano su un caso fixture; nessuna richiesta di rete in più all'apertura e al movimento della mappa |
| MB-09 | Scheda bar come scontrino | e2e: righe per drink con icona, data e conferme in `meta`, al massimo 5 righe poi "Vedi tutti"; "In verifica" (D-10), "Confermo" in un tocco sulla riga, "È cambiato" e "Segnala un errore" sotto "Modifica o segnala" (SPEC 1.25), "Indicazioni" invariato; nessun attributo `style` nell'HTML servito |
| MB-10 | Prezzi già visti in zona | e2e: nel passo Prezzo compaiono i prezzi della cella per lo stesso drink; un tocco su uno mette le sue cifre nel campo e non invia nulla, poi `Salva` (SPEC 1.20): esattamente 4 tocchi (`Aggiungi prezzo`, bar, drink, `Salva`) con il tocco sul prezzo al posto delle cifre; la riga con intervallo e mediana solo con ≥ 5 prezzi; nessuna richiesta in più |
| MB-11 | Timbro dopo `Salva` | e2e (SPEC 1.20): dopo `Salva` nessun Timbro né riquadro sulla schermata: si apre la scheda del bar con il prezzo, «Prezzo salvato» è annunciato solo allo screen reader e il fuoco va sul nome del bar; una sola `POST /api/prices`, subito, con `keepalive` (D-15); se il prezzo uguale c'era già, un banner di una riga («Grazie, il prezzo inserito da te conferma il prezzo che era già presente.») che sparisce da solo; un prezzo in quarantena compare in «In verifica» con il motivo (D-10); `UNDO_MS` e la barra di avanzamento non esistono più (unit) |
| MB-12 | Tessera (D-29) | e2e (SPEC 1.20): dopo `Salva` la Tessera non compare; il contatore esistente in `localStorage` cresce di 1 a ogni prezzo inviato e resta, con la data del primo uso, la sola chiave (serve all'invito di M4-09); nessuna chiave nuova; nessuna richiesta in più |
| MB-13 | Zona senza prezzi e barra della mappa a due tasti (D-28) | e2e: i tasti in basso, sopra la mappa a tutto schermo (SPEC 1.25), sono sempre e solo "Aggiungi prezzo" e "Aggiungi locale" in una riga, con la stessa altezza e nello stesso punto anche nella zona senza prezzi, dove non ci sono schede; nessuna frase di invito nella zona senza prezzi ("Qui nessuno ha ancora segnato un prezzo" non compare in nessun punto); l'icona "Elenco" è sulla mappa, 48×48 px, senza sovrapporsi a stato e attribuzioni, nei due temi; nessun "Manda la mappa a un amico" |
| MB-14 | Tema Fuori orario | e2e Chromium e WebKit: ogni vista nel tema scuro progettato (non invertito); axe senza violazioni in entrambi i temi; nessuna violazione CSP su ogni vista nuova |
| MB-15 | Voce e parole vietate (D-31) | unit: le frasi di `docs/brand/02-voce.md` sono in `it.ts` (escluso il bottone primario, che resta "Aggiungi prezzo"); il test fallisce se `it.ts` contiene una parola dell'elenco D-31 |
| MB-16 | Logo e icone dell'app | build: PNG 192, 512 e maskable generati da `dovebevo-icona-app.svg` con uno script Playwright; favicon SVG dal simbolo; logo orizzontale in `/privacy` e `/regole`; dalla SPEC 1.25 nessun simbolo sulla mappa |
| MB-17 | Budget brand | Lighthouse CI mobile: Performance ≥ 90, altre ≥ 95, LCP ≤ 2,5 s, CLS ≤ 0,05; shell ≤ 50 KB gzip; font ≤ 70 KB; righe D1 e richieste per vista e per contributo invariate (M3-20); misure prima e dopo in PROGRESS |


### MC (v1.6, ADR 0028)
| ID | Funzionalità | Verifica |
|---|---|---|
| MC-01 | Menu «Scegli cosa bere» a caselle multiple | e2e Chromium e WebKit 390×844: nell'intestazione un solo pulsante (nessuna riga di chip da scorrere) con l'elenco chiuso all'inizio; si apre e si chiude con tocco, tastiera, Esc (il fuoco torna al pulsante) e tocco fuori; nove voci nell'ordine della tabella 6, la stessa lista della griglia di "Aggiungi prezzo"; l'ultima casella spuntata non si toglie; target ≥ 48 px, nessuna misura (ml) nei nomi, axe senza violazioni nei due temi |
| MC-02 | Con più drink il segnaposto mostra il prezzo più basso | unit + e2e: `bestPrice` sceglie il prezzo più basso tra i drink scelti (parità: il più recente), ignora quarantena e fascia HH se esiste il normale; con più drink spuntati i bar contati sono quelli con almeno uno dei drink (un bar una volta sola), pin, «Elenco» e «I più economici qui» mostrano il minimo con il nome del drink, il colore (D-12) è sulla mediana di quel drink; nessuna richiesta di rete in più |
| MC-03 | Catalogo senza formati | unit/worker/sec: `CATALOG` ha i nove drink della tabella 6 e nessun formato; `POST /api/prices`, `/confirm`, `/reports` e l'admin rifiutano `size_ml` e i drink tolti con 400; `src/` non contiene `size_ml`, `formatSize` né `findSize` (test); la migrazione 0006, su un D1 con prezzi a più formati, tiene i drink validi, porta la birra a 400 ml sull'unica chiave, archivia in `archive_sizes_*` le righe dei drink tolti e delle birre 0,2 e 0,5 l, conserva le segnalazioni sul bar; formato compatto 9.2 senza `size_ml` |
| MC-04 | Nomi e icone dei nuovi drink | unit/e2e: i nomi di `it.ts` sono quelli della tabella 6; ogni codice ha la sua icona (MB-05); la scheda bar, l'elenco, l'admin e le pagine per i motori di ricerca non scrivono più alcun formato |
| MC-05 | Pallino della posizione (v1.8, D-33) | e2e Chromium e WebKit 390×844: nessun pallino prima di «Vicino a me»; dopo, il pallino è disegnato nel punto trovato (centro della mappa); spostando il telefono non si muove e `watchPosition` non è mai chiamato; un nuovo tocco lo porta sulla nuova posizione; la posizione letta per "Aggiungi prezzo" non lo accende; nessuna coordinata nelle richieste di rete (M1-14); axe senza violazioni e screenshot nei due temi |

### MD (v1.9, ADR 0033)
| ID | Funzionalità | Verifica |
|---|---|---|
| MD-01 | Tabella e migrazione `0008_verified_venues` | unit worker: `venues_verified` con le sole colonne di 8 (`venue_key`, `cell`, `name`, `hours`), `WITHOUT ROWID` e indice sulla cella; nessuna colonna con dati personali o economici; la migrazione svuota `cell_snapshot`; le migrazioni già su `main` sono intatte |
| MD-02 | Rotte admin protette e validate | sec/unit worker: `GET /api/admin/verified`, `POST /api/admin/verified` e `POST /api/admin/verified/remove` senza JWT Access valido → 403; campi extra → 400; bar inesistente nella cella, nascosto o non approvato → 400; cella e nome vengono dal file del bar o da `venues_user`, mai dal client; ogni scrittura svuota la cella (snapshot e Cache API) |
| MD-03 | Orari validati da un solo modulo | unit: `src/shared/hours.ts`, usato da Worker e client: 7 giorni da lunedì, `[]` = chiuso, al massimo 2 fasce `["HH:MM","HH:MM"]` con ore 00–23 e minuti 00–59, apertura diversa dalla chiusura, fasce in ordine e senza sovrapposizioni, chiusura dopo mezzanotte solo nell'ultima fascia; nessun testo libero; il testo mostrato è sempre testo (mai HTML) |
| MD-04 | Lettura pubblica | unit worker: `GET /api/prices/:cell` ha `g` con le sole chiavi dei bar verificati e pubblici della cella (nascosto o non approvato esclusi); `GET /api/venues/:key/prices` ha `o` solo per un bar verificato e pubblico; dopo la disattivazione spariscono entrambi alla lettura successiva |
| MD-05 | Costo D1 invariato | unit worker: cella con 300 prezzi e un bar verificato, a snapshot pronto → ≤ 5 righe lette (M3-20); a snapshot vuoto una sola query in più nello stesso `batch`; un'attivazione scrive ≤ 5 righe; un contributo resta ≤ 10 righe |
| MD-06 | Sezione admin «Gestori verificati» | e2e Chromium e WebKit 390×844 con JWT di test: la sezione si raggiunge dall'intestazione di `/admin`; cerco un bar (città e nome, o link), scrivo gli orari («Chiuso», due fasce, «Copia su tutti i giorni») e salvo; l'elenco mostra il bar con gli orari, «Modifica orari» e «Disattiva» con conferma; un errore di rete lascia il modulo compilato e lo dice; la sezione è in un chunk a richiesta (shell ≤ 50 KB gzip); target ≥ 48 px; axe senza violazioni nei due temi |
| MD-07 | Elenco con i verificati in cima | e2e: nell'Elenco i bar verificati vengono prima degli altri, con spunta, «Gestore verificato» e «Sponsorizzato»; tra loro e tra gli altri l'ordine è per prezzo crescente (il prezzo mostrato), i bar senza prezzo in fondo, a parità di prezzo distanza se nota e poi nome (SPEC 1.19); pin, ricerca, «I più economici qui», mediane e colori invariati; dopo il salvataggio in admin il bar compare verificato alla lettura successiva della cella |
| MD-08 | Scheda con gestore verificato e orari | e2e: accanto al nome spunta, «Gestore verificato» e «Sponsorizzato»; orari di ogni giorno (fasce o «Chiuso») prima della sezione Prezzi; nessun «aperto ora» e nessun calcolo sull'ora; un bar non verificato ha la scheda identica a prima; nessun attributo `style` nell'HTML servito; screenshot 390×844 nei due temi; axe senza violazioni |
| MD-09 | Trasparenza, colore e testi | unit/e2e: testi in `it.ts` con il test D-31; la spunta non compare mai senza «Sponsorizzato»; il colore non è l'unico segnale (glifo e testo); token `verified` in `docs/brand/tokens.json` con contrasto ≥ 3:1 su `bg` e `surface` nei due temi (MB-03); `/regole` spiega «Gestore verificato», «Sponsorizzato» e l'ordine dell'Elenco; pagine per i motori di ricerca invariate |
| MD-10 | Nessun dato personale o economico, nessun pagamento | sec: le colonne di `venues_verified` sono solo quelle di 8; nessun riferimento a processori di pagamento nel codice, nelle dipendenze e in `dist/` (M3-18); `PRIVACY-NOTES.md` e `/privacy` aggiornati |
| MD-11 | Aperture della scheda dei gestori verificati | unit/sec/e2e (SPEC 1.21): aprendo la scheda di un qualunque bar pubblico `venue_viewed` porta la chiave e la cella del bar (una volta per visita, nello stesso `sendBeacon`); il Worker la conta in `venue_daily` solo se il bar è pubblico in quella cella, mai in `metrics_daily`; una chiave di un bar verificato senza cella (app costruite prima della 1.21) usa la cella salvata dall'admin; body ≤ 2 KB, 10 eventi e rate limit invariati; il totale delle schede viste in `/admin` non cambia; la sezione «Gestori verificati» mostra le aperture per giorno degli ultimi 30 giorni, da `venue_daily` |

### MF (v1.11, ADR 0037)
| ID | Funzionalità | Verifica |
|---|---|---|
| MF-01 | Download in anticipo del file della mappa solo nella pagina della mappa | unit + e2e Chromium e WebKit 390×844: la build scrive in `index.html` un `<meta>` con i percorsi del file, del CSS e del worker di MapLibre; dopo `load` e un momento libero sulla pagina `/` parte un `fetch` a bassa priorità di quei tre file (anche su WebKit); nessuna esecuzione: finché non si tocca la mappa restano la foto e nessun canvas, nessun `modulepreload`; con il risparmio dati (`Save-Data`) non parte; su `/privacy`, `/regole` e `/admin` nessuna richiesta a `maplibre`; in sviluppo nessun download in anticipo |
| MF-02 | Il primo tocco riusa i file già scaricati | e2e: i tre file di MapLibre hanno `Cache-Control` con cache lunga (`immutable`) e dopo il tocco su «Esplora la mappa» non c'è nessuna richiesta di rete nuova oltre a quelle già viste; la mappa è pronta; il service worker non ha voci in più nella cache (`pwa.spec.ts` invariato); nessuna richiesta a `/api/*` o `/data/*` in più; CSP senza violazioni. La prova che il tocco non riscarica nulla (cache del browser, che con il certificato autofirmato dei test non si può ottenere) è una verifica a mano su telefono con rete lenta |
| MF-03 | Budget invariati | Lighthouse CI mobile: Performance ≥ 90, altre ≥ 95, LCP ≤ 2,5 s, CLS ≤ 0,05; shell ≤ 50 KB gzip (il download in anticipo non conta nel peso: test unit su `scripts/bundle-size.ts`); misure prima e dopo in PROGRESS |

### ME (v1.11, ADR 0038)
| ID | Funzionalità | Verifica |
|---|---|---|
| ME-01 | Dizionario inglese completo e agganciato ai tipi | unit: `src/app/i18n/en.ts` ha le stesse sezioni pubbliche di `it.ts` (tutte tranne `admin`), con gli stessi nomi e le stesse funzioni; `tsc -b` fallisce se manca una frase; ogni funzione dà un testo non vuoto con gli argomenti di prova; i messaggi d'errore di «Aggiungi prezzo» (SPEC 1.20) sono nelle due lingue |
| ME-02 | Menu della lingua in alto a sinistra | e2e Chromium e WebKit 390×844: bottone «IT/EN» da 48×48 px in alto a sinistra, di fronte all'Elenco; la riga di stato sta tra i due e va a capo senza coprirli; altezza della mappa, centro e zoom non cambiano (M1-16); scegliendo English la mappa resta aperta e dov'era; tastiera ed Esc; axe senza violazioni nei due temi; in `/privacy` e `/regole` il menu è nell'intestazione della pagina |
| ME-03 | Nessun dato salvato, si riparte sempre dall'italiano | e2e + unit: scegliendo English `localStorage`, `sessionStorage` e i cookie non cambiano (restano solo le due chiavi di oggi, MB-12); ricaricando o riaprendo il sito è in italiano; `html lang` segue la lingua mentre la pagina è aperta; il titolo della pagina segue la lingua in `/privacy` e `/regole`, sulla mappa resta «Dove bevo» in entrambe le lingue; nessuna richiesta a `/api/*` in più; il file inglese è un file a richiesta |
| ME-04 | Tutte le viste pubbliche in inglese | e2e: in English sono in inglese mappa, menu «Scegli cosa bere» (drink compresi), ricerca, Elenco, scheda bar, Aggiungi prezzo (passo Prezzo, messaggi d'errore, banner della conferma), bar mancante, segnalazioni, invito all'installazione, messaggi di «Vicino a me» e di errore; nessun testo italiano residuo nelle viste pubbliche; screenshot 390×844 senza testi che escono dal bordo |
| ME-05 | Privacy e Regole in inglese (bozza) | e2e: `/privacy` e `/regole` in English mostrano le stesse sezioni dell'italiano e la stessa lista dei dati sul dispositivo; la traduzione è segnata in PROGRESS come da rileggere prima del rilascio |
| ME-06 | Formati italiani, admin italiano | e2e: in English prezzi, date e distanze restano nel formato `it-IT`; `/admin` e `/admin/verificati` restano in italiano anche dopo aver scelto English; messaggi d'errore dell'API, pagine per i motori di ricerca, manifest e `lang` di `index.html` invariati (test worker esistenti) |
| ME-07 | Accessibilità in inglese | e2e: axe senza violazioni nei due temi con English; target ≥ 48×48 px; `lang="en"` sulla pagina mentre l'inglese è scelto |
| ME-08 | Peso e dipendenze | build: shell ≤ 50 KB gzip invariata (`en.ts` è un file a richiesta), misura prima e dopo in PROGRESS; nessuna dipendenza nuova (`dependencies.test.ts`) |

### MG (v1.13, ADR 0040)
| ID | Funzionalità | Verifica |
|---|---|---|
| MG-01 | Attribuzioni con link da almeno 24 px | e2e Chromium e WebKit 390×844, nei due temi: i link delle attribuzioni misurano almeno 24×24 px; la riga resta una sola a 390 px (non oltre 26 px di altezza) e al massimo due righe a 320 px; non si sovrappone a legenda e barra; con la spaziatura del testo WCAG 1.4.12 resta dentro la mappa, sotto la legenda; `axe` (wcag2a, 2aa, 21a, 21aa, 22aa) senza violazioni e senza escludere le attribuzioni; screenshot |

### MH (v1.13, ADR 0040)
| ID | Funzionalità | Verifica |
|---|---|---|
| MH-01 | Pulsante centrale all'apertura | e2e Chromium e WebKit 390×844, nei due temi: all'apertura al centro della mappa c'è il pulsante «Clicca sulla mappa o cerca una città» (almeno 48 px, centrato, testo intero visibile) e in alto non c'è il messaggio «Avvicinati…»; toccando il pulsante o la mappa la mappa parte, il pulsante sparisce e in alto compare «Carico la mappa…» e poi «Avvicinati per vedere i prezzi, o cerca una città.»; non copre menu della lingua, Elenco e attribuzioni; altezza della mappa e della barra identiche prima e dopo il tocco (M1-16); con un indirizzo con coordinate (la mappa parte subito) il pulsante non compare; nessuna richiesta di rete in più; `axe` senza violazioni; screenshot a 390 e 360 px |
| MH-02 | Pulsante centrale in inglese | unit/e2e: il testo italiano e quello inglese («Tap the map or search for a city») stanno in `it.ts` e `en.ts`; scegliendo English il pulsante cambia dal vivo e non resta testo italiano; la frase italiana passa il test delle parole vietate (D-31) |

### MI (v1.21, ADR 0054)
| ID | Funzionalità | Verifica |
|---|---|---|
| MI-01 | Interesse anonimo per ogni bar pubblico | unit/sec/e2e Chromium e WebKit 390×844: aprendo una scheda `venue_viewed` porta chiave, cella e provenienza (`search` dalla ricerca per nome, `link` se la visita è partita dall'indirizzo del bar, nessuna dalla mappa o dall'Elenco); il tocco su «Indicazioni» invia `directions` con chiave e cella; il Worker somma in `venue_daily` (giorno, bar, cella, aperture, indicazioni, da ricerca, da link) solo per un bar pubblico di quella cella (non per una chiave inventata, un bar di un'altra cella, nascosto o non approvato), una volta per indirizzo, bar, tipo e giorno con HMAC a sale giornaliero in `dedup`; chiave, cella e provenienza non entrano mai in `metrics_daily`; proprietà fuori posto → 400; la pulizia notturna tiene 400 giorni; la migrazione `0019` porta in `venue_daily` le aperture dei verificati già contate |
| MI-02 | «Locali da agganciare» in `/admin` | unit/sec/e2e: `GET /api/admin/interest?days=30|90` senza JWT Access valido → 403, periodo diverso → 400, con JWT i bar pubblici per aperture decrescenti (al massimo 300) con indicazioni, ricerche, link e i bar con un prezzo attivo, `Cache-Control: no-store`, un bar nascosto in seguito escluso; in `/admin` la sezione, in un chunk a richiesta, mostra nome e città dai dati pubblici della cella, stato (verificato, con prezzi, senza prezzi), filtri «Solo locali senza prezzi» e «Nascondi i gestori verificati», periodo 30 o 90 giorni e il link al report; axe senza violazioni; le code di approvazione non cambiano |
| MI-03 | Report del locale da stampare per il gestore | unit/sec/e2e Chromium e WebKit 390×844: `GET /api/admin/venue/:key` protetto da Access dà i mesi dell'ultimo anno, gli ultimi 30 giorni contro i 30 prima, il primo giorno con dati e i prezzi inseriti (totale e ultimi 90 giorni); `/admin/locale/<chiave>?c=<cella>`, in un chunk a richiesta, mostra interesse, prezzi del locale con mediana della zona, giudizio e posizione tra i prezzi della cella, posto nell'Elenco della zona con «Birra media» oggi e con «Gestore verificato», gestori verificati vicini, conferme e prezzi da confermare, calcolati come la mappa; «Stampa o salva in PDF» e foglio di stampa senza pulsanti; nessuno scorrimento orizzontale a 390 px; axe senza violazioni; errore e indirizzo non valido lo dicono |
| MI-04 | Nessun dato personale e sito pubblico invariato | unit/sec: `venue_daily` ha solo giorno, chiave, cella e somme, nessun IP, sessione o hash; `PRIVACY-NOTES.md` e `/privacy` (italiano e inglese) dicono che le aperture e i tocchi su «Indicazioni» sono contati per bar e per giorno in forma anonima; Elenco, pin, ricerca, scheda e ordine dei gestori verificati invariati (test esistenti verdi); shell ≤ 50 KB gzip; nessuna dipendenza nuova |

### MP (v1.25, ADR 0058)
| ID | Funzionalità | Verifica |
|---|---|---|
| MP-01 | Mappa a tutto schermo | e2e Chromium e WebKit, 390×844, 360 e 320 px, nei due temi: la mappa è alta e larga quanto lo schermo; ricerca, drink, «Vicino a me», lingua, Elenco, stato, attribuzioni e i due tasti stanno sopra la mappa, dentro lo schermo e senza coprirsi; target ≥ 48 px; un tocco tra i controlli arriva alla mappa; nessuno scorrimento orizzontale; all'apertura la foto ha la larghezza dello schermo e i bordi in alto e in basso sfumano; axe senza violazioni; screenshot |
| MP-02 | Schede dei bar con un prezzo | unit + e2e Chromium e WebKit 390×844: da zoom 13 le schede sono i bar visibili con un prezzo dei drink scelti, al massimo 20, dal prezzo più basso (a parità il più recente), senza precedenza ai gestori verificati; ognuna dice nome, indirizzo, prezzo con gradino (D-12) e, con ≥ 5 prezzi, il righello della zona; cambiando drink cambiano; nessuna scheda e nessuna frase dove non ci sono prezzi, sotto zoom 13, mentre si piazza un bar nuovo e su schermi alti meno di 500 px; il codice è un file a richiesta, shell ≤ 50 KB gzip; axe senza violazioni nei due temi |
| MP-03 | Scheda e segnaposto sono legati | e2e Chromium e WebKit 390×844: scorrere una scheda (gesto o frecce) porta la mappa su quel bar, che diventa il tappo, nella parte di mappa libera; l'ordine delle schede non cambia mentre si scorre e la mappa si ferma da sola; toccare un segnaposto con il prezzo porta al centro la sua scheda senza muovere la mappa, un bar senza prezzo apre lo scontrino; un tocco sulla scheda al centro apre lo scontrino e chiudendolo si torna a quella scheda; scorrere non genera `venue_viewed`; senza posizione «Aggiungi prezzo» propone per primo il bar scelto |
| MP-04 | Scontrino che sale e si trascina | e2e Chromium e WebKit 390×844: lo scontrino entra dal basso e si chiude con la X, Esc e trascinando la maniglia verso il basso; un trascinamento corto lo rimette a posto; un tocco sulla X non è un trascinamento; una sola chiusura per gesto; con `prefers-reduced-motion` compare e sparisce subito; il bar cercato resta sopra lo scontrino anche durante l'animazione (7.6) |
| MP-05 | Righello della zona e prezzo appena salvato | unit + e2e: con ≥ 5 prezzi il righello mette il prezzo tra minimo e massimo della cella con il segno della mediana, senza uscire dai bordi, e nel passo Prezzo segue le cifre scritte; sotto 5 prezzi non c'è; il testo dice gli stessi numeri (mai solo il disegno); dopo `Salva` la riga del prezzo inserito si evidenzia una volta |

### M5
| ID | Funzionalità | Verifica |
|---|---|---|
| M5-01 | Eventi anonimi | e2e: una visita genera un solo `sendBeacon` a `/api/events`; sec: evento o proprietà fuori elenco → 400, body > 2 KB → 413, `Origin` estraneo → 403; `metrics_daily` incrementato |
| M5-02 | Admin protetta | sec: `/api/admin/*` senza JWT Access valido → 403 (firma, `aud`, scadenza verificati) |
| M5-03 | Admin: revisione e metriche | e2e con JWT di test: code `review`/`quarantined`/`pending` con Approva/Rimuovi; metriche giornaliere; copertura per città |
| M5-04 | Pagine `/privacy` e `/regole` | e2e: raggiungibili dal piè di pagina e dalla scheda; contenuto da `PRIVACY-NOTES.md`; "servizio per maggiorenni" presente |
| M5-05 | Accessibilità | axe senza violazioni su tutte le viste; navigazione completa da tastiera; target ≥ 48×48 px (test sulle dimensioni); `prefers-reduced-motion` rispettato |
| M5-06 | Performance | Lighthouse CI mobile: Performance ≥ 90, Accessibility/Best Practices/SEO ≥ 95, LCP ≤ 2,5 s, CLS ≤ 0,05; shell ≤ 50 KB gzip esclusa MapLibre; INP ≤ 200 ms misurato in e2e |
| M5-07 | ASVS L1 | `docs/security/asvs-l1.md` senza voci "da fare", ogni voce con test o motivazione |
| M5-08 | Nessun segreto nel bundle | sec: scansione di `dist/` per i nomi e i formati dei segreti |
| M5-09 | security.txt e robots.txt | e2e: `/.well-known/security.txt` conforme a RFC 9116 (Contact, Expires); `robots.txt` presente |
| M5-10 | Traccia del test con 5 persone | `docs/user-test.md` con compiti, domande e criteri di successo |
| M5-11 | Rotta di copertura protetta e a richiesta | unit/sec: `GET /api/admin/coverage` senza JWT Access valido → 403; con JWT → 200, `Cache-Control: no-store`, formato compatto; secondo calcolo entro 10 s → 429 `rate_limited` con `Retry-After`, senza letture D1 |
| M5-12 | Definizione di «bar con almeno un prezzo» | unit worker: conta solo i bar con ≥ 1 prezzo `active`; quarantena, `review`, `removed`, bar utente `pending` o rifiutato, bar OSM nascosto non contano; secondo prezzo sullo stesso bar → bar invariati, prezzi +1; approvazione e ripristino → conta; somma per città + «Senza città» = totale; stessa attribuzione con `places.json` riordinato (chiave = ID nodo OSM) |
| M5-13 | Costo in righe D1 della dashboard | unit worker con 5.000 prezzi: piano `SCAN prices_current` senza `TEMP B-TREE`, `rows_read` ≤ righe della tabella + 10; righe scritte per un contributo invariate (≤ 6); avviso quando i prezzi attivi superano 4.000 (ADR 0022) |
| M5-14 | Aggiornamento solo con il pulsante | e2e: all'apertura di `/admin` nessuna richiesta a `/api/admin/coverage`; nessuna dopo 5 minuti, dopo un cambio di scheda e al ritorno; «Aggiorna» → una richiesta; doppio tocco rapido → una sola |
| M5-15 | Interfaccia della dashboard | e2e Chromium e WebKit 390×844: stato iniziale, caricamento, dati, errore (rete o risposta HTML: restano i dati precedenti + «Aggiornamento non riuscito, riprova»); indicatori e gate Milano X/150; tabella con ricerca, ordinamento (`aria-sort`) e interruttore «città senza prezzi» senza nuove richieste; riga «Senza città»; «Aggiorna» visibile senza scorrere, nessuno scroll orizzontale, target ≥ 48 px; axe senza violazioni |
| M5-16 | Nessun peso sulla shell pubblica | build: la dashboard è in un chunk caricato a richiesta; shell ≤ 50 KB gzip, misura prima e dopo in PROGRESS |

### M6
| ID | Funzionalità | Verifica |
|---|---|---|
| M6-01 | Dominio di produzione | `APP_DOMAIN` aggiornato; HTTPS e header 13.1 verificati sul dominio; Cache API attiva (header `cf-cache-status` o test di hit) |
| M6-02 | Segreti dell'ambiente vivo | checklist firmata da Roberto in PROGRESS: `TURNSTILE_SECRET`, `SESSION_HMAC_KEY` e `HASH_KEY` dell'ambiente `staging`, che serve il dominio, sono impostati da lui e diversi dai valori di sviluppo (ADR 0036) |
| M6-03 | Rollback provato | esecuzione in staging documentata in `docs/runbook-rollback.md` con esito |
| M6-04 | Rilascio `v0.1.0` | tag `v0.1.0` approvato da Roberto su un commit di `main` con CI e deploy dell'ambiente vivo verdi, `CHANGELOG.md` aggiornato (ADR 0036) |
| M6-05 | Smoke test sul dominio vivo | `/api/health`, una cella, header e CSP verificati su `www.dovebevo.com`; feature list tutta a `passes: true` |

## 19. Milestone

| Milestone | Contenuto | Fatto quando |
|---|---|---|
| **M-1** | Intervista, SPEC, feature list, PROGRESS, `init.sh`, ADR iniziali, `.claude/` | SPEC e configurazione approvate, tag `spec-approved`; poi `/clear` |
| **M0** | Tooling, Worker con assets, header, CI, staging via CI, design system | M0-01…M0-11 |
| **M1** | Import OSM, mappa, celle, ricerca città, scheda bar in lettura | M1-01…M1-16 |
| **M2** | STRIDE, Turnstile e sessione, inserimento, conferme, segnalazioni, anti-frode, quote | M2-01…M2-16 |
| **M3** | Bar proposti dagli utenti (li approva solo l'admin), pannello admin a tre code, "Vicino a me", "Aggiungi un altro drink qui", inserimento da listino, lettura delle celle a costo costante | M3-11…M3-20 |
| **M4** | Colori sulla mediana, "più economici qui", freschezza, PWA, happy hour, ricerca dei bar per nome in tutta Italia (v1.3) | M4-03…M4-05, M4-07…M4-16 |
| **MB** | Brand identity v1 (v1.3, ADR 0023), insieme alla ricerca per nome | MB-01…MB-17 |
| **MC** | Menu «Scegli cosa bere», catalogo di 9 drink senza formati (v1.6, ADR 0028), pallino della posizione (v1.8) | MC-01…MC-05 |
| **MD** | «Gestore verificato»: spunta, «Sponsorizzato», posto in cima all'Elenco, orari nella scheda, solo da admin (v1.9, ADR 0033) | MD-01…MD-11 |
| **MF** | Mappa pronta al primo tocco: il file della mappa si scarica in anticipo (v1.11, ADR 0037) | MF-01…MF-03 |
| **ME** | Interfaccia pubblica in inglese, menu in alto a sinistra, nessuna scelta salvata (v1.11, ADR 0038) | ME-01…ME-08 |
| **MG** | Attribuzioni della mappa con link da 24 px (v1.13, ADR 0040) | MG-01 |
| **MH** | Pulsante centrale all'apertura della mappa (v1.13, ADR 0040) | MH-01…MH-02 |
| **MI** | Interesse anonimo per ogni locale, «Locali da agganciare» e report del locale in `/admin` (v1.21, ADR 0054) | MI-01…MI-04 |
| **MP** | Mappa a tutto schermo, schede dei bar con un prezzo legate ai segnaposto, scontrino che sale e si trascina (v1.25, ADR 0058) | MP-01…MP-05 |
| **M5** | Eventi e `/admin`, dashboard di copertura, pagine legali, a11y e performance, ASVS L1, test con 5 persone | M5-01…M5-16 |
| **M6** | Dominio, segreti dell'ambiente vivo, rollback, `v0.1.0`, smoke test sul dominio vivo (v1.10, ADR 0036) | M6-01…M6-05 |

Ciclo di ogni milestone: plan mode e ok di Roberto → una funzionalità alla volta (test prima, poi codice, poi verifica con prove) → `/code-review`, `/security-review`, subagent `spec-reviewer` (solo correttezza, sicurezza, requisiti mancanti) → test verdi, PROGRESS, commit, PR verso `main`, riepilogo → stop. Se lo stesso errore si ripete due volte: stop e proposta di `/clear` con istruzione migliore.

## 20. Fuori ambito e definizione di finito

**Fuori ambito in Fase 0:** account, punti e classifiche, rivendicazione del locale da parte del gestore (dalla 1.9 «Gestore verificato» si attiva solo da admin, D-34), pagamenti nell'app, pubblicità (salvo «Sponsorizzato» di D-34, sempre dichiarato), «aperto ora», indice pubblico dei prezzi per città, ricerca nazionale dei bar lato server, app native, notifiche, analytics di terze parti. Il codice resta pronto: servizio AI dietro un'interfaccia, accesso ai dati in un modulo unico.

**Definizione di finito** per ogni funzionalità: conforme al design system · TypeScript senza `any` · zod su ogni ingresso del Worker · test unit ed e2e con prove · revisioni chiuse · nessuna regressione su header, CSP, budget e privacy · testi in `it.ts` (e in `en.ts` se pubblici) · usabile da tastiera · feature list, PROGRESS e ADR aggiornati.

## 21. Prerequisiti a carico di Roberto

| Quando | Cosa |
|---|---|
| M0 | Creare il repo GitHub pubblico (o autorizzare Claude a crearlo con `gh`); account Cloudflare; API token Cloudflare con permessi Workers/D1 come secret della CI; creare il D1 `dovebevo-staging` (o autorizzare la CI); `dovebevo-production` solo se un giorno si crea l'ambiente separato (1.10) |
| M0 | Approvare il design system |
| M2 | Widget Turnstile (site key e secret) per l'ambiente vivo `staging` (e per `production`, se un giorno esiste) |
| M3 | Provare "Vicino a me" su iPhone e Android; approvare i bar proposti dagli utenti da `/admin` |
| M5 | Cloudflare Access (team, applicazione su `/admin*` e `/api/admin/*`, `aud`); revisione di `PRIVACY-NOTES.md` e informativa iubenda; esecuzione del test con 5 persone |
| M6 | Dominio, segreti dell'ambiente vivo, approvazione del tag `v0.1.0`, `preload` HSTS |

## 22. Rischi e verifiche aperte

- **Rate Limiting binding** sul piano gratuito (D-22) — verifica in M0.
- **Turnstile e `style-src 'self'`**: verificare in M2 che il widget non richieda stili inline; se sì, proporre la deroga minima a Roberto.
- **MapLibre e CSP**: verificare in M1 che stile, glifi, sprite e worker funzionino con la CSP (glifi e sprite via `fetch` → `connect-src`).
- **"Vicino a me"** non funziona sul telefono di Roberto, causa non nota: diagnosi in M3 con messaggi distinti (v1.1); se non regge su un dispositivo reale, si toglie con il codice, i testi e le voci collegate.
- **Durata del deploy** con l'import OSM completo (D-03): se supera 15 minuti, proporre la cache dell'output per data del PBF.
- **Cloudflare Access su `workers.dev`** in staging — verifica in M5.
- **Trusted Types e `strict-dynamic` (1.15):** uno script di terze parti nuovo va ammesso nella regola `default` e deve essere caricato dal nostro codice; Turnstile con le chiavi vere si prova a mano dopo il deploy (i test usano le chiavi di prova). Le «JavaScript Detections» di Cloudflare aggiungono uno script in fondo alla pagina: se la console mostra «Refused to execute inline script» si spegne quella funzione, non si allenta la CSP.
