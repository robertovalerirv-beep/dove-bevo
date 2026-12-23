# Pagina: Scheda bar — override di MASTER

Riferimento: `docs/brand/mockup/2-scheda-bar.png`, `docs/brand/components/Scontrino/`.

- **Forma**: foglio dal basso (`radius-lg`) con dentro lo **scontrino** (`ReceiptSheet`): fondo `surface`, bordo inferiore seghettato con `mask-image` SVG `data:` nel CSS. Il bar selezionato sulla mappa diventa un tappo. URL `/bar/<key>` invariato, anche a freddo; si chiude con "Chiudi" ed Esc.
- **Intestazione**: nome in `title`, tipo e città in `caption` `ink-muted`, indirizzo.
- **Righe di prezzo**: icona del drink, nome e formato, `PricePill` a destra; sotto in `meta` la data (solo giorno) e le conferme ("12 OTT · 3 CONFERME"); "HH" e "DA CONFERMARE" in `meta`. Al massimo 5 righe, poi "Vedi tutti".
- **In verifica** (D-10): sezione separata con titolo e una riga di spiegazione, righe con solo "Confermo".
- **Entrata e uscita** (SPEC 1.25): lo scontrino sale dal basso, si chiude con la X, Esc e trascinando la maniglia; nessun anello attorno al nome del bar. Il prezzo appena salvato si evidenzia una volta.
- **Azioni** (SPEC 1.25): "Confermo" è il segno di spunta 48 px sulla riga; "Modifica o segnala" apre "È cambiato" e "Segnala un errore"; primario `spritz` "Aggiungi un prezzo qui" (uno solo per schermata) e "Indicazioni". Piè con Privacy e Regole.
