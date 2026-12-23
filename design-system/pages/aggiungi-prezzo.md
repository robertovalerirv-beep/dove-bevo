# Pagina: Aggiungi prezzo — override di MASTER

Riferimento: `docs/brand/mockup/3-segna-prezzo.png`, `4-segnato.png`. Il bottone resta "Aggiungi prezzo" (A7.4); 4 tocchi più le cifre (SPEC 2.2).

- **Avanzamento** in tre tratti in alto (Bar · Drink · Prezzo), tratto attivo `spritz`; "Indietro" a sola icona 48 px.
- **Passo Bar**: i 5 più vicini come righe 64 px; "Cerca per nome"; in fondo i bar "Nuovo, da confermare" e "Non trovi il bar?". Tocco = passo successivo.
- **Passo Drink**: griglia di riquadri ≥ 96×88 px con icona del kit e nome; formato preselezionato scritto sotto, cambiabile senza costo di tocchi.
- **Passo Prezzo**: bar e drink come chip modificabili in alto; domanda `title` "Quanto l'hai pagato?" (dalla SPEC 1.19, era `display`); campo `inputmode="decimal"` in `price-lg` (32 px, era `price-xl`) alto 56 px con suffisso €, focus automatico; nell'intestazione il nome del bar in `subtitle` e "Indietro" a sola freccia (ADR 0049); "GIÀ VISTI IN ZONA · TOCCA PER USARLO" in `meta` con i prezzi della cella per lo stesso drink e formato come `PricePill` toccabili (un tocco = cifre compilate); con ≥ 5 prezzi la riga "In zona lo spritz va da X a Y €. Mediana Z €." in `caption`; interruttore "Prezzo da happy hour" (`role="switch"`, 48 px); primario "Salva X €" in basso. Errori sotto il campo, `aria-live="assertive"`.
- **Dopo Salva** (SPEC 1.20, ADR 0052): nessun riquadro. Il foglio si chiude e si apre la scheda del bar con il prezzo; «Prezzo salvato» è solo annunciato allo screen reader e il fuoco va sul nome del bar. Prezzo uguale già presente: una riga «Grazie, il prezzo inserito da te conferma il prezzo che era già presente.» che sparisce da sola. Errori: il passo Prezzo si riapre con le cifre e il motivo preciso. Un tocco su un prezzo già visto mette le cifre nel campo, poi «Salva».
- **Righello** (SPEC 1.25): con almeno 5 prezzi, sotto i prezzi già visti, minimo, mediana e massimo della zona; il punto `spritz` segue le cifre mentre si scrivono.
