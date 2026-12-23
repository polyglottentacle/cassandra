// node pagamento/pronta.cjs · dice se la versione a pagamento si può pubblicare
const t = require('fs').readFileSync(require('path').join(__dirname, '..', 'index.html'), 'utf8');
const m = /const PREMIUM = \{ link: '([^']*)', verifica: '([^']*)'/.exec(t), manca = [];
if (!m) manca.push('il blocco PREMIUM non si trova');
else {
  if (!/^https:\/\/buy\.stripe\.com\/(?!test_)[A-Za-z0-9]+$/.test(m[1])) manca.push('link di pagamento vero di Stripe');
  if (!/^https:\/\/[a-z]{20}\.supabase\.co\/functions\/v1\/[\w-]+$/.test(m[2])) manca.push('indirizzo del servizio di verifica');
}
if (manca.length) { console.error('NON pubblicare. Manca: ' + manca.join('; ')); process.exit(1); }
console.log('Link e verifica presenti. Restano la prova con un pagamento vero e il sì di chi pubblica.');
