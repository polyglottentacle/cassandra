// Prove del dossier: node sorgenti/prova-dossier.cjs
const P = require('../pizia.js'), D = require('./dossier.js'), L = require('./lingue.js'), fs = require('fs'), path = require('path');
let ok = 0, ko = 0; const v = (n, c, x) => { if (c) ok++; else { ko++; console.log('  NO', n, x === undefined ? '' : JSON.stringify(x)); } };
D.FRASI.forEach((f) => { v('7 lingue: ' + f[0], f.length === 7 && f.every((x) => x && x.trim())); const s = (x) => [...new Set(x.match(/\{\d\}/g) || [])].sort().join(); f.forEach((x) => v('segnaposto: ' + x, s(x) === s(f[0]))); });
v('nessuna frase doppia', new Set(D.FRASI.map((f) => f[0])).size === D.FRASI.length);
const mie = new Set(D.FRASI.map((f) => f[0])); const app = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
[...app.matchAll(/\bdt\('((?:[^'\\]|\\.)+)'/g)].forEach((m) => v('frase usata nell\'app: ' + m[1], mie.has(m[1].replace(/\\'/g, "'"))));
for (const l of ['it', 'en', 'nl', 'es', 'pt', 'fr', 'de']) {
  P.lingua(l === 'it' ? null : L[l]); D.lingua(l);
  const let_ = P.leggi(D.esempio(l)), st = P.statistiche(let_), d = D.calcola(let_, st);
  v(l + ' due persone', st.autori.length === 2, st.autori.length);
  v(l + ' prime volte 7', d.prime.length === 7, d.prime.map((x) => x.id));
  v(l + ' silenzio 10 giorni rotto da Leo', d.ritorni.length === 1 && d.ritorni[0].autore === 'Leo' && d.ritorni[0].giorni === 10, d.ritorni);
  v(l + ' maratona', d.maratona && d.maratona.messaggi === 94, d.maratona); v(l + ' frasi fisse', d.frasi.length === 2, d.frasi); v(l + ' confronto', d.confronto && d.confronto.giorni === 90);
  v(l + ' righe confronto', D.righeConfronto(d.confronto).length >= 5, D.righeConfronto(d.confronto));
  const s = D.scene({ st }, d, P.verdetto(st, 'Coppia')); v(l + ' nove scene', s.length === 9, s.length);
  v(l + ' stessa chat ogni volta', D.esempio(l) === D.esempio(l));
  console.log(l, P.verdetto(st, 'Coppia').punti, P.verdetto(st, 'Coppia').titolo, st.totale);
}
// chat minuscole: niente si rompe e niente si inventa
P.lingua(null); D.lingua('it');
for (const c of ['23/11/26, 07:23 - Ana: ciao', '23/11/26, 07:23 - Ana: ciao\n24/11/26, 07:23 - Leo: ehi']) { const x = P.leggi(c), st = P.statistiche(x), d = D.calcola(x, st), s = D.scene({ st }, d, P.verdetto(st)); v('chat minuscola', !d.confronto && !d.maratona && !d.prime.length && !d.ritorni.length && d.corta && s.length === (st.autori.length > 1 ? 4 : 3), s.length); }
console.log(ok + ' ok, ' + ko + ' no'); process.exit(ko ? 1 : 0);
