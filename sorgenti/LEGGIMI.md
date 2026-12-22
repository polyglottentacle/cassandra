# Sorgenti di Cassandra

`index.html` è generato: non modificarlo a mano. Si cambiano questi file.

| File | Cosa contiene |
|---|---|
| `pagina.html` | struttura e stile della pagina |
| `../pizia.js` | lettura della chat, conti e giudizio |
| `lingue.js` | traduzioni inglese, olandese, spagnolo, portoghese, francese, tedesco |
| `app.js` | quello che si vede e si tocca, consenso compreso |

Dopo una modifica:

1. alza la versione in `app.js` (`PROVA.versione`) e in `../sw.js` (`VERSIONE`): devono coincidere;
2. `node sorgenti/unisci.cjs` ricompone `index.html`;
3. `node sorgenti/unisci.cjs --controlla` verifica che sia allineato.

Pubblicare vuol dire portare le modifiche sul ramo `main`.

In `lingue.js` spagnolo, portoghese, francese e tedesco sono liste a parte, nello stesso ordine delle frasi: ogni frase nuova va aggiunta in tutte, nella stessa posizione. Se una lista è più corta l'app si ferma e lo dice.

`node sorgenti/prova-motore.cjs` controlla che il motore riconosca avvisi, date e parole dei vari Paesi.
