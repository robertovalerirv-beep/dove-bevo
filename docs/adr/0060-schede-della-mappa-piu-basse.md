# 0060 · Schede della mappa più basse: nome, prezzo e righello

- **Stato:** decisa da Roberto il 30/12/2026 in chat, su schermate di prova · **Data:** 2026-12-30 · SPEC 1.27, tag `spec-approved-21`: cambia la verifica MP-02. Rivede l'ADR 0058 (contenuto delle schede). Non cambia schema, API, D1, scritture e app native.

## Contesto
La mappa deve essere la parte predominante. Sull'iPhone di Roberto (pagina di 393×695 px in Safari) la parte di mappa libera tra i controlli in alto e la legenda era il 49% dell'altezza. La scheda pesava più di tutto: 122 px su tre righe, e spinge in su legenda e attribuzioni.

## Decisione
1. La scheda ha una riga con nome e prezzo e, sotto, il righello a tutta larghezza: circa 60 px. L'indirizzo e il tipo di locale si leggono aprendo il bar.
2. Restano, accanto al righello, il nome del drink se i drink scelti sono più di uno (altrimenti il prezzo sarebbe ambiguo) e «da confermare» oltre 90 giorni (7.1). Se non ci stanno, il righello va sotto.
3. La legenda perde il margine verticale; il testo resta della stessa misura.

## Alternative scartate
- **Indirizzo e righello sulla stessa riga:** 66 px, ma su un telefono stretto l'indirizzo diventava «Via Poll…», oppure il righello perdeva le cifre.
- **Togliere la legenda o le attribuzioni:** la prima spiega i segni (D-12), le seconde sono obbligatorie (SPEC 2.8).

## Conseguenze
Due bar con lo stesso nome si distinguono solo dalla posizione sulla mappa. Un nome lungo finisce con i puntini.
