# Cassandra a pagamento

Copia separata della versione gratuita 25, con in più il blocco a 2,99 €. La versione gratuita resta su `main` e non si tocca.

- Gratis: il giudizio, le prime 3 frasi di ogni ricerca, le prime 3 scene del film, una prima volta e il dossier intero della chat d'esempio.
- Con 2,99 € una volta sola, il dossier: film completo da salvare (immagini e video), prime volte, ieri e oggi, ritorni, frase di sempre, tutte le frasi, stampa in PDF.
- Prove: `node sorgenti/prova-motore.cjs` e `node sorgenti/prova-dossier.cjs`.
- Memoria, contatore (`cassandra-premium`) e indirizzo sono separati da quelli della gratuita.

## Per accenderla
1. Conto Stripe attivo (lo apre il titolare).
2. Prodotto da 2,99 € e Payment Link, con ritorno a `https://polyglottentacle.github.io/cassandra-premium/?pagato={CHECKOUT_SESSION_ID}`.
3. `verifica-stripe.ts` come funzione Supabase, con i segreti `STRIPE_CHIAVE` (chiave limitata, sola lettura di Checkout Sessions) e `STRIPE_LINK`. Mai nel sito.
4. `link` e `verifica` in `sorgenti/app.js`, poi `node sorgenti/unisci.cjs`.
5. `cassandra-premium` tra i progetti del contatore; togliere `noindex` da `sorgenti/pagina.html`.
6. `node pagamento/pronta.cjs`, poi una prova con un pagamento vero.
