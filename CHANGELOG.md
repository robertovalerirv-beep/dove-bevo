# Changelog

Formato: [Keep a Changelog](https://keepachangelog.com/it-IT/1.1.0/). Versioni `0.x.y`, un tag per ogni rilascio in produzione.

## [Non rilasciato] — verso 0.1.0

Il sito vivo è l'ambiente `staging` su `www.dovebevo.com` (ADR 0035 e 0036): il tag `v0.1.0` segna la versione su `main`, senza un secondo deploy.

### Aggiunto
- Specifica 1.27 e ADR 0060: schede dei bar sulla mappa alte la metà (da 122 a circa 60 px): nome, prezzo e righello della zona a tutta larghezza; indirizzo e tipo di locale si leggono aprendo il bar; legenda più sottile. Le app native non cambiano. Nuovo tag di guardia `spec-approved-21`.
- Specifica 1.25 e ADR 0058: la mappa del sito a tutto schermo, con i controlli sopra; i bar con un prezzo si scorrono in basso come schede, dal più economico, legate ai segnaposto; lo scontrino sale dal basso e si chiude trascinandolo; «Confermo» in un tocco sulla riga e il resto sotto «Modifica o segnala»; righello dei prezzi della zona; via l'anello blu dal nome del bar e l'ombra dura da ciò che non è principale. Le app native non cambiano aspetto. Nuovo tag di guardia `spec-approved-20`.
- Specifica 1.24 e ADR 0056: la ricerca trova anche con una lettera sbagliata, mancante o in più dalla terza in poi (bar e città, dopo i risultati esatti), non mostra più i bar nascosti dall'admin (`GET /api/venues/approved` porta anche le loro chiavi) e una pagina aperta prima di un deploy che non trova un suo file si ricarica da sola una volta. Nuovo tag di guardia `spec-approved-19`.
- Specifica 1.21 e ADR 0054: in `/admin` le leve per agganciare i locali. Per ogni bar pubblico si contano in forma anonima, per giorno, le aperture della scheda (di cui dalla ricerca per nome e da un link) e i tocchi su «Indicazioni» (tabella `venue_daily`, migrazione `0019`, un indirizzo conta una volta per bar e giorno); nuova sezione «Locali da agganciare» e report del singolo locale da stampare o salvare in PDF, con interesse mese per mese, prezzi rispetto alla mediana della zona e posto nell'Elenco con e senza «Gestore verificato». Il sito pubblico non cambia. Nuovo tag di guardia `spec-approved-18`.
- ADR 0053: ogni bar con un prezzo è raggiungibile con un link dalle pagine per i motori di ricerca (città, `/copertura`, schede vicine), `robots.txt` lascia leggere ai crawler i dati di una scheda, le schede di bar spariti o senza prezzi chiedono di non essere indicizzate; una scheda che non riesce a caricare non dice più che il locale è sparito.
- Specifica 1.20 e ADR 0052: dopo «Salva» niente più riquadro di 5 secondi (Timbro, Annulla con la barra, Tessera, «Aggiungi un altro drink qui»): il prezzo parte subito e si apre la scheda del bar con il prezzo; un tocco su un prezzo già visto in zona mette le cifre nel campo e poi serve «Salva»; gli errori dicono il motivo preciso (quota del giorno, troppi di fila, offline, servizio occupato, verifica anti-robot, prezzo in controllo, limiti del drink); un prezzo uguale a quello presente mostra una riga di ringraziamento; un prezzo in verifica dice perché non è in elenco. Le app iOS e Android seguono il sito. Nuovo tag di guardia `spec-approved-17`.
- Specifica 1.19 e ADR 0049: l'Elenco della mappa è ordinato per prezzo, dal più basso, con i gestori verificati sempre in cima e i bar senza prezzo in fondo; il passo Prezzo di «Aggiungi prezzo» è più compatto (domanda e cifre più piccole, «Indietro» con la sola freccia, nome del bar leggibile) e «Salva» si vede senza scorrere. Nuovo tag di guardia `spec-approved-16`.
- Specifica 1.18 e ADR 0048: più mappa sul telefono: ricerca, «Scegli cosa bere» e «Vicino a me» su una riga, controlli disegnati bassi (40 px) su bersagli da 48 px, secondo tasto «Aggiungi locale» («Add a place»), segnaposto dei prezzi e cerchi dei gruppi più piccoli, attribuzioni scure in Fuori orario, frase della copertura su una riga. Nuovo tag di guardia `spec-approved-15`.
- Specifica 1.15 e ADR 0045: le segnalazioni di Google Search Console chiuse in un intervento: pagine con un nonce per richiesta, tema e CSS dentro la pagina (nessuna richiesta blocca il primo disegno), CSP con `strict-dynamic`, Trusted Types, HSTS con `preload`, 404 su `/.well-known/*`, download della mappa dopo l'LCP e immagini in WebP. In prova: primo disegno 1,56 → 1,22 s, immagine principale 2,41 → 1,98 s, Performance 0,95 → 0,99.
- Verificati a mano su iPhone e Android: pulsante centrale, menu della lingua, traduzione inglese e riga di stato su telefono stretto.
- Specifica 1.13: pulsante centrale «Clicca sulla mappa o cerca una città» all'apertura, attribuzioni della mappa con link da 24 px, titolo della pagina neutro sulla mappa (ADR 0040). Il codice arriva nei prossimi commit di questa PR.
- Mappa pronta al primo tocco: dopo il caricamento della pagina, a telefono libero, i file della mappa si scaricano in anticipo con un `fetch` (funziona anche su Safari) e cache lunga sui file con hash; salta con il risparmio dati.
- Specifica 1.11: mappa pronta al primo tocco (file scaricato in anticipo) e interfaccia pubblica in inglese con menu in alto a sinistra, senza salvare la scelta (ADR 0037, 0038). Il codice arriva nei prossimi rami.
- Interfaccia pubblica in inglese (ADR 0038): menu «IT/EN» in alto a sinistra sulla mappa e nell'intestazione di `/privacy` e `/regole`; la scelta non viene salvata e si riparte sempre dall'italiano; numeri, date e valuta restano `it-IT`; `/admin` resta in italiano. Privacy e regole in inglese sono una bozza da rileggere.
- Mappa dei bar italiani con i prezzi inseriti dagli utenti, senza registrazione e senza tracciamento.
- «Scegli cosa bere»: nove drink, prezzo più basso tra quelli scelti, colori Affare, Giusto, Salato rispetto alla mediana della zona.
- «Vicino a me» con pallino fermo della posizione, che resta sul telefono.
- Ricerca di città e di bar per nome in tutta Italia, senza richieste a `/api/*`.
- «Aggiungi prezzo» in al massimo 4 tocchi più le cifre, con Annulla di 5 secondi, conferme, segnalazioni e quarantena dei prezzi anomali.
- Proposta di un bar mancante (lo rende pubblico solo l'admin).
- `/admin` dietro Cloudflare Access: tre code di revisione, strumenti per i bar, metriche giornaliere, dashboard di copertura e inserimento da listino.
- Pagine `/privacy` e `/regole`.
- PWA: installabile e con la shell offline.
- Pagine per i motori di ricerca (città, bar, `sitemap.xml`, `llms.txt`).

### Sicurezza
- Header e CSP di SPEC 13.1, sessione anonima con Turnstile, quote e rate limit, nessun dato personale salvato (SECURITY.md, `docs/security/asvs-l1.md`).
- Pen test del 22/10/2026 e rafforzamenti (ADR 0029).
