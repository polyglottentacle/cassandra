/* Cassandra · ricompone index.html dai sorgenti.
   node sorgenti/unisci.cjs             scrive index.html
   node sorgenti/unisci.cjs --controlla  non scrive: dice se index.html è allineato ai sorgenti */
const fs = require('fs'), path = require('path');
const QUI = __dirname, RADICE = path.join(QUI, '..');
const leggi = (...p) => fs.readFileSync(path.join(...p), 'utf8');
function fermo(testo) { console.error('ERRORE: ' + testo); process.exit(1); }

let pagina = leggi(QUI, 'pagina.html');
const FILE = { motore: path.join(RADICE, 'pizia.js'), lingue: path.join(QUI, 'lingue.js'), dossier: path.join(QUI, 'dossier.js'), app: path.join(QUI, 'app.js') };
for (const nome of Object.keys(FILE)) {
  const segno = '/*' + nome.toUpperCase() + '-QUI*/';
  const parti = pagina.split(segno);
  if (parti.length !== 2) fermo('in pagina.html il segno ' + segno + ' deve comparire una volta sola');
  const codice = leggi(FILE[nome]);
  try { new Function(codice); } catch (e) { fermo(nome + '.js non è valido: ' + e.message); }
  if (/<\/script/i.test(codice)) fermo(nome + '.js contiene </script: chiuderebbe la pagina a metà');
  const S = nome.toUpperCase();
  pagina = parti[0] + '/*' + S + '-INIZIO*/\n' + codice + '/*' + S + '-FINE*/' + parti[1];
}

// la versione sta in due posti: se non coincide i telefoni possono tenere la copia vecchia
const vApp = (/versione: '([^']+)'/.exec(pagina) || [])[1], vSw = (/VERSIONE = '([^']+)'/.exec(leggi(RADICE, 'sw.js')) || [])[1];
if (!vApp || vApp !== vSw) fermo('versione diversa: app.js ha ' + vApp + ', sw.js ha ' + vSw);

const uscita = path.join(RADICE, 'index.html');
if (process.argv.includes('--controlla')) {
  if (!fs.existsSync(uscita) || fs.readFileSync(uscita, 'utf8') !== pagina) fermo('index.html non è allineato: lancia node sorgenti/unisci.cjs');
  console.log('index.html è allineato ai sorgenti (' + vApp + ')');
} else {
  fs.writeFileSync(uscita, pagina);
  console.log('index.html scritto (' + vApp + ')');
}
