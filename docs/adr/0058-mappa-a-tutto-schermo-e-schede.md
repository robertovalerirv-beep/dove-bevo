# 0058 · La mappa a tutto schermo, i prezzi come schede da scorrere, lo scontrino che sale

- **Stato:** decisa da Roberto il 23/12/2026 in chat (mockup «C mappa piena», poi card «Sì, schede solo per prezzo») · **Data:** 2026-12-23 · SPEC 1.25, tag `spec-approved-20`: cambiano le verifiche M1-16, MB-04, MB-07, MB-09, MB-13, MB-16 e ME-02, si aggiungono MP-01…MP-05. Non cambia schema, API, D1, scritture. Rivede in parte l'ADR 0023 (ombre) e l'ADR 0048 (fasce in alto e in basso).

## Contesto
Roberto trova il sito «artigianale» e statico; colori e font vanno bene. La mappa stava tra due fasce fisse e per confrontare due bar si apriva e si chiudeva la scheda ogni volta. Ogni controllo aveva la stessa ombra dura, quindi niente emergeva; al nome del bar compariva l'anello blu della tastiera, perché il titolo riceve il fuoco dal codice.

## Decisione
1. **La mappa è lo sfondo.** Nel CSS del sito `.main` occupa tutta la griglia e intestazione e tasti ci stanno sopra. Il DOM resta lo stesso, quindi le app native, che lo riusano, non cambiano. Niente ridimensiona la mappa (M1-16): l'altezza di ciò che sta in basso è misurata e serve solo a spostare attribuzioni, legenda e messaggi.
2. **Schede con lo scorrimento del browser** (`scroll-snap`), in un file a richiesta (`BarCards.tsx`), senza librerie. Ordine: solo prezzo, come «I più economici qui». La precedenza a pagamento resta nell'Elenco, dove è dichiarata (D-34).
3. **Niente ciclo scheda-mappa.** Il movimento chiesto da una scheda porta un segno (`card`) fino al `moveend`: la vista si aggiorna, ma l'elenco delle schede si ricalcola solo sulle viste mosse dalla persona. Uno scorrimento causato dal codice non sceglie una scheda.
4. **Scontrino:** entra con un'animazione CSS; X, Esc e trascinamento lo fanno uscire con la Web Animations API. La durata sta in una proprietà CSS del sito: dove manca (app native) o è 0 (movimento ridotto) la chiusura è immediata come prima.
5. **Aspetto del sito in un file suo**, `src/app/styles/site.css`, importato solo da `src/app/main.tsx`: le app importano `base.css` e `app.css` e non lo vedono.
6. **Fuoco:** l'anello resta su ogni comando; si toglie dai titoli con `tabindex="-1"`, che ricevono il fuoco solo dal codice e non si possono premere.
7. **Foto d'apertura:** larga quanto lo schermo, come la mappa vera che inquadra l'Italia per larghezza, e sfumata in alto e in basso. Con `object-fit: cover` su uno schermo intero l'Italia sarebbe stata più grande che nella mappa vera e tagliata ai lati.

## Alternative scartate
- **Gruppi con il prezzo minimo («8 da 5,00»), come nel mockup:** i bar con un prezzo non vengono mai raggruppati, quindi il gruppo non avrebbe prezzi da dire.
- **Gestori verificati per primi nelle schede:** scartata da Roberto; chi scorre cerca il prezzo più basso.
- **Una libreria per caroselli o fogli:** peso e dipendenze per ciò che il browser fa già.
- **Segnaposto come elementi HTML per animarli:** centinaia di nodi mossi a ogni fotogramma; restano disegnati nella mappa.

## Conseguenze
Dal segnaposto con il prezzo allo scontrino i tocchi sono 2 invece di 1; «È cambiato» e «Segnala un errore» costano un tocco in più. Su schermi alti meno di 500 px le schede non ci sono e resta l'Elenco.
