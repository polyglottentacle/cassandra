/* Cassandra · la pagina: disegna il responso, le pagine, le lingue.
   Le frasi sono scritte in italiano dentro t(): lingue.js le traduce in inglese e olandese.
   Questo file viene incollato dentro index.html da prove/unisci.cjs. */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const t = Pizia.t;
  const dt = Dossier.t; // le frasi del dossier stanno in dossier.js
  Object.keys(PiziaLingue).forEach((l) => { const i = ['it', 'en', 'nl', 'es', 'pt', 'fr', 'de'].indexOf(l); if (i > 0) Dossier.FRASI.forEach((f) => { PiziaLingue[l][f[0]] = PiziaLingue[l][f[0]] || f[i]; }); });
  const K = (it) => it; // frase tradotta più tardi con t(variabile)
  const CHIAVE = 'cassandraPremium.responsi', CHIAVE_LINGUA = 'pizia.lingua', CHIAVE_PREMIUM = 'cassandraPremium.pagato', CHIAVE_ACQUISTO = 'cassandraPremium.acquisto';
  const ETICHETTE = [K('Coppia'), K('Crush'), K('Famiglia'), K('Amicizia'), K('Lavoro')]; // in memoria restano in italiano
  const PAGINE = [['giudizio', K('Giudizio')], ['frasi', K('Frasi')], ['numeri', K('Numeri')], ['tempo', K('Tempo')], ['chiedi', K('Chiedi')], ['dossier', K('Dossier')]];
  const LINGUE = { it: 'it-IT', en: 'en-GB', nl: 'nl-NL', es: 'es-ES', pt: 'pt-BR', fr: 'fr-FR', de: 'de-DE' };
  const MAX_NOMI = 6;
  // Versione a pagamento. link = Payment Link di Stripe; verifica = indirizzo del servizio che conferma il pagamento.
  // Finché link è '#premium' il blocco si vede ma non si può ancora pagare: non pubblicare.
  const PREMIUM = { link: '#premium', verifica: 'https://itnueqnmnbaphckdonjn.supabase.co/functions/v1/verifica-pagamento', prezzo: '2,99 €', gratis: 3 };

  // Contatore anonimo: aggiunge 1 ai totali del giorno (aperture, chat lette, usi, ritorni, condivisioni, errori), divisi per Paese,
  // lingua, tipo di dispositivo, provenienza e ora. Ogni divisione è un totale a parte: non si ricollegano. Mai la chat, i nomi o un codice.
  // Sul dispositivo restano solo le cose già contate, per non contarle due volte. Si spegne da privacy.html o con Global Privacy Control.
  const CONTA = { indirizzo: 'https://itnueqnmnbaphckdonjn.supabase.co', chiave: 'sb_publishable_a9N78fLjSYED6aUbjL-uQQ_TOCGWq-l' };
  // Il Paese si ricava qui dal fuso orario del dispositivo: parte solo la sigla, mai la posizione né l'indirizzo IP.
  const FUSI = 'AD:Europe/Andorra AE:Asia/Dubai AF:Asia/Kabul AG:America/Antigua AI:America/Anguilla AL:Europe/Tirane AM:Asia/Yerevan AO:Africa/Luanda AQ:Antarctica/Casey,Antarctica/Davis,Antarctica/DumontDUrville,Antarctica/Mawson,Antarctica/McMurdo,Antarctica/Palmer,Antarctica/Rothera,Antarctica/South_Pole,Antarctica/Syowa,Antarctica/Troll,Antarctica/Vostok AR:America/Argentina/Buenos_Aires,America/Argentina/Catamarca,America/Argentina/ComodRivadavia,America/Argentina/Cordoba,America/Argentina/Jujuy,America/Argentina/La_Rioja,America/Argentina/Mendoza,America/Argentina/Rio_Gallegos,America/Argentina/Salta,America/Argentina/San_Juan,America/Argentina/San_Luis,America/Argentina/Tucuman,America/Argentina/Ushuaia,America/Buenos_Aires,America/Catamarca,America/Cordoba,America/Jujuy,America/Mendoza,America/Rosario AS:Pacific/Pago_Pago,Pacific/Samoa,US/Samoa AT:Europe/Vienna AU:Antarctica/Macquarie,Australia/ACT,Australia/Adelaide,Australia/Brisbane,Australia/Broken_Hill,Australia/Canberra,Australia/Currie,Australia/Darwin,Australia/Eucla,Australia/Hobart,Australia/LHI,Australia/Lindeman,Australia/Lord_Howe,Australia/Melbourne,Australia/NSW,Australia/North,Australia/Perth,Australia/Queensland,Australia/South,Australia/Sydney,Australia/Tasmania,Australia/Victoria,Australia/West,Australia/Yancowinna AW:America/Aruba AX:Europe/Mariehamn AZ:Asia/Baku BA:Europe/Sarajevo BB:America/Barbados BD:Asia/Dacca,Asia/Dhaka BE:Europe/Brussels BF:Africa/Ouagadougou BG:Europe/Sofia BH:Asia/Bahrain BI:Africa/Bujumbura BJ:Africa/Porto-Novo BL:America/St_Barthelemy BM:Atlantic/Bermuda BN:Asia/Brunei BO:America/La_Paz BQ:America/Kralendijk BR:America/Araguaina,America/Bahia,America/Belem,America/Boa_Vista,America/Campo_Grande,America/Cuiaba,America/Eirunepe,America/Fortaleza,America/Maceio,America/Manaus,America/Noronha,America/Porto_Acre,America/Porto_Velho,America/Recife,America/Rio_Branco,America/Santarem,America/Sao_Paulo,Brazil/Acre,Brazil/DeNoronha,Brazil/East,Brazil/West BS:America/Nassau BT:Asia/Thimbu,Asia/Thimphu BW:Africa/Gaborone BY:Europe/Minsk BZ:America/Belize CA:America/Atikokan,America/Blanc-Sablon,America/Cambridge_Bay,America/Coral_Harbour,America/Creston,America/Dawson,America/Dawson_Creek,America/Edmonton,America/Fort_Nelson,America/Glace_Bay,America/Goose_Bay,America/Halifax,America/Inuvik,America/Iqaluit,America/Moncton,America/Montreal,America/Nipigon,America/Pangnirtung,America/Rainy_River,America/Rankin_Inlet,America/Regina,America/Resolute,America/St_Johns,America/Swift_Current,America/Thunder_Bay,America/Toronto,America/Vancouver,America/Whitehorse,America/Winnipeg,America/Yellowknife,Canada/Atlantic,Canada/Central,Canada/Eastern,Canada/Mountain,Canada/Newfoundland,Canada/Pacific,Canada/Saskatchewan,Canada/Yukon CC:Indian/Cocos CD:Africa/Kinshasa,Africa/Lubumbashi CF:Africa/Bangui CG:Africa/Brazzaville CH:Europe/Zurich CI:Africa/Abidjan CK:Pacific/Rarotonga CL:America/Coyhaique,America/Punta_Arenas,America/Santiago,Chile/Continental,Chile/EasterIsland,Pacific/Easter CM:Africa/Douala CN:Asia/Chongqing,Asia/Chungking,Asia/Harbin,Asia/Kashgar,Asia/Shanghai,Asia/Urumqi CO:America/Bogota CR:America/Costa_Rica CU:America/Havana CV:Atlantic/Cape_Verde CW:America/Curacao CX:Indian/Christmas CY:Asia/Famagusta,Asia/Nicosia,Europe/Nicosia CZ:Europe/Prague DE:Europe/Berlin,Europe/Busingen DJ:Africa/Djibouti DK:Europe/Copenhagen DM:America/Dominica DO:America/Santo_Domingo DZ:Africa/Algiers EC:America/Guayaquil,Pacific/Galapagos EE:Europe/Tallinn EG:Africa/Cairo EH:Africa/El_Aaiun ER:Africa/Asmara,Africa/Asmera ES:Africa/Ceuta,Atlantic/Canary,Europe/Madrid ET:Africa/Addis_Ababa FI:Europe/Helsinki FJ:Pacific/Fiji FK:Atlantic/Stanley FM:Pacific/Chuuk,Pacific/Kosrae,Pacific/Pohnpei,Pacific/Ponape,Pacific/Truk,Pacific/Yap FO:Atlantic/Faeroe,Atlantic/Faroe FR:Europe/Paris GA:Africa/Libreville GB:Europe/Belfast,Europe/London GD:America/Grenada GE:Asia/Tbilisi GF:America/Cayenne GG:Europe/Guernsey GH:Africa/Accra GI:Europe/Gibraltar GL:America/Danmarkshavn,America/Godthab,America/Nuuk,America/Scoresbysund,America/Thule GM:Africa/Banjul GN:Africa/Conakry GP:America/Guadeloupe GQ:Africa/Malabo GR:Europe/Athens GS:Atlantic/South_Georgia GT:America/Guatemala GU:Pacific/Guam GW:Africa/Bissau GY:America/Guyana HK:Asia/Hong_Kong HN:America/Tegucigalpa HR:Europe/Zagreb HT:America/Port-au-Prince HU:Europe/Budapest ID:Asia/Jakarta,Asia/Jayapura,Asia/Makassar,Asia/Pontianak,Asia/Ujung_Pandang IE:Europe/Dublin IL:Asia/Jerusalem,Asia/Tel_Aviv IM:Europe/Isle_of_Man IN:Asia/Calcutta,Asia/Kolkata IO:Indian/Chagos IQ:Asia/Baghdad IR:Asia/Tehran IS:Atlantic/Reykjavik IT:Europe/Rome JE:Europe/Jersey JM:America/Jamaica JO:Asia/Amman JP:Asia/Tokyo KE:Africa/Nairobi KG:Asia/Bishkek KH:Asia/Phnom_Penh KI:Pacific/Enderbury,Pacific/Kanton,Pacific/Kiritimati,Pacific/Tarawa KM:Indian/Comoro KN:America/St_Kitts KP:Asia/Pyongyang KR:Asia/Seoul KW:Asia/Kuwait KY:America/Cayman KZ:Asia/Almaty,Asia/Aqtau,Asia/Aqtobe,Asia/Atyrau,Asia/Oral,Asia/Qostanay,Asia/Qyzylorda LA:Asia/Vientiane LB:Asia/Beirut LC:America/St_Lucia LI:Europe/Vaduz LK:Asia/Colombo LR:Africa/Monrovia LS:Africa/Maseru LT:Europe/Vilnius LU:Europe/Luxembourg LV:Europe/Riga LY:Africa/Tripoli MA:Africa/Casablanca MC:Europe/Monaco MD:Europe/Chisinau,Europe/Tiraspol ME:Europe/Podgorica MF:America/Marigot MG:Indian/Antananarivo MH:Pacific/Kwajalein,Pacific/Majuro MK:Europe/Skopje ML:Africa/Bamako,Africa/Timbuktu MM:Asia/Rangoon,Asia/Yangon MN:Asia/Choibalsan,Asia/Hovd,Asia/Ulaanbaatar,Asia/Ulan_Bator MO:Asia/Macao,Asia/Macau MP:Pacific/Saipan MQ:America/Martinique MR:Africa/Nouakchott MS:America/Montserrat MT:Europe/Malta MU:Indian/Mauritius MV:Indian/Maldives MW:Africa/Blantyre MX:America/Bahia_Banderas,America/Cancun,America/Chihuahua,America/Ciudad_Juarez,America/Ensenada,America/Hermosillo,America/Matamoros,America/Mazatlan,America/Merida,America/Mexico_City,America/Monterrey,America/Ojinaga,America/Santa_Isabel,America/Tijuana,Mexico/BajaNorte,Mexico/BajaSur,Mexico/General MY:Asia/Kuala_Lumpur,Asia/Kuching MZ:Africa/Maputo NA:Africa/Windhoek NC:Pacific/Noumea NE:Africa/Niamey NF:Pacific/Norfolk NG:Africa/Lagos NI:America/Managua NL:Europe/Amsterdam NO:Europe/Oslo NP:Asia/Kathmandu,Asia/Katmandu NR:Pacific/Nauru NU:Pacific/Niue NZ:Pacific/Auckland,Pacific/Chatham OM:Asia/Muscat PA:America/Panama PE:America/Lima PF:Pacific/Gambier,Pacific/Marquesas,Pacific/Tahiti PG:Pacific/Bougainville,Pacific/Port_Moresby PH:Asia/Manila PK:Asia/Karachi PL:Europe/Warsaw PM:America/Miquelon PN:Pacific/Pitcairn PR:America/Puerto_Rico PS:Asia/Gaza,Asia/Hebron PT:Atlantic/Azores,Atlantic/Madeira,Europe/Lisbon PW:Pacific/Palau PY:America/Asuncion QA:Asia/Qatar RE:Indian/Reunion RO:Europe/Bucharest RS:Europe/Belgrade RU:Asia/Anadyr,Asia/Barnaul,Asia/Chita,Asia/Irkutsk,Asia/Kamchatka,Asia/Khandyga,Asia/Krasnoyarsk,Asia/Magadan,Asia/Novokuznetsk,Asia/Novosibirsk,Asia/Omsk,Asia/Sakhalin,Asia/Srednekolymsk,Asia/Tomsk,Asia/Ust-Nera,Asia/Vladivostok,Asia/Yakutsk,Asia/Yekaterinburg,Europe/Astrakhan,Europe/Kaliningrad,Europe/Kirov,Europe/Moscow,Europe/Samara,Europe/Saratov,Europe/Ulyanovsk,Europe/Volgograd RW:Africa/Kigali SA:Asia/Riyadh SB:Pacific/Guadalcanal SC:Indian/Mahe SD:Africa/Khartoum SE:Europe/Stockholm SG:Asia/Singapore SH:Atlantic/St_Helena SI:Europe/Ljubljana SJ:Arctic/Longyearbyen,Atlantic/Jan_Mayen SK:Europe/Bratislava SL:Africa/Freetown SM:Europe/San_Marino SN:Africa/Dakar SO:Africa/Mogadishu SR:America/Paramaribo SS:Africa/Juba ST:Africa/Sao_Tome SV:America/El_Salvador SX:America/Lower_Princes SY:Asia/Damascus SZ:Africa/Mbabane TC:America/Grand_Turk TD:Africa/Ndjamena TF:Indian/Kerguelen TG:Africa/Lome TH:Asia/Bangkok TJ:Asia/Dushanbe TK:Pacific/Fakaofo TL:Asia/Dili TM:Asia/Ashgabat,Asia/Ashkhabad TN:Africa/Tunis TO:Pacific/Tongatapu TR:Asia/Istanbul,Europe/Istanbul TT:America/Port_of_Spain TV:Pacific/Funafuti TW:Asia/Taipei TZ:Africa/Dar_es_Salaam UA:Europe/Kiev,Europe/Kyiv,Europe/Simferopol,Europe/Uzhgorod,Europe/Zaporozhye UG:Africa/Kampala UM:Pacific/Johnston,Pacific/Midway,Pacific/Wake US:America/Adak,America/Anchorage,America/Atka,America/Boise,America/Chicago,America/Denver,America/Detroit,America/Fort_Wayne,America/Indiana/Indianapolis,America/Indiana/Knox,America/Indiana/Marengo,America/Indiana/Petersburg,America/Indiana/Tell_City,America/Indiana/Vevay,America/Indiana/Vincennes,America/Indiana/Winamac,America/Indianapolis,America/Juneau,America/Kentucky/Louisville,America/Kentucky/Monticello,America/Knox_IN,America/Los_Angeles,America/Louisville,America/Menominee,America/Metlakatla,America/New_York,America/Nome,America/North_Dakota/Beulah,America/North_Dakota/Center,America/North_Dakota/New_Salem,America/Phoenix,America/Shiprock,America/Sitka,America/Yakutat,Pacific/Honolulu,US/Alaska,US/Aleutian,US/Arizona,US/Central,US/East-Indiana,US/Eastern,US/Hawaii,US/Indiana-Starke,US/Michigan,US/Mountain,US/Pacific UY:America/Montevideo UZ:Asia/Samarkand,Asia/Tashkent VA:Europe/Vatican VC:America/St_Vincent VE:America/Caracas VG:America/Tortola VI:America/St_Thomas,America/Virgin VN:Asia/Ho_Chi_Minh,Asia/Saigon VU:Pacific/Efate WF:Pacific/Wallis WS:Pacific/Apia YE:Asia/Aden YT:Indian/Mayotte ZA:Africa/Johannesburg ZM:Africa/Lusaka ZW:Africa/Harare';
  function paese() {
    try {
      const f = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const riga = FUSI.split(' ').find((r) => r.slice(3).split(',').includes(f));
      return riga ? riga.slice(0, 2) : null;
    } catch (e) { return null; }
  }
  function dispositivo() {
    const u = navigator.userAgent;
    if (/android/i.test(u)) return 'android';
    if (/iphone|ipad|ipod/i.test(u) || (/macintosh/i.test(u) && navigator.maxTouchPoints > 1)) return 'iphone';
    return /windows|macintosh|linux|cros/i.test(u) ? 'computer' : 'altro';
  }
  // Da dove arriva: il segno ?da= dei nostri link, oppure il nome del sito di partenza. Mai l'indirizzo completo.
  const FONTE = (() => {
    const q = new URLSearchParams(location.search), da = q.get('da');
    if (da && /^[a-z0-9-]{1,30}$/.test(da)) return da;
    const siti = [['facebook', /(^|\.)(facebook\.com|fb\.me|messenger\.com)$/], ['instagram', /(^|\.)instagram\.com$/], ['whatsapp', /(^|\.)(whatsapp\.com|wa\.me)$/], ['tiktok', /(^|\.)tiktok\.com$/], ['youtube', /(^|\.)(youtube\.com|youtu\.be)$/], ['google', /(^|\.)google\.[a-z.]+$/], ['linkedin', /(^|\.)(linkedin\.com|lnkd\.in)$/], ['x', /(^|\.)(twitter\.com|x\.com|t\.co)$/], ['reddit', /(^|\.)reddit\.com$/], ['telegram', /(^|\.)(telegram\.org|t\.me)$/]];
    let casa = '';
    try { casa = new URL(document.referrer).hostname; } catch (e) { /* nessun sito di partenza */ }
    const trovato = siti.find((s) => s[1].test(casa));
    if (trovato) return trovato[0];
    if (/instagram/i.test(navigator.userAgent)) return 'instagram';
    if (q.has('fbclid') || /FBAN|FBAV/.test(navigator.userAgent)) return 'facebook';
    if (navigator.standalone || matchMedia('(display-mode: standalone)').matches) return 'app';
    return !casa || casa === location.hostname ? 'diretto' : 'altro';
  })();
  const CHIAVE_CONTA = 'cassandraPremium.conta', CHIAVE_NON_CONTARE = 'pizia.nonContare';
  function conta(evento) {
    try {
      if (location.hostname !== 'polyglottentacle.github.io' || navigator.globalPrivacyControl || localStorage.getItem(CHIAVE_NON_CONTARE)) return;
      const d = new Date(), oggi = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
      const gia = JSON.parse(localStorage.getItem(CHIAVE_CONTA)) || {};
      const unaVolta = evento === 'file' || evento === 'uso' || evento === 'ritorno' || evento === 'condiviso';
      if (gia[evento] && (unaVolta || gia[evento] === oggi)) return; // aperture ed errori: al massimo uno al giorno
      if (evento === 'ritorno' && (!gia.uso || gia.uso === oggi)) return; // torna chi l'ha già usata in un altro giorno
      gia[evento] = oggi;
      localStorage.setItem(CHIAVE_CONTA, JSON.stringify(gia));
      fetch(CONTA.indirizzo + '/rest/v1/rpc/conta_tutto', { method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer', headers: { apikey: CONTA.chiave, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_progetto: 'cassandra-premium', p_evento: evento, p_paese: paese(), p_lingua: lingua, p_dispositivo: dispositivo(), p_fonte: FONTE, p_ora: d.getHours() }) }).catch(() => {});
    } catch (e) { /* senza memoria non si conta: l'app funziona lo stesso */ }
  }

  // Prova con gli amici: per chi apre Cassandra normalmente non parte niente della sua chat.
  // Solo chi apre il link con ?prova=CODICE e accetta il consenso manda eventi, risultati e chat alla regia.
  const PROVA = { indirizzo: 'https://ebpdmcrovzomixdyliju.supabase.co', chiave: 'sb_publishable_YNWHj_TiscPDI2FpC0ZKrg_Db9oeGii', versione: 'premium-2' };
  const CHIAVE_PROVA = 'pizia.prova';
  const CHIAVE_CONSENSO = 'pizia.consenso', CONSENSO = '2'; // da alzare quando cambia cosa si invia: chi era già dentro deve accettare di nuovo
  let codiceProva = null, battito = null;

  let aperto = null; // { id, etichetta, salvato, st }
  let letturaAperta = null; // i messaggi (e le foto) dell'ultima chat caricata: mai salvati
  let lingua = 'it', nf = new Intl.NumberFormat('it-IT');
  let pagina = 'giudizio', paginaVista = 'giudizio';
  let rivelato = false; // i dati si vedono solo dopo la martellata

  // memoria: solo i numeri, mai il testo dei messaggi
  function leggiArchivio() { try { return JSON.parse(localStorage.getItem(CHIAVE)) || []; } catch (e) { return []; } }
  function scriviArchivio(lista) { try { localStorage.setItem(CHIAVE, JSON.stringify(lista.slice(0, 30))); } catch (e) { /* senza memoria si usa lo stesso */ } }

  const dataLunga = (ms) => new Date(ms).toLocaleDateString(LINGUE[lingua], { day: 'numeric', month: 'long', year: 'numeric' });
  const dataCorta = (ms) => new Date(ms).toLocaleDateString(LINGUE[lingua], { day: 'numeric', month: 'short', year: 'numeric' });
  const giornoSettimana = (g, forma) => new Date(2024, 0, 1 + g).toLocaleDateString(LINGUE[lingua], { weekday: forma }); // 1/1/2024 è lunedì
  const decimale = (x) => new Intl.NumberFormat(LINGUE[lingua], { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(x);

  function el(tag, classe, testo) {
    const n = document.createElement(tag);
    if (classe) n.className = classe;
    if (testo != null) n.textContent = testo;
    return n;
  }
  function carta(colore, titolo) {
    const c = el('article', 'carta ' + colore);
    c.dataset.pagina = pagina;
    c.appendChild(el('h2', 'serif', titolo));
    $('carte').appendChild(c);
    return c;
  }
  function riga(c, chi, numero, piccolo) {
    const r = el('div', 'riga');
    r.appendChild(el('span', 'chi', chi));
    const n = el('span', 'num', numero);
    if (piccolo) { n.appendChild(document.createTextNode(' ')); n.appendChild(el('small', null, piccolo)); }
    r.appendChild(n);
    c.appendChild(r);
  }
  function titoloDi(st) {
    const nomi = st.autori.map((a) => a.nome);
    if (nomi.length <= 2) return nomi;
    return [nomi[0], t('altri {0}', nomi.length - 1)];
  }

  // ---- lingue ----
  function linguaIniziale() {
    let l = null;
    try { l = localStorage.getItem(CHIAVE_LINGUA); } catch (e) { /* senza memoria */ }
    if (!LINGUE[l]) l = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return LINGUE[l] ? l : 'en';
  }
  const originali = new Map();
  function mettiLingua(l) {
    lingua = l;
    Pizia.lingua(l === 'it' ? null : PiziaLingue[l]);
    Dossier.lingua(l);
    nf = new Intl.NumberFormat(LINGUE[l]);
    document.documentElement.lang = l;
    document.title = t('Cassandra · dice la verità sulle tue chat');
    // i testi fissi della pagina: l'italiano scritto nell'HTML è la chiave
    document.querySelectorAll('[data-t]').forEach((n) => {
      if (!originali.has(n)) originali.set(n, n.innerHTML.trim());
      n.innerHTML = t(originali.get(n)); // testi nostri, scritti in lingue.js: dentro non c'è nulla della chat
    });
    $('etichette').setAttribute('aria-label', t('Che rapporto è'));
    Array.from($('lingue').children).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lingua === l)));
  }
  function cambiaLingua(l) {
    try { localStorage.setItem(CHIAVE_LINGUA, l); } catch (e) { /* senza memoria */ }
    mettiLingua(l);
    if (aperto) mostra(aperto, true); else disegnaArchivio();
  }
  Object.keys(LINGUE).forEach((l) => {
    const b = el('button', null, l.toUpperCase());
    b.type = 'button'; b.dataset.lingua = l;
    b.setAttribute('aria-label', { it: 'Italiano', en: 'English', nl: 'Nederlands', es: 'Español', pt: 'Português', fr: 'Français', de: 'Deutsch' }[l]);
    b.onclick = () => cambiaLingua(l);
    $('lingue').appendChild(b);
  });

  // ---- prova con gli amici ----
  function chiama(nome, corpo) {
    return fetch(PROVA.indirizzo + (nome === 'cervello' ? '/functions/v1/' : '/rest/v1/rpc/') + nome, { method: 'POST', headers: { apikey: PROVA.chiave, 'Content-Type': 'application/json' }, body: JSON.stringify(corpo) }).then((r) => r.json());
  }
  function segna(tipo, dati) {
    if (!codiceProva) return Promise.resolve(null);
    return chiama('segna', { p_codice: codiceProva, p_tipo: tipo, p_dati: dati || null, p_versione: PROVA.versione, p_lingua: lingua, p_dispositivo: navigator.userAgent }).catch(() => null);
  }
  window.cassandraSegnaErrore = (testo) => { conta('errore'); segna('errore', { testo: String(testo).slice(0, 500), dove: 'pagina' }); };
  function pulisciIndirizzo() { try { history.replaceState(null, '', location.pathname); } catch (e) { /* resta com'è */ } }
  function mostraProva(attiva) { // chi è in prova lo vede sempre, e può uscire
    $('fasciaProva').hidden = !attiva;
    $('pattoCasa').hidden = attiva;
    $('pattoProva').hidden = !attiva;
  }
  function esciDallaProva() {
    codiceProva = null;
    if (battito) clearInterval(battito);
    battito = null;
    try { localStorage.removeItem(CHIAVE_PROVA); localStorage.removeItem(CHIAVE_CONSENSO); } catch (e) { /* senza memoria */ }
    mostraProva(false);
  }
  function entraInProva(codice) {
    codiceProva = codice;
    mostraProva(true);
    segna('aperta', { pagina: 'casa' }).then((ok) => {
      if (ok !== false) return;
      esciDallaProva();
      $('avvisoCasa').textContent = t('Questo invito non è più attivo.');
    });
    battito = setInterval(() => { if (document.visibilityState === 'visible') segna('viva', { pagina: aperto ? paginaVista : 'casa' }); }, 60000);
  }
  // Niente parte prima del sì. trovaCodice: l'invito già in mano, oppure quello che la regia crea sul momento (Fase 1)
  function chiediConsenso(trovaCodice) {
    const chiudi = () => { $('consenso').hidden = true; $('accettaProva').disabled = false; pulisciIndirizzo(); };
    $('consenso').hidden = false;
    $('accettaProva').onclick = async () => {
      $('accettaProva').disabled = true;
      const codice = await trovaCodice();
      if ($('consenso').hidden) return; // nel frattempo ha detto no
      chiudi();
      if (!codice || typeof codice !== 'string') { $('avvisoCasa').textContent = t('Questo invito non è più attivo.'); return; } // Fase 1 chiusa: resta l'app normale
      try { localStorage.setItem(CHIAVE_PROVA, codice); localStorage.setItem(CHIAVE_CONSENSO, CONSENSO); } catch (e) { /* vale finché la pagina resta aperta */ }
      entraInProva(codice);
    };
    $('rifiutaProva').onclick = () => { chiudi(); esciDallaProva(); };
  }
  function avviaProva() {
    const m = /[?&]prova=([\w-]{4,40})/.exec(location.search);
    const f1 = /[?&]fase1\b/.test(location.search); // Fase 1: un link unico, l'amico si iscrive da solo
    let salvato = null, consenso = null;
    try { salvato = localStorage.getItem(CHIAVE_PROVA); consenso = localStorage.getItem(CHIAVE_CONSENSO); } catch (e) { /* senza memoria */ }
    if (m && m[1] !== salvato) return chiediConsenso(() => m[1]);
    if (salvato && consenso !== CONSENSO) return chiediConsenso(() => salvato);
    if (f1 && !salvato) return chiediConsenso(() => chiama('fase1_entra', {}).catch(() => null));
    if (m || f1) pulisciIndirizzo();
    if (salvato) entraInProva(salvato);
  }
  function consegna(file, testo, r, ms) {
    if (!codiceProva) return;
    const v = Pizia.verdetto(r.st, r.etichetta);
    let risultati = { st: r.st, giudizio: { punti: v.punti, titolo: v.titolo }, ms: ms };
    if (JSON.stringify(risultati).length > 380000) risultati = { giudizio: risultati.giudizio, totale: r.st.totale, ms: ms, tagliato: true };
    segna('analisi', { totale: r.st.totale, persone: r.st.autori.length, punti: v.punti, ms: ms, peso: file.size });
    chiama('consegna', { p_codice: codiceProva, p_nome_file: file.name, p_testo: testo.length <= 6000000 ? testo : null, p_risultati: risultati })
      .then((ok) => { if (ok !== true) segna('errore', { testo: 'consegna rifiutata', dove: 'consegna' }); })
      .catch((e) => { segna('errore', { testo: String(e && e.message || e).slice(0, 300), dove: 'consegna' }); });
  }

  // ---- premium ----
  function sbloccato() {
    if (!PREMIUM.link || (aperto && aperto.esempio)) return true; // la chat d'esempio si vede tutta
    try { return localStorage.getItem(CHIAVE_PREMIUM) === '1'; } catch (e) { return false; }
  }
  const prezzo = () => (lingua === 'en' ? '€2.99' : PREMIUM.prezzo);
  // chiede al servizio se questo acquisto è pagato: parte solo il codice dell'acquisto
  async function verificaAcquisto(codice) {
    if (!PREMIUM.verifica || !/^cs_[\w-]{10,200}$/.test(codice || '')) return false;
    try {
      const risposta = await fetch(PREMIUM.verifica + '?s=' + encodeURIComponent(codice));
      if ((await risposta.json()).ok !== true) return false;
      localStorage.setItem(CHIAVE_ACQUISTO, codice); localStorage.setItem(CHIAVE_PREMIUM, '1'); // in quest'ordine: l'altra scheda si sveglia sul secondo
      return true;
    } catch (e) { return false; }
  }
  async function controllaPagamento() {
    const m = /[?&]pagato=([\w-]{10,200})/.exec(location.search);
    if (!m || !PREMIUM.verifica) return;
    const ok = await verificaAcquisto(m[1]);
    $('avvisoCasa').textContent = ok ? t('Premium attivo su questo dispositivo. Grazie!') : t('Non riesco a confermare il pagamento. Riapri il link che hai ricevuto dopo aver pagato.');
    if (!ok) return; // chi ha pagato ma è senza rete può ricaricare la stessa pagina
    try { history.replaceState(null, '', location.pathname); } catch (e) { /* resta l'indirizzo com'è */ }
  }
  // Il pagamento si apre in un'altra scheda: quando è confermato lì, questa si sblocca da sola e la chat resta caricata.
  window.addEventListener('storage', (e) => { if (e.key === CHIAVE_PREMIUM && e.newValue === '1' && aperto) mostra(aperto, true); });

  function bottone(classe, testo, fai) { const b = el('button', classe, testo); b.type = 'button'; b.onclick = fai; return b; }
  function bottonePaga(testo) {
    const a = el('a', 'bottone', testo);
    a.href = PREMIUM.link; a.target = '_blank'; a.rel = 'noopener';
    if (!/^https:/.test(PREMIUM.link)) a.onclick = (e) => { e.preventDefault(); avvisa(dt('I pagamenti non sono ancora attivi. Intanto guarda la chat d\'esempio.')); $('avviso').scrollIntoView({ block: 'center' }); };
    return a;
  }

  // ---- il dossier ----
  function dossierDi(r) {
    if (!letturaAperta || letturaAperta.id !== r.id) return null;
    if (!letturaAperta.dossier) letturaAperta.dossier = Dossier.calcola(letturaAperta.lettura, r.st);
    return letturaAperta.dossier;
  }
  const sceneDi = (r) => Dossier.scene(r, dossierDi(r), Pizia.verdetto(r.st, r.etichetta));

  let figure = null; // angelo e diavolo, pronti per la tela
  function caricaFigure() {
    if (figure) return figure;
    const una = (id) => new Promise((ok, no) => {
      const im = new Image(); im.onload = () => ok(im); im.onerror = no;
      im.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="720" viewBox="0 0 100 120">' + $(id).innerHTML + '</svg>');
    });
    figure = Promise.all([una('angelo'), una('diavolo')]).then((x) => ({ angelo: x[0], diavolo: x[1] })).catch(() => null);
    return figure;
  }

  async function consegnaFile(blob, nome) {
    const file = new File([blob], nome, { type: blob.type });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file] }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
    }
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob); link.download = nome;
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
  }

  // ---- la musica del film ----
  let audio = null, musicaSpenta = false;
  function accendiAudio() { // va chiamata dentro il tocco, altrimenti il telefono la blocca
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return null;
    try { if (!audio) audio = new A(); audio.resume(); return audio; } catch (e) { return null; }
  }
  function sottofondo(r, uscita) {
    const d = dossierDi(r), hz = 32000;
    if (!d.suono) { const x = Dossier.musica(d, Pizia.verdetto(r.st, r.etichetta).punti, hz); d.suono = audio.createBuffer(1, x.length, hz); d.suono.getChannelData(0).set(x); }
    const fonte = audio.createBufferSource(), volume = audio.createGain();
    fonte.buffer = d.suono; fonte.loop = true; volume.gain.value = 0;
    fonte.connect(volume); volume.connect(uscita); fonte.start();
    return { volume: (v, tempo) => { const g = volume.gain, ora = audio.currentTime; g.cancelScheduledValues(ora); g.setValueAtTime(g.value, ora); g.linearRampToValueAtTime(v, ora + tempo); }, ferma: () => { try { fonte.stop(); } catch (e) { /* già ferma */ } volume.disconnect(); } };
  }

  async function apriFilm(r) {
    accendiAudio();
    const tutte = sceneDi(r), libero = sbloccato(), scene = libero ? tutte : tutte.slice(0, PREMIUM.gratis);
    const fig = await caricaFigure();
    const fermo = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tornaA = document.activeElement;
    const film = document.createElement('dialog');
    film.className = 'film'; film.setAttribute('aria-label', dt('Il film della vostra chat'));
    const barre = el('div', 'barre'), palco = el('div', 'palco'), tela = document.createElement('canvas'), sotto = el('div', 'sotto');
    tela.width = 720; tela.height = 1280; tela.setAttribute('role', 'img');
    const g = tela.getContext('2d'); g.scale(720 / Dossier.LARGO, 720 / Dossier.LARGO);
    const segni = scene.concat(libero ? [] : [null]).map(() => { const i = el('i'), d = el('b'); i.appendChild(d); barre.appendChild(i); return d; });
    const DURA = Dossier.BATTUTA * 3000, ARRIVO = 2600; // ogni scena si compone in 2,6 s e resta ferma il resto
    let ora = 0, inizio = 0, passato = 0, pausa = fermo, vivo = true, registra = false;
    const muro = el('div', 'muro'); muro.hidden = true;
    if (!libero) {
      const coppia = el('div', 'eroe'); coppia.setAttribute('aria-hidden', 'true');
      coppia.innerHTML = '<svg viewBox="0 0 100 120"><use href="#angelo"/></svg><svg viewBox="0 0 100 120"><use href="#diavolo"/></svg>';
      muro.appendChild(coppia);
      muro.appendChild(el('strong', 'serif', dt('Altre {0} scene ti aspettano', tutte.length - scene.length)));
      const mancano = el('ul', 'contiene');
      tutte.slice(scene.length, scene.length + 5).forEach((x) => mancano.appendChild(el('li', null, x.titolo)));
      muro.appendChild(mancano);
      muro.appendChild(bottonePaga(dt('Sblocca il dossier · {0}', prezzo())));
      muro.appendChild(bottone('piano', dt('Vedi cosa contiene'), () => { film.close(); mostraPagina('dossier'); $('pagine').scrollIntoView(); }));
    }
    const chiudi = bottone('icona', '×', () => film.close()); chiudi.setAttribute('aria-label', dt('Chiudi il film'));
    const ferma = bottone('icona', fermo ? '▶' : 'II', () => { pausa = !pausa; aggiornaPausa(); }); ferma.hidden = fermo;
    let musica = null; try { if (audio) musica = sottofondo(r, audio.destination); } catch (e) { /* il film va anche muto */ }
    const nota = el('button', 'icona nota-musica'); nota.type = 'button'; nota.hidden = !musica;
    nota.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path class="onde" d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/><path class="muta" d="M17 9.5l5 5M22 9.5l-5 5"/></svg>';
    function aggiornaMusica() {
      const suona = musica && !musicaSpenta && !registra && (!pausa || fermo);
      if (musica) musica.volume(suona ? .55 : 0, .35);
      nota.classList.toggle('spenta', musicaSpenta); nota.setAttribute('aria-label', dt(musicaSpenta ? 'Accendi la musica' : 'Spegni la musica'));
    }
    nota.onclick = () => { musicaSpenta = !musicaSpenta; accendiAudio(); aggiornaMusica(); };
    const nascosta = () => { if (!audio) return; if (document.hidden) audio.suspend(); else audio.resume(); };
    document.addEventListener('visibilitychange', nascosta);
    function aggiornaPausa() { aggiornaMusica(); ferma.textContent = pausa ? '▶' : 'II'; ferma.setAttribute('aria-label', dt(pausa ? 'Riprendi' : 'Pausa')); inizio = performance.now() - passato; }
    const indietro = bottone('lato sx', '', () => vai(ora - 1)), avanti = bottone('lato dx', '', () => vai(ora + 1));
    indietro.setAttribute('aria-label', dt('Scena precedente')); avanti.setAttribute('aria-label', dt('Scena successiva'));
    const salvaScena = bottone('piano', dt('Salva la scena'), () => {
      const grande = document.createElement('canvas'); grande.width = Dossier.LARGO; grande.height = Dossier.ALTO;
      Dossier.disegna(grande.getContext('2d'), scene[ora], 1, fig);
      grande.toBlob((b) => { if (b) consegnaFile(b, 'cassandra-' + (ora + 1) + '.png'); }, 'image/png');
    });
    const formato = libero && window.MediaRecorder && tela.captureStream && ['video/mp4;codecs=avc1.42E01F,mp4a.40.2', 'video/mp4;codecs=avc1.42E01F,opus', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp9', 'video/webm'].find((x) => MediaRecorder.isTypeSupported(x));
    const stato = el('p', 'stato'); stato.setAttribute('role', 'status');
    let pronto = null;
    const salvaVideo = bottone('bottone', dt('Salva il video'), async () => {
      if (pronto) return consegnaFile(pronto, 'cassandra.' + (/mp4/.test(pronto.type) ? 'mp4' : 'webm'));
      accendiAudio(); registra = true; aggiornaMusica(); salvaVideo.disabled = salvaScena.disabled = true; muro.hidden = true;
      try { pronto = await registraFilm(r, scene, fig, formato, tela, g, (x) => { stato.textContent = dt('Preparo il video: {0}%. Tieni aperta questa pagina.', Math.round(x * 100)); }, () => vivo); stato.textContent = pronto ? dt('Il video è pronto') : ''; }
      catch (e) { stato.textContent = dt('Il video non è riuscito. Puoi salvare le scene una per una.'); }
      registra = false; salvaVideo.disabled = salvaScena.disabled = false;
      if (vivo) { vai(0); aggiornaPausa(); }
    });
    salvaVideo.hidden = !formato;
    function vai(n) {
      if (registra) return;
      if (n >= segni.length) { if (libero) { pausa = true; aggiornaPausa(); return; } n = segni.length - 1; }
      ora = Math.max(0, n); passato = 0; inizio = performance.now();
      const s = scene[ora];
      muro.hidden = !!s; salvaScena.hidden = !s;
      if (s) tela.setAttribute('aria-label', dt('Scena {0} di {1}: {2}', ora + 1, tutte.length, s.titolo));
      segni.forEach((b, i) => { b.style.width = i < ora ? '100%' : '0'; });
      disegnaOra();
    }
    function disegnaOra() { const s = scene[ora]; if (s) Dossier.disegna(g, s, fermo ? 1 : Math.min(1, passato / ARRIVO), fig); if (segni[ora]) segni[ora].style.width = Math.min(100, fermo || !s ? 100 : passato / DURA * 100) + '%'; }
    function giro() {
      if (!vivo) return;
      if (!registra && !pausa && scene[ora]) {
        passato = performance.now() - inizio;
        disegnaOra();
        if (passato >= DURA) { if (ora === segni.length - 1) { pausa = true; aggiornaPausa(); } else vai(ora + 1); }
      }
      requestAnimationFrame(giro);
    }
    film.onkeydown = (e) => { if (e.key === 'ArrowRight') vai(ora + 1); else if (e.key === 'ArrowLeft') vai(ora - 1); };
    film.onclose = () => { vivo = false; document.removeEventListener('visibilitychange', nascosta); if (musica) { musica.volume(0, .25); setTimeout(musica.ferma, 300); } film.remove(); if (tornaA && tornaA.focus) tornaA.focus(); };
    palco.append(tela, indietro, avanti, muro);
    const testa = el('div', 'testa'); testa.append(barre, nota, ferma, chiudi);
    const tasti = el('div', 'tasti'); tasti.append(salvaScena, salvaVideo);
    sotto.append(tasti, stato, el('p', 'nota', dt('Le scene contengono nomi e frasi della chat: chiedi il permesso prima di pubblicarle.')));
    film.append(testa, palco, sotto);
    document.body.appendChild(film);
    aggiornaPausa(); film.showModal(); vai(0); giro();
  }
  // Il film diventa un video in tempo reale, sul dispositivo: 3,4 secondi a scena.
  function registraFilm(r, scene, fig, formato, tela, g, avanza, vivo) {
    return new Promise((ok, no) => {
      const flusso = tela.captureStream(30);
      let presa = null, musica = null;
      try { if (audio) { presa = audio.createMediaStreamDestination(); musica = sottofondo(r, presa); presa.stream.getAudioTracks().forEach((x) => flusso.addTrack(x)); } } catch (e) { /* video senza musica */ }
      const attesa = () => { if (reg.state === 'recording' && document.hidden) reg.pause(); else if (reg.state === 'paused' && !document.hidden) reg.resume(); };
      document.addEventListener('visibilitychange', attesa);
      const pezzi = [], reg = new MediaRecorder(flusso, { mimeType: formato, videoBitsPerSecond: 5000000 });
      const PASSO = Dossier.BATTUTA * 2000, tutto = PASSO * scene.length;
      let annullato = false;
      reg.ondataavailable = (e) => { if (e.data.size) pezzi.push(e.data); };
      reg.onerror = (e) => no(e.error || e);
      reg.onstop = () => { document.removeEventListener('visibilitychange', attesa); if (musica) musica.ferma(); flusso.getTracks().forEach((x) => x.stop()); if (annullato) ok(null); else if (!pezzi.length) no(new Error('vuoto')); else ok(new Blob(pezzi, { type: formato.split(';')[0] })); };
      Dossier.disegna(g, scene[0], 0, fig);
      reg.start(1000);
      if (musica) musica.volume(.9, .3);
      let sfuma = false;
      // il tempo avanza al massimo di 100 ms a fotogramma: se la pagina va in secondo piano il video aspetta invece di saltare
      let fatto = 0, prima = performance.now();
      (function quadro() {
        if (!vivo()) { annullato = true; reg.stop(); return; }
        const adesso = performance.now(); fatto += Math.min(100, adesso - prima); prima = adesso;
        if (fatto >= tutto) { avanza(1); setTimeout(() => reg.stop(), 200); return; }
        if (musica && !sfuma && fatto > tutto - 1600) { sfuma = true; musica.volume(0, 1.5); }
        const n = Math.floor(fatto / PASSO);
        Dossier.disegna(g, scene[n], Math.min(1, (fatto - n * PASSO) / 2300), fig);
        avanza(fatto / tutto);
        requestAnimationFrame(quadro);
      })();
    });
  }

  function cartaFilm(r, d) {
    const c = carta('giostra locandina', dt('Il film della vostra chat'));
    const n = sceneDi(r).length;
    c.appendChild(el('p', 'intro', sbloccato() ? dt('La vostra storia in {0} scene. Puoi salvarle come immagini o come video.', n) : dt('La vostra storia in {0} scene, dalla prima parola al giudizio.', n)));
    const fila = el('div', 'fila'); fila.setAttribute('aria-hidden', 'true');
    caricaFigure().then((fig) => sceneDi(r).slice(0, 3).forEach((s) => { const q = document.createElement('canvas'); q.width = 270; q.height = 480; const g = q.getContext('2d'); g.scale(.25, .25); Dossier.disegna(g, s, 1, fig); fila.appendChild(q); }));
    c.appendChild(fila);
    c.appendChild(el('p', 'nota', dt('La musica nasce dalla vostra chat: ogni nota della melodia è un messaggio. Chi scrive sceglie lo strumento, la lunghezza sceglie la nota.')));
    c.appendChild(bottone('bottone guardaFilm', dt('Guarda il film'), () => apriFilm(r)));
    return c;
  }
  function primaVolta(x) {
    const box = el('div', 'volta');
    box.appendChild(el('strong', null, dt(x.titolo)));
    box.appendChild(el('span', 'quando', dt('{0}, {1}', x.autore, Dossier.data(x.quando))));
    box.appendChild(el('p', 'detto', x.testo.length > 240 ? x.testo.slice(0, 240) + '…' : x.testo));
    return box;
  }
  function elencoDossier(r, d) {
    const u = el('ul', 'contiene');
    [dt('un film di {0} scene con la vostra musica, da salvare', sceneDi(r).length),
      d.prime.length === 1 ? dt('1 prima volta, con data e frase') : d.prime.length && dt('{0} prime volte, con data e frase', d.prime.length),
      d.confronto && dt('il confronto tra ieri e oggi'),
      d.ritorni.length === 1 ? dt('1 ritorno dopo il silenzio') : d.ritorni.length && dt('{0} ritorni dopo il silenzio', d.ritorni.length),
      dt('tutte le frasi di ogni ricerca'), dt('il dossier da stampare o salvare in PDF')].filter(Boolean).forEach((x) => u.appendChild(el('li', null, x)));
    return u;
  }
  function muroDossier(r, d) {
    const c = carta('oro offerta', dt('Il dossier completo'));
    if (d.corta) c.appendChild(el('p', 'fatto', dt('Questa chat è corta: il dossier avrà poco da raccontare. Ti consiglio di provarne una più lunga.')));
    c.appendChild(el('p', 'nota', dt('In questa chat ho trovato:')));
    c.appendChild(elencoDossier(r, d));
    c.appendChild(bottonePaga(dt('Sblocca il dossier · {0}', prezzo())));
    c.appendChild(el('p', 'nota', dt('Paghi una volta e vale per tutte le tue chat su questo dispositivo. Nessun abbonamento.') + ' ' + t('Si paga una volta sola. La chat resta sul tuo dispositivo: chi incassa non riceve nessun messaggio.').split('. ').slice(1).join('. ')));
    const gia = el('details', 'gia'), s = el('summary', null, dt('Ho già pagato')), modulo = el('form', 'cercaRiga'), campo = el('input'), esito = el('p', 'nota');
    campo.type = 'text'; campo.placeholder = dt('Incolla il link del tuo acquisto'); campo.setAttribute('aria-label', campo.placeholder); campo.autocomplete = 'off';
    const vai = el('button', 'bottone', dt('Attiva')); vai.type = 'submit'; esito.setAttribute('role', 'status');
    modulo.append(campo, vai); gia.append(s, modulo, esito); c.appendChild(gia);
    modulo.onsubmit = async (e) => {
      e.preventDefault(); vai.disabled = true;
      const m = /cs_[\w-]{10,200}/.exec(campo.value), ok = m && await verificaAcquisto(m[0]);
      vai.disabled = false;
      if (ok) mostra(r, true); else esito.textContent = t('Non riesco a confermare il pagamento. Riapri il link che hai ricevuto dopo aver pagato.');
    };
  }
  function tabellaConfronto(d) {
    const tab = el('table', 'confronto'), testa = el('tr');
    ['', dt('prima'), dt('adesso')].forEach((x) => { const h = el(x ? 'th' : 'td', null, x); if (x) h.scope = 'col'; testa.appendChild(h); });
    tab.appendChild(testa);
    Dossier.righeConfronto(d.confronto).forEach((x) => { const tr = el('tr'), h = el('th', null, x[0]); h.scope = 'row'; tr.append(h, el('td', null, x[1]), el('td', null, x[2])); tab.appendChild(tr); });
    return tab;
  }
  function paginaDossier(r) {
    pagina = 'dossier';
    const d = dossierDi(r);
    if (!d) { carta('marmo', dt('Il dossier completo')).appendChild(el('p', 'fatto', dt('Per il dossier ricarica il file: Cassandra non conserva i messaggi.'))); return; }
    const libero = sbloccato();
    cartaFilm(r, d);
    let c;
    if (d.prime.length) {
      c = carta('terracotta', dt('Le prime volte'));
      (libero ? d.prime : d.prime.slice(0, 1)).forEach((x) => c.appendChild(primaVolta(x)));
      if (!libero && d.prime.length > 1) { const u = el('ul', 'contiene'); d.prime.slice(1).forEach((x) => u.appendChild(el('li', null, dt(x.titolo)))); c.appendChild(el('p', 'chi2', dt('Nel dossier completo'))); c.appendChild(u); }
      c.appendChild(el('p', 'nota', dt('Cassandra cerca le parole, non il contesto: leggi la frase prima di festeggiare.')));
    }
    if (!libero) { muroDossier(r, d); return; }
    if (d.confronto) {
      c = carta('egeo', dt('Ieri e oggi'));
      c.appendChild(el('p', 'nota', dt('I primi {0} giorni a confronto con gli ultimi {0}.', d.confronto.giorni)));
      c.appendChild(tabellaConfronto(d));
    }
    if (d.ritorni.length) {
      c = carta('marmo', dt('Chi torna dopo il silenzio'));
      d.ritorni.slice(0, 5).forEach((x) => {
        const box = el('div', 'volta');
        box.appendChild(el('strong', null, dt('{0} giorni di silenzio, poi {1}', x.giorni, x.autore)));
        box.appendChild(el('span', 'quando', Dossier.data(x.quando)));
        if (x.testo) box.appendChild(el('p', 'detto', x.testo.length > 240 ? x.testo.slice(0, 240) + '…' : x.testo));
        c.appendChild(box);
      });
    }
    if (d.frasi.length) {
      c = carta('porpora', dt('La frase di sempre'));
      d.frasi.forEach((f) => { const box = el('div', 'volta'); box.appendChild(el('p', 'detto', f.testo)); box.appendChild(el('span', 'quando', dt('{0} · {1} volte', f.autore, Dossier.num(f.volte)))); c.appendChild(box); });
    }
    if (d.maratona) {
      c = carta('oro', dt('La vostra maratona'));
      c.appendChild(el('p', 'grande', nf.format(d.maratona.messaggi)));
      c.appendChild(el('p', 'nota', dt('messaggi di fila in {0}', Pizia.durata(d.maratona.ms)) + ' · ' + Dossier.data(d.maratona.inizio)));
    }
    c = carta('ulivo', dt('Il dossier completo'));
    c.appendChild(bottone('bottone', dt('Stampa o salva in PDF'), () => stampa(r)));
    let acquisto = null; try { acquisto = localStorage.getItem(CHIAVE_ACQUISTO); } catch (e) { /* senza memoria */ }
    if (acquisto) {
      const link = 'https://polyglottentacle.github.io/cassandra-premium/?pagato=' + acquisto, esito = el('p', 'nota', dt('Tienilo per te: apre il dossier a chi lo usa.'));
      c.appendChild(bottone('piano', dt('Copia il link per gli altri tuoi dispositivi'), async () => { try { await navigator.clipboard.writeText(link); esito.textContent = t('Link copiato: incollalo in un messaggio.').split(':')[0] + '. ' + dt('Tienilo per te: apre il dossier a chi lo usa.'); } catch (e) { window.prompt('Link:', link); } }));
      c.appendChild(esito);
    }
  }
  // La stampa: copertina, giudizio e tutte le carte del dossier, una sotto l'altra.
  function stampa(r) {
    const vecchio = $('stampa'); if (vecchio) vecchio.remove();
    const foglio = el('div'); foglio.id = 'stampa';
    const v = Pizia.verdetto(r.st, r.etichetta);
    foglio.appendChild(el('p', null, 'Cassandra · ' + dt('Dossier')));
    foglio.appendChild(el('h1', 'serif', $('titolo').textContent));
    foglio.appendChild(el('p', null, $('periodo').textContent));
    foglio.appendChild(el('p', 'grande', v.punti + '/100 · ' + v.titolo));
    Array.from($('carte').children).filter((c) => c.dataset.pagina === 'dossier' && !c.classList.contains('locandina') && !c.querySelector('button')).forEach((c) => { const q = c.cloneNode(true); q.hidden = false; foglio.appendChild(q); });
    foglio.appendChild(el('p', null, dt('Un gioco, non una sentenza')));
    document.body.appendChild(foglio);
    window.print();
  }
  $('esempio').onclick = () => {
    const lettura = Pizia.leggi(Dossier.esempio(lingua));
    const r = { id: 'esempio', etichetta: 'Coppia', salvato: Date.now(), st: Pizia.statistiche(lettura), esempio: true };
    letturaAperta = { id: r.id, lettura: lettura, md: null };
    mostra(r);
  };

  // La giostra del martello: le chat finiscono nella macchina, il peso sale fino al giudizio.
  function scena() {
    const colori = ['#e23b4e', '#ff7b54', '#ffb23f', '#f2c94c', '#9acd32', '#22c9a5', '#3fb6ff'];
    const posti = [[20, 60], [72, 28], [100, 96], [28, 134], [92, 158], [226, 56], [282, 96], [246, 148], [300, 36]];
    let s = '<svg class="scena" viewBox="0 0 340 380" role="img">';
    posti.forEach(function (p, i) {
      s += '<g class="vola" data-x="' + p[0] + '" data-y="' + p[1] + '"><g class="bolla" style="animation-delay:-' + (i * 0.37).toFixed(2) + 's">' +
        '<rect x="' + p[0] + '" y="' + p[1] + '" width="34" height="22" rx="8" fill="' + (i % 2 ? '#a8f1d6' : '#fff') + '"/>' +
        '<path d="M' + (p[0] + 7) + ' ' + (p[1] + 8) + 'h20M' + (p[0] + 7) + ' ' + (p[1] + 14) + 'h13" stroke="#10233a" stroke-width="2.5" stroke-linecap="round" opacity=".55"/></g></g>';
    });
    s += '<rect x="146" y="40" width="48" height="260" rx="10" fill="#10233a"/>';
    colori.forEach(function (c, i) { s += '<rect x="150" y="' + (260 - i * 36) + '" width="40" height="34" rx="5" fill="' + c + '"/>'; });
    s += '<circle id="campana" cx="170" cy="24" r="15" fill="#ffd23f" stroke="#10233a" stroke-width="3"/><circle cx="170" cy="24" r="4" fill="#10233a"/>';
    s += '<rect id="peso" x="152" y="284" width="36" height="12" rx="5" fill="#fff" stroke="#10233a" stroke-width="3"/>';
    s += '<g id="macchina"><path d="M98 312L54 290v62l44-14z" fill="#ffd23f" stroke="#10233a" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="96" y="300" width="150" height="64" rx="16" fill="#10233a" stroke="#fff" stroke-width="3"/>' +
      '<circle cx="120" cy="322" r="6" fill="#ff5d8f"/><circle cx="140" cy="322" r="6" fill="#ffd23f"/><circle cx="160" cy="322" r="6" fill="#22c9a5"/>' +
      '<text id="targa" x="171" y="350" text-anchor="middle" textLength="130" lengthAdjust="spacingAndGlyphs" font-size="12" font-weight="800" fill="#fff" font-family="inherit"></text></g>';
    s += '<rect x="250" y="352" width="60" height="12" rx="6" fill="#e23b4e" stroke="#10233a" stroke-width="3"/>';
    s += '<use href="#angelo" x="0" y="196" width="78" height="94"/><use href="#diavolo" x="262" y="196" width="78" height="94"/>';
    s += '<g id="martello" style="transform-origin:272px 262px"><path d="M272 262V186" stroke="#7d5733" stroke-width="9" stroke-linecap="round"/>' +
      '<rect x="248" y="164" width="48" height="28" rx="7" fill="#ffd23f" stroke="#10233a" stroke-width="3"/></g>';
    return s + '</svg>';
  }

  function giostra(r) {
    const v = Pizia.verdetto(r.st, r.etichetta);
    const c = carta('giostra', t('Vuoi sapere il nostro giudizio?'));
    c.id = 'cartaGiostra';
    const palco = el('div');
    palco.innerHTML = scena(); // disegno fisso scritto qui sopra: dentro non c'è nulla della chat
    palco.querySelector('svg').setAttribute('aria-label', t('Giostra del martello con angelo avvocato e diavolo detective'));
    palco.querySelector('#targa').textContent = t('MACCHINA DELLA VERITÀ');
    c.appendChild(palco);
    const bottone = el('button', 'bottone', t('Dai la martellata'));
    bottone.type = 'button';
    bottone.id = 'martella';
    c.appendChild(bottone);
    const esito = el('p', 'esito'); esito.setAttribute('aria-live', 'polite');
    const punti = el('p', 'punti'), conto = el('p', 'conto');
    c.appendChild(esito); c.appendChild(punti); c.appendChild(conto);
    c.appendChild(el('p', 'nota', t('È un gioco con regole fisse, non una sentenza: i numeri non conoscono la vostra vita.')));
    const q = (sel) => palco.querySelector(sel);
    let vive = [];
    function fine() {
      esito.textContent = v.titolo;
      punti.textContent = t('{0} su 100', v.punti);
      conto.textContent = t('Si parte da {0} (equilibrio).', v.base) + ' ' + v.voci.map((x) => x.nome + ' ' + (x.punti > 0 ? '+' : '') + x.punti).join(' · ');
      bottone.disabled = false;
      bottone.textContent = t('Rifai la martellata');
      if (!rivelato) { rivelato = true; rivela(); }
      if (!r.esempio) conta('uso'); // la chat d'esempio non è un uso vero
    }
    bottone.onclick = async () => {
      bottone.disabled = true;
      vive.forEach((a) => a.cancel()); vive = [];
      esito.textContent = ''; punti.textContent = ''; conto.textContent = '';
      const salita = -v.punti / 100 * 240;
      const fermo = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const anima = (nodo, passi, opz) => { const a = nodo.animate(passi, Object.assign({ fill: 'forwards' }, opz)); vive.push(a); return a.finished; };
      try {
        if (fermo || !palco.animate) { q('#peso').style.transform = 'translateY(' + salita + 'px)'; fine(); return; }
        q('#peso').style.transform = '';
        q('#macchina').classList.add('trema');
        await Promise.all(Array.from(palco.querySelectorAll('.vola')).map((g, i) => {
          const dx = 62 - (+g.dataset.x + 17), dy = 320 - (+g.dataset.y + 11);
          g.style.transformOrigin = (+g.dataset.x + 17) + 'px ' + (+g.dataset.y + 11) + 'px';
          return anima(g, [{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.15)', opacity: 0 }], { duration: 800, delay: i * 90, easing: 'ease-in' });
        }));
        await anima(q('#martello'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(30deg)', offset: 0.4 }, { transform: 'rotate(-180deg)' }], { duration: 700, easing: 'ease-in' });
        q('#macchina').classList.remove('trema');
        anima(q('#martello'), [{ transform: 'rotate(-180deg)' }, { transform: 'rotate(0deg)' }], { duration: 900, delay: 300, easing: 'ease-out' });
        await anima(q('#peso'), [{ transform: 'translateY(0)' }, { transform: 'translateY(' + (salita - 10) + 'px)', offset: 0.8 }, { transform: 'translateY(' + salita + 'px)' }], { duration: 1300, easing: 'cubic-bezier(.1,.8,.2,1)' });
        if (v.gradino === 6) anima(q('#campana'), [{ transform: 'translateX(0)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'translateX(0)' }], { duration: 160, iterations: 6, fill: 'none' });
      } catch (e) { /* animazione interrotta: il giudizio si mostra lo stesso */ }
      q('#macchina').classList.remove('trema');
      fine();
    };
  }

  // La ruota dei temi: ogni spicchio è un tag; toccandolo si leggono le frasi.
  function ruota(r) {
    const st = r.st;
    if (!st.temi) return;
    let temi = st.temi.filter((x) => x.totale > 0);
    if (!temi.length) return;
    if (r.etichetta === 'Amicizia' || r.etichetta === 'Famiglia' || r.etichetta === 'Lavoro') {
      const primaAmici = (x) => (x.id === 'amici' || x.id === 'soloamici' || x.id === 'scuse') ? 0 : 1;
      temi = temi.slice().sort((a, b) => primaAmici(a) - primaAmici(b));
    }
    const lettura = (letturaAperta && letturaAperta.id === r.id) ? letturaAperta.lettura : null;
    const c = carta('marmo', t('La ruota delle parole'));
    const somma = temi.reduce((a, x) => a + x.totale, 0);
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 200 200'); svg.setAttribute('class', 'ruota');
    svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', t('Ruota dei temi della chat'));
    let giro = -Math.PI / 2;
    const punto = (raggio, ang) => (100 + raggio * Math.cos(ang)).toFixed(2) + ' ' + (100 + raggio * Math.sin(ang)).toFixed(2);
    const spicchi = {};
    temi.forEach((x) => {
      const ampio = Math.max(0.02, x.totale / somma * Math.PI * 2 - 0.02), a0 = giro, a1 = giro + ampio;
      giro += x.totale / somma * Math.PI * 2;
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', 'M' + punto(94, a0) + 'A94 94 0 ' + (ampio > Math.PI ? 1 : 0) + ' 1 ' + punto(94, a1) + 'L' + punto(52, a1) + 'A52 52 0 ' + (ampio > Math.PI ? 1 : 0) + ' 0 ' + punto(52, a0) + 'Z');
      p.setAttribute('fill', x.colore);
      const tt = document.createElementNS(NS, 'title'); tt.textContent = t(x.nome) + ': ' + nf.format(x.totale); p.appendChild(tt);
      p.onclick = () => scegli({ tema: x.id });
      spicchi[x.id] = p;
      svg.appendChild(p);
    });
    const centro = document.createElementNS(NS, 'text');
    centro.setAttribute('x', '100'); centro.setAttribute('y', '106'); centro.setAttribute('text-anchor', 'middle');
    centro.setAttribute('font-size', '22'); centro.setAttribute('font-weight', '800'); centro.setAttribute('fill', '#10233a');
    centro.textContent = nf.format(somma);
    svg.appendChild(centro);
    c.appendChild(svg);

    const tag = el('div', 'tag');
    const bottoni = {};
    temi.forEach((x) => {
      const b = el('button');
      b.type = 'button';
      const pallino = el('i'); pallino.style.background = x.colore;
      b.appendChild(pallino);
      b.appendChild(document.createTextNode(t(x.nome) + ' ' + nf.format(x.totale)));
      b.setAttribute('aria-pressed', 'false');
      b.onclick = () => scegli({ tema: x.id });
      bottoni[x.id] = b;
      tag.appendChild(b);
    });
    c.appendChild(tag);

    const rigaCerca = el('div', 'cercaRiga');
    const campo = el('input'); campo.type = 'search'; campo.placeholder = t('Cerca una parola tua'); campo.setAttribute('aria-label', t('Cerca una parola nella chat'));
    const chi = el('select'); chi.setAttribute('aria-label', t('Chi l\'ha scritto'));
    [['', t('Tutti')]].concat(st.autori.slice(0, MAX_NOMI).map((a) => [a.nome, a.nome])).forEach((o) => { const op = el('option', null, o[1]); op.value = o[0]; chi.appendChild(op); });
    rigaCerca.appendChild(campo); rigaCerca.appendChild(chi);
    c.appendChild(rigaCerca);
    const conta = el('p', 'nota', lettura ? t('Tocca un tag o uno spicchio per leggere le frasi. Restano su questo dispositivo e non vengono salvate.') : t('Per leggere le frasi ricarica il file: Cassandra non conserva i messaggi.'));
    c.appendChild(conta);
    const frasi = el('div', 'frasi'); frasi.hidden = true;
    c.appendChild(frasi);
    if (!lettura) { campo.disabled = true; chi.disabled = true; }

    let scelta = null, viste = 0, trovate = [];
    function altre() {
      const vecchio = frasi.querySelector('button'); if (vecchio) vecchio.remove();
      const libero = sbloccato();
      const passo = libero ? 60 : Math.max(0, PREMIUM.gratis - viste);
      trovate.slice(viste, viste + passo).forEach((m) => {
        const f = el('div', 'frase');
        f.appendChild(el('small', null, m.autore + ' · ' + new Date(m.quando).toLocaleString(LINGUE[lingua], { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })));
        f.appendChild(document.createTextNode(m.testo.length > 600 ? m.testo.slice(0, 600) + '…' : m.testo));
        frasi.appendChild(f);
      });
      viste = Math.min(trovate.length, viste + passo);
      if (viste >= trovate.length) return;
      if (libero) { const b = el('button', 'piano', t('Mostra altre {0}', Math.min(60, trovate.length - viste))); b.type = 'button'; b.onclick = altre; frasi.appendChild(b); return; }
      const box = el('div', 'premium');
      box.appendChild(el('strong', null, t('Hai letto {0} frasi su {1}.', viste, nf.format(trovate.length))));
      const paga = bottonePaga(dt('Sblocca il dossier · {0}', prezzo()));
      paga.id = 'sblocca';
      box.appendChild(paga);
      box.appendChild(el('span', 'perche', t('Si paga una volta sola. La chat resta sul tuo dispositivo: chi incassa non riceve nessun messaggio.')));
      frasi.appendChild(box);
    }
    function scegli(cosa) {
      if (cosa) scelta = cosa;
      Object.keys(bottoni).forEach((id) => { const su = !!scelta && scelta.tema === id; bottoni[id].setAttribute('aria-pressed', String(su)); spicchi[id].classList.toggle('scelto', su); });
      if (!lettura || !scelta) return;
      trovate = Pizia.cerca(lettura, Object.assign({ autore: chi.value || null }, scelta));
      const per = {};
      trovate.forEach((m) => { per[m.autore] = (per[m.autore] || 0) + 1; });
      conta.textContent = trovate.length
        ? (trovate.length === 1 ? t('1 frase') : t('{0} frasi', nf.format(trovate.length))) + ' · ' + Object.keys(per).map((n) => n + ' ' + nf.format(per[n])).join(' · ') + '. ' + t('Le parole non dicono il contesto: leggile.')
        : t('Nessuna frase trovata.');
      frasi.textContent = ''; viste = 0; frasi.hidden = !trovate.length;
      altre();
    }
    campo.onchange = () => { if (campo.value.trim().length >= 2) scegli({ parola: campo.value }); };
    chi.onchange = () => scegli();
  }

  function disegnaFoto(md) {
    if (!md || md.foto + md.video + md.audio <= 0) return;
    if (!md.indirizzi) md.indirizzi = md.anteprime.map((b) => URL.createObjectURL(b));
    pagina = 'frasi';
    const c = carta('porpora', t('Foto della chat'));
    c.appendChild(el('p', 'grande', t('{0} foto', nf.format(md.foto))));
    c.appendChild(el('p', 'nota', t('{0} video · {1} audio. Qui sotto le ultime foto: restano sul tuo dispositivo e non vengono salvate.', nf.format(md.video), nf.format(md.audio))));
    const gal = el('div', 'galleria');
    md.indirizzi.forEach((u) => { const im = new Image(); im.src = u; im.alt = t('Foto della chat'); im.loading = 'lazy'; gal.appendChild(im); });
    c.appendChild(gal);
  }

  // La lente del rapporto: scelta l'etichetta, il responso cambia colore e mette in cima i fatti che contano per quel rapporto.
  const RAPPORTI = {
    Coppia: { colore: 'terracotta', accento: '#c2255c', titolo: K('Voi due, da vicino') },
    Crush: { colore: 'porpora', accento: '#7b3fe4', titolo: K('Chi insegue chi') },
    Famiglia: { colore: 'oro', accento: '#a85f00', titolo: K('La vostra famiglia in chat') },
    Amicizia: { colore: 'egeo', accento: '#0b7fab', titolo: K('Amici alla prova') },
    Lavoro: { colore: 'marmo', accento: '#3b4a5e', titolo: K('Lavoro e confini') }
  };
  function lente(r, autori) {
    const st = r.st, tipo = RAPPORTI[r.etichetta];
    document.documentElement.style.setProperty('--accento', tipo ? tipo.accento : '#2b2fa8');
    if (!tipo) {
      const invito = el('p', 'periodo', t('Tocca qui sopra che rapporto è: il responso cambia colore e lettura.'));
      invito.dataset.pagina = 'giudizio';
      $('carte').appendChild(invito);
      return;
    }
    const primo = (campo) => { const a = autori.reduce((x, y) => ((y[campo] || 0) > (x[campo] || 0) ? y : x)); return (a[campo] || 0) > 0 ? a : null; };
    const svelto = autori.filter((a) => a.risposte && a.rispostaMedianaMs != null).sort((x, y) => x.rispostaMedianaMs - y.rispostaMedianaMs)[0];
    const fatti = {
      affetto: () => { const a = primo('affetto'); return a && t('Più parole d\'affetto: {0} ({1})', a.nome, nf.format(a.affetto)); },
      scuse: () => { const a = primo('scuse'); return a && t('Chiede più spesso scusa: {0} ({1})', a.nome, nf.format(a.scuse)); },
      notte: () => { const a = primo('notte'); return a && t('Scrive di più di notte: {0} ({1})', a.nome, nf.format(a.notte)); },
      apre: () => { const a = primo('apreGiornata'); return a && t('Apre più spesso la giornata: {0} ({1}% dei giorni)', a.nome, Math.round(a.apreGiornata / st.giorniAttivi * 100)); },
      svelto: () => svelto && t('Risponde più in fretta: {0} (di solito {1})', svelto.nome, Pizia.durata(svelto.rispostaMedianaMs)),
      insiste: () => { const a = primo('insistenze'); return a && t('Riscrive più spesso senza risposta: {0} ({1} volte)', a.nome, nf.format(a.insistenze)); },
      viva: () => { const a = primo('messaggi'); return a && t('Tiene viva la chat: {0} ({1}% dei messaggi)', a.nome, Math.round(a.messaggi / st.totale * 100)); },
      media: () => { const n = autori.reduce((s, a) => s + (a.media || 0), 0); return n > 0 && t('Foto, video e audio condivisi: {0}', nf.format(n)); },
      link: () => { const a = primo('link'); return a && t('Manda più link: {0} ({1})', a.nome, nf.format(a.link)); },
      striscia: () => st.striscia > 0 && t('Striscia più lunga: {0} giorni di fila.', nf.format(st.striscia)),
      fuori: () => {
        if (!st.settimana) return null;
        let tutti = 0, dentro = 0;
        st.settimana.forEach((giorno, g) => giorno.forEach((n, h) => { tutti += n; if (g < 5 && h >= 9 && h < 18) dentro += n; }));
        return tutti > 0 && t('Messaggi fuori orario (sera, notte e weekend): {0}%', Math.round((tutti - dentro) / tutti * 100));
      }
    };
    const SCELTA = { Coppia: ['affetto', 'scuse', 'notte'], Crush: ['apre', 'svelto', 'insiste'], Famiglia: ['viva', 'apre', 'media'], Amicizia: ['striscia', 'apre', 'link'], Lavoro: ['fuori', 'svelto', 'notte'] };
    const righe = SCELTA[r.etichetta].map((k) => fatti[k]()).filter(Boolean);
    if (!righe.length) return;
    const c = carta(tipo.colore + ' lente', t(tipo.titolo));
    righe.forEach((x) => c.appendChild(el('p', 'fatto', x)));
  }

  // ---- chiedi: l'angelo e il diavolo rispondono con i numeri della chat ----
  // Per tutti rispondono le regole qui sotto, sul telefono. Solo per gli amici su invito, e solo se il cervello è acceso, risponde un'IA
  // che riceve la domanda e il riassunto di soli numeri (mai i messaggi, mai i nomi).
  const DOMANDE = [['ossessione', K('È un\'ossessione o un buon rapporto?')], ['tiene', K('Chi ci tiene di più?')], ['basi', K('Ci sono le basi per un buon rapporto?')], ['guai', K('Devo preoccuparmi di qualcosa?')], ['bene', K('Cosa va bene tra noi?')]];
  const PAROLE = [
    ['ossessione', /ossession|fissa|obse|geobsed|besess|troppo|too much|demasiado|te veel|demais|\btrop\b|zu viel/i],
    ['guai', /preoc|worr|zorg|problem|risch|red flag|tossic|toxic|tóxic|giftig|allarm|inqui[eè]t|sorgen/i],
    ['tiene', /ci tien|tiene di pi|interess|cares?\b|importa|geeft|\bama\b|love|liefde|quiere|sforz|effort|moeite|esfuerz|\bliegt\b|tient le plus|\baime|\bliebt/i],
    ['basi', /\bbas[ie]s?\b|futur|toekomst|funzion|durer|\blast\b|\bwork|avenir|zukunft/i],
    ['bene', /\bbene\b|bell[oae]|good|goed|\bbien\b|positiv|\bwell\b|\bbem\b|\bbon(ne)?s?\b|\bgut(es)?\b/i]
  ];
  let cervelloSpento = false, ioSono = null;
  function intento(testo) { const p = PAROLE.find((x) => x[1].test(testo)); return p ? p[0] : null; }
  function rispondi(st, etichetta, quale) {
    if (!quale) return { angelo: t('Questa non la so leggere nei numeri. Prova con una delle domande qui sopra.'), diavolo: null };
    const conta = t('{0} messaggi in {1} giorni non si scrivono per caso.', nf.format(st.totale), nf.format(st.giorniAttivi));
    const pct = (n) => Math.round(n / Math.max(1, st.totale) * 100);
    if (st.autori.length !== 2) return { angelo: conta, diavolo: t('In una chat di gruppo so dire solo chi la tiene viva: {0}, con il {1}% dei messaggi.', st.autori[0].nome, pct(st.autori[0].messaggi)) };
    const v = Pizia.verdetto(st, etichetta), segni = Pizia.segnali(st);
    const elenco = (tono) => segni.filter((s) => s.tono === tono).map((s) => s.titolo).join(' · ');
    const buoni = elenco('buono'), storti = elenco('attenzione');
    const a = st.autori[0], b = st.autori[1];
    const ins = (a.insistenze || 0) >= (b.insistenze || 0) ? a : b, altro = ins === a ? b : a;
    const apre = a.apreGiornata >= b.apreGiornata ? a : b, quotaApre = Math.round(apre.apreGiornata / Math.max(1, st.giorniAttivi) * 100);
    const eq = st.equilibrio == null ? 50 : st.equilibrio;
    if (quale === 'ossessione') {
      const pende = ((ins.insistenze || 0) >= 20 && (ins.insistenze || 0) >= 2 * (altro.insistenze || 0)) || quotaApre > 70 || pct(a.messaggi) > 60;
      return pende
        ? { angelo: t('Cercare tanto qualcuno non è per forza ossessione: conta se dall\'altra parte torna qualcosa. Qui l\'equilibrio è {0} su 100: parlatene, più che contare.', eq), diavolo: t('Guardo i fatti: {0} ha riscritto {1} volte senza risposta e {2} apre la giornata nel {3}% dei giorni. La rincorsa pende da una parte.', ins.nome, nf.format(ins.insistenze || 0), apre.nome, quotaApre) }
        : { angelo: t('Vi cercate tutti e due: equilibrio {0} su 100. Somiglia a un rapporto, non a una fissazione.', eq), diavolo: t('Ossessione? I numeri dicono di no: {0}% dei messaggi da una parte, {1}% dall\'altra, e nessuno rincorre in modo vistoso.', pct(a.messaggi), pct(b.messaggi)) };
    }
    if (quale === 'tiene') {
      return {
        angelo: a.rispostaMedianaMs != null && b.rispostaMedianaMs != null ? t('Tenerci non si misura solo in messaggi: c\'è chi scrive poco e risponde subito. Di solito {0} risponde in {1} e {2} in {3}.', a.nome, Pizia.durata(a.rispostaMedianaMs), b.nome, Pizia.durata(b.rispostaMedianaMs)) : t('Tenerci non si misura solo in messaggi: guardate anche come state quando vi sentite.'),
        diavolo: t('I conti. {0}: {1}% dei messaggi, apre la giornata {2} volte, riscrive senza risposta {3} volte. {4}: {5}%, {6} volte, {7} volte.', a.nome, pct(a.messaggi), nf.format(a.apreGiornata), nf.format(a.insistenze || 0), b.nome, pct(b.messaggi), nf.format(b.apreGiornata), nf.format(b.insistenze || 0))
      };
    }
    if (quale === 'basi') return { angelo: buoni ? t('Le basi che vedo: {0}.', buoni) : t('Nei numeri non trovo ancora segni forti, né belli né brutti: serve più tempo.'), diavolo: storti ? t('Prima di parlare di basi, guarderei questo: {0}.', storti) : t('Non trovo niente di storto nei conti. Il giudizio della macchina: {0} su 100.', v.punti) };
    if (quale === 'guai') {
      const primo = segni.find((s) => s.tono === 'attenzione');
      return { angelo: t('Un numero non è una condanna: è una domanda da fare a voce. Il giudizio complessivo è {0} su 100.', v.punti), diavolo: primo ? t('Terrei d\'occhio questo: {0}', primo.titolo + '. ' + primo.testo) : t('Nessun campanello d\'allarme nei numeri.') };
    }
    return { angelo: buoni ? t('Va bene questo: {0}.', buoni) : t('Nei numeri non trovo ancora segni forti, né belli né brutti: serve più tempo.'), diavolo: conta };
  }
  function chiedi(r) {
    const st = r.st;
    const c = carta('giostra chiedi', t('Chiedi all\'angelo e al diavolo'));
    c.appendChild(el('p', 'intro', t('Rispondono con i numeri di questa chat. L\'angelo cerca il buono, il diavolo parla franco.')));
    if (codiceProva && st.autori.length === 2) {
      const chi = el('div', 'chi');
      chi.appendChild(el('span', null, t('Chi sei tu?')));
      st.autori.forEach((x, n) => {
        const b = el('button', null, x.nome);
        b.type = 'button';
        b.setAttribute('aria-pressed', String(ioSono === n));
        b.onclick = () => { ioSono = ioSono === n ? null : n; Array.from(chi.querySelectorAll('button')).forEach((y, m) => y.setAttribute('aria-pressed', String(ioSono === m))); };
        chi.appendChild(b);
      });
      c.appendChild(chi);
    }
    const scelte = el('div', 'scelte'), filo = el('div', 'filo'), modulo = el('form', 'domanda'), campo = el('input'), invia = el('button', 'bottone', t('Chiedi'));
    filo.setAttribute('aria-live', 'polite');
    campo.type = 'text'; campo.maxLength = 300; campo.placeholder = t('Scrivi la tua domanda'); campo.setAttribute('aria-label', t('Scrivi la tua domanda')); campo.autocomplete = 'off';
    invia.type = 'submit';
    modulo.appendChild(campo); modulo.appendChild(invia);
    let occupato = false;
    async function domanda(testo, quale) {
      testo = testo.trim().slice(0, 300);
      if (!testo || occupato) return;
      occupato = true;
      filo.appendChild(el('p', 'mia', testo));
      const attesa = el('p', 'voce', t('Ci penso…'));
      filo.appendChild(attesa);
      let risposta = null, ia = false;
      segna('domanda', { testo: testo, intento: quale });
      if (codiceProva && !cervelloSpento) {
        try {
          const x = await Promise.race([
            chiama('cervello', { codice: codiceProva, domanda: testo, numeri: Pizia.riassunto(st), etichetta: r.etichetta || null, lingua: lingua, io: ioSono == null ? null : 'AB'[ioSono] }),
            new Promise((ok) => setTimeout(() => ok(null), 30000))
          ]);
          if (x && x.attiva === true && (x.angelo || x.diavolo)) { risposta = { angelo: x.angelo || null, diavolo: x.diavolo || null }; ia = true; }
          else if (!x || x.attiva !== true) cervelloSpento = x ? x.riprova !== true : true;
        } catch (e) { cervelloSpento = true; }
      }
      if (!risposta) risposta = rispondi(st, r.etichetta, quale);
      attesa.remove();
      [['angelo', t('Angelo')], ['diavolo', t('Diavolo')]].forEach((x) => {
        if (!risposta[x[0]]) return;
        const p = el('p', 'voce ' + x[0]);
        p.appendChild(el('strong', null, x[1]));
        p.appendChild(document.createTextNode(String(risposta[x[0]])));
        filo.appendChild(p);
      });
      if (ia) filo.appendChild(el('p', 'nota', t('Ha risposto un\'intelligenza artificiale: ha ricevuto la tua domanda e i numeri della chat, mai i messaggi.')));
      occupato = false;
      if (filo.lastChild.scrollIntoView) filo.lastChild.scrollIntoView({ block: 'nearest' });
    }
    DOMANDE.forEach((d) => {
      const b = el('button', null, t(d[1]));
      b.type = 'button';
      b.onclick = () => domanda(t(d[1]), d[0]);
      scelte.appendChild(b);
    });
    modulo.onsubmit = (e) => { e.preventDefault(); const testo = campo.value; campo.value = ''; domanda(testo, intento(testo)); };
    c.appendChild(scelte); c.appendChild(filo); c.appendChild(modulo);
    c.appendChild(el('p', 'nota', t('È una lettura dei numeri, non una diagnosi: della vostra vita sapete di più voi.')));
  }

  // ---- le pagine del responso ----
  function mostraPagina(id) {
    const carte = Array.from($('carte').children);
    const piene = PAGINE.filter((p) => carte.some((c) => c.dataset.pagina === p[0]));
    if (!piene.some((p) => p[0] === id)) id = piene.length ? piene[0][0] : 'giudizio';
    if (!rivelato) id = 'giudizio';
    paginaVista = id;
    carte.forEach((c) => { c.hidden = c.dataset.pagina !== id || (!rivelato && c.id !== 'cartaGiostra'); });
    const barra = $('pagine');
    barra.hidden = !rivelato;
    barra.textContent = '';
    piene.forEach((p) => {
      const b = el('button', null, t(p[1]));
      b.type = 'button'; b.setAttribute('role', 'tab'); b.dataset.pagina = p[0];
      b.setAttribute('aria-selected', String(p[0] === id));
      b.onclick = () => { mostraPagina(p[0]); const y = $('pagine').getBoundingClientRect().top + window.scrollY - 8; if (window.scrollY > y) window.scrollTo(0, y); };
      barra.appendChild(b);
    });
    const scelta = barra.querySelector('[aria-selected="true"]'); // sui telefoni stretti la barra scorre: la scheda aperta resta in vista
    if (scelta) barra.scrollLeft = scelta.offsetLeft - barra.offsetLeft - (barra.clientWidth - scelta.offsetWidth) / 2;
  }

  function rivela() {
    mostraPagina(paginaVista);
    const sotto = Array.from($('carte').children).filter((c) => c.id !== 'cartaGiostra' && !c.hidden)[0];
    if (sotto && sotto.scrollIntoView) sotto.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function mostra(r, stessa) {
    const nuova = !stessa && !(aperto && aperto.id === r.id);
    if (nuova) rivelato = false;
    aperto = r;
    const st = r.st;
    const autori = st.autori.slice(0, MAX_NOMI);
    $('carte').textContent = '';
    $('avviso').textContent = '';

    const tit = $('titolo');
    tit.textContent = '';
    const nomi = titoloDi(st);
    tit.appendChild(el('span', null, nomi[0] || 'Chat'));
    if (nomi[1]) { tit.appendChild(el('span', 'e', ' ' + t('e') + ' ')); tit.appendChild(el('span', 'b', nomi[1])); }
    $('periodo').textContent = st.primo
      ? t('{0} messaggi in {1} giorni · dal {2} al {3}', nf.format(st.totale), nf.format(st.giorniAttivi), dataCorta(st.primo.quando), dataCorta(st.ultimo))
      : '';

    const et = $('etichette');
    et.textContent = '';
    ETICHETTE.forEach((nome) => {
      const b = el('button', null, t(nome));
      b.type = 'button';
      b.setAttribute('aria-pressed', String(r.etichetta === nome));
      b.onclick = () => { r.etichetta = r.etichetta === nome ? null : nome; salva(r); mostra(r, true); };
      et.appendChild(b);
    });

    $('notaEsempio').hidden = !r.esempio;

    // pagina 1 · il giudizio
    pagina = 'giudizio';
    giostra(r);
    lente(r, autori);
    let c;
    if (dossierDi(r)) cartaFilm(r);
    const segni = Pizia.segnali(st);
    if (segni.length) {
      c = carta('marmo', t('Segnali'));
      const NOMI = { attenzione: t('Da guardare'), buono: t('Buon segno'), nota: t('Da sapere') };
      segni.forEach((s) => {
        const box = el('div', 'segno ' + s.tono);
        box.appendChild(el('span', 'pillola', NOMI[s.tono]));
        box.appendChild(el('strong', null, s.titolo));
        box.appendChild(el('span', 'perche', s.testo));
        c.appendChild(box);
      });
      c.appendChild(el('p', 'nota', t('Sono conti fatti con regole fisse, non giudizi. I numeri non sanno perché succede una cosa.')));
    }
    if (st.equilibrio != null) {
      c = carta('ulivo', t('Equilibrio'));
      c.appendChild(el('p', 'grande', t('{0} su 100', st.equilibrio)));
      c.appendChild(el('p', 'nota', t('Quanto lo sforzo è diviso in parti uguali: messaggi, chi apre la giornata, velocità di risposta. Non misura l\'amore.')));
    }

    // pagina 2 · le frasi e le parole
    pagina = 'frasi';
    ruota(r);
    if (autori[0] && autori[0].emojiTop) {
      if (autori.some((a) => a.emojiTop.length || (a.paroleTop && a.paroleTop.length))) {
        c = carta('oro', t('Emoji e parole'));
        autori.forEach((a) => {
          c.appendChild(el('p', 'chi2', a.nome));
          if (a.emojiTop.length) c.appendChild(el('p', 'faccine', a.emojiTop.map((e) => e[0]).join(' ')));
          if (a.paroleTop && a.paroleTop.length) c.appendChild(el('p', 'parole', a.paroleTop.map((p) => p[0]).join(' · ')));
        });
      }
      c = carta('terracotta', t('Affetto, scuse e notte'));
      autori.forEach((a) => riga(c, a.nome, nf.format(a.affetto), t('parole d\'affetto · {0} scuse · {1} di notte', nf.format(a.scuse), nf.format(a.notte))));
      c.appendChild(el('p', 'nota', t('Affetto: ti amo, te quiero, love you, ik hou van je e simili. Notte: tra mezzanotte e le 5.')));
    }
    if (autori.some((a) => a.link > 0)) {
      c = carta('marmo', t('Link mandati'));
      autori.forEach((a) => riga(c, a.nome, nf.format(a.link || 0), t('link')));
      if (st.sitiTop && st.sitiTop.length) c.appendChild(el('p', 'parole', st.sitiTop.map((x) => x[0]).join(' · ')));
    }
    if (letturaAperta && letturaAperta.id === r.id) disegnaFoto(letturaAperta.md);

    // pagina 3 · i numeri
    pagina = 'numeri';
    c = carta('ulivo', t('Messaggi'));
    autori.forEach((a) => riga(c, a.nome, nf.format(a.messaggi), Math.round(a.messaggi / st.totale * 100) + '%'));
    const barra = el('div', 'barra');
    autori.forEach((a) => { const i = el('i'); i.style.flex = String(a.messaggi); barra.appendChild(i); });
    c.appendChild(barra);

    c = carta('porpora', t('Tempo medio di risposta'));
    autori.forEach((a) => riga(c, a.nome, Pizia.durata(a.rispostaMediaMs), a.risposte ? t('di solito {0}', Pizia.durata(a.rispostaMedianaMs)) : ''));
    c.appendChild(el('p', 'nota', t('Conta solo quando cambia chi scrive. I silenzi oltre 24 ore restano fuori. «Di solito» è il tempo di mezzo: una notte di sonno non lo sposta.')));

    if (st.primo) {
      c = carta('oro', t('Primo messaggio'));
      c.appendChild(el('p', 'grande', dataLunga(st.primo.quando)));
      c.appendChild(el('p', 'nota', t('Ha scritto per primo: {0}', st.primo.autore)));
      if (st.primo.testo) c.appendChild(el('p', 'detto', st.primo.testo.length > 240 ? st.primo.testo.slice(0, 240) + '…' : st.primo.testo));
    }

    c = carta('egeo', t('Chi apre la giornata'));
    autori.forEach((a) => riga(c, a.nome, nf.format(a.apreGiornata), t('{0}% dei giorni', Math.round(a.apreGiornata / st.giorniAttivi * 100))));

    c = carta('terracotta', t('Parole e foto'));
    autori.forEach((a) => {
      const scritti = a.messaggi - a.media - a.eliminati;
      riga(c, a.nome, scritti ? decimale(a.parole / scritti) : '—', t('parole a messaggio · {0} media', nf.format(a.media)));
    });
    if (st.giornoRecord) {
      const p = st.giornoRecord.data.split('-');
      c.appendChild(el('p', 'nota', t('Giorno record: {0} con {1} messaggi.', dataLunga(new Date(+p[0], +p[1] - 1, +p[2]).getTime()), nf.format(st.giornoRecord.messaggi))));
    }

    if (autori[0] && autori[0].emojiTop) {
      c = carta('porpora', t('Insistenze e silenzi'));
      autori.forEach((a) => riga(c, a.nome, nf.format(a.insistenze), t('volte ha riscritto senza risposta')));
      c.appendChild(el('p', 'nota', (st.silenzioMax
        ? (st.silenzi === 1 ? t('1 silenzio di oltre 3 giorni') : t('{0} silenzi di oltre 3 giorni', nf.format(st.silenzi))) + '; ' + t('il più lungo {0} giorni, rotto da {1}.', Math.round(st.silenzioMax.ms / 86400000), st.silenzioMax.rotto)
        : t('Nessun silenzio di oltre 3 giorni.')) + ' ' + t('Striscia più lunga: {0} giorni di fila.', nf.format(st.striscia))));
    }
    if (st.chiamate > 0) {
      c = carta('egeo', t('Chiamate'));
      c.appendChild(el('p', 'grande', st.chiamate === 1 ? t('1 chiamata') : t('{0} chiamate', nf.format(st.chiamate))));
      c.appendChild(el('p', 'nota', t('Fatte, ricevute o perse: il file non dice chi ha chiamato.')));
    }
    if (st.blocchiTuoi > 0) {
      c = carta('porpora', t('Blocchi'));
      c.appendChild(el('p', 'grande', st.blocchiTuoi === 1 ? t('Hai bloccato questa chat {0} volta', 1) : t('Hai bloccato questa chat {0} volte', st.blocchiTuoi)));
      c.appendChild(el('p', 'nota', t('WhatsApp scrive nel file solo i blocchi fatti da te. Quelli dell\'altra persona non ci sono, quindi nessuno li può contare.')));
    }
    if (st.autori.length > MAX_NOMI) {
      const avviso = el('p', 'periodo', t('Nel gruppo ci sono {0} persone: qui vedi le {1} che scrivono di più.', st.autori.length, MAX_NOMI));
      avviso.dataset.pagina = 'numeri';
      $('carte').appendChild(avviso);
    }

    // pagina 4 · il tempo
    pagina = 'tempo';
    c = carta('marmo', t('Ore più attive'));
    c.appendChild(el('p', 'grande', t('Tra le {0} e le {1}', st.oraPicco, (st.oraPicco + 1) % 24)));
    const ore = el('div', 'ore');
    const massimo = Math.max.apply(null, st.ore) || 1;
    st.ore.forEach((n, h) => {
      const i = el('i', h === st.oraPicco ? 'picco' : null);
      i.style.height = Math.max(2, n / massimo * 100) + '%';
      i.title = h + ':00 · ' + nf.format(n);
      ore.appendChild(i);
    });
    ore.setAttribute('role', 'img');
    ore.setAttribute('aria-label', t('Messaggi per ora del giorno, picco alle {0}', st.oraPicco));
    c.appendChild(ore);
    const assi = el('div', 'assi');
    ['0', '6', '12', '18', '23'].forEach((x) => assi.appendChild(el('span', null, x)));
    c.appendChild(assi);

    if (st.mesi && st.mesi.length > 1) {
      c = carta('oro', t('Mese per mese'));
      const mx = Math.max.apply(null, st.mesi.map((m) => m.totale)) || 1;
      const gr = el('div', 'ore');
      st.mesi.forEach((m) => {
        const i = el('i', m.totale === mx ? 'picco' : null);
        i.style.height = Math.max(2, m.totale / mx * 100) + '%';
        i.title = m.mese + ' · ' + nf.format(m.totale);
        gr.appendChild(i);
      });
      gr.setAttribute('role', 'img');
      gr.setAttribute('aria-label', t('Messaggi per mese'));
      c.appendChild(gr);
      const as = el('div', 'assi');
      [st.mesi[0].mese, st.mesi[st.mesi.length - 1].mese].forEach((x) => as.appendChild(el('span', null, x)));
      c.appendChild(as);
      const conTono = st.mesi.filter((m) => m.belli + m.brutti >= 10);
      if (conTono.length) {
        const quota = (m) => m.belli / (m.belli + m.brutti);
        const su = conTono.reduce((a, b) => quota(b) > quota(a) ? b : a), giu = conTono.reduce((a, b) => quota(b) < quota(a) ? b : a);
        c.appendChild(el('p', 'nota', t('Tono: il mese più dolce è {0} ({1}% di parole belle), il più teso {2} ({3}%). Conta le parole, non capisce l\'ironia.', su.mese, Math.round(quota(su) * 100), giu.mese, Math.round(quota(giu) * 100))));
      }
    }
    if (st.settimana) {
      c = carta('egeo', t('La vostra settimana'));
      const mxs = Math.max.apply(null, st.settimana.map((g) => Math.max.apply(null, g))) || 1;
      const tab = el('div', 'mappa');
      st.settimana.forEach((giorno, g) => {
        const nome = giornoSettimana(g, 'short');
        tab.appendChild(el('span', null, nome));
        giorno.forEach((n, h) => {
          const q = el('i');
          q.style.opacity = (0.08 + 0.92 * n / mxs).toFixed(2);
          q.title = nome + ' ' + h + ':00 · ' + nf.format(n);
          tab.appendChild(q);
        });
      });
      tab.setAttribute('role', 'img');
      tab.setAttribute('aria-label', t('Mappa dei messaggi per giorno della settimana e ora'));
      c.appendChild(tab);
      const tot = st.settimana.map((g) => g.reduce((a, b) => a + b, 0));
      const top = tot.indexOf(Math.max.apply(null, tot));
      c.appendChild(el('p', 'nota', t('Il giorno in cui vi scrivete di più: {0}.', giornoSettimana(top, 'long'))));
    }

    // pagina 5 · chiedi
    pagina = 'chiedi';
    chiedi(r);

    // pagina 6 · il dossier
    paginaDossier(r);

    $('casa').hidden = true;
    $('responso').hidden = false;
    mostraPagina(nuova ? 'giudizio' : paginaVista);
    if (nuova) window.scrollTo(0, 0);
  }

  function salva(r) {
    if (r.esempio) return; // l'esempio non finisce tra i responsi
    const st = Object.assign({}, r.st);
    if (st.primo) st.primo = { quando: st.primo.quando, autore: st.primo.autore, testo: '', tipo: st.primo.tipo }; // il testo non si conserva
    st.autori = st.autori.map((a) => Object.assign({}, a, { paroleTop: [] })); // nemmeno le parole più usate
    st.sitiTop = []; // né i siti dei link
    const lista = leggiArchivio().filter((x) => x.id !== r.id);
    lista.unshift({ id: r.id, etichetta: r.etichetta, salvato: r.salvato, st: st });
    scriviArchivio(lista);
  }

  function disegnaArchivio() {
    const lista = leggiArchivio();
    $('archivio').hidden = lista.length === 0;
    $('lista').textContent = '';
    lista.forEach((r) => {
      const nomi = titoloDi(r.st).join(' ' + t('e') + ' ');
      const box = el('div', 'responso');
      const apri = el('button', 'apri');
      apri.type = 'button';
      apri.appendChild(el('span', 'nome', nomi));
      apri.appendChild(el('span', 'sotto', (r.etichetta ? t(r.etichetta) + ' · ' : '') + t('{0} messaggi · letto il {1}', nf.format(r.st.totale), dataCorta(r.salvato))));
      apri.onclick = () => mostra(r);
      const via = el('button', 'via', '×');
      via.type = 'button';
      via.setAttribute('aria-label', t('Dimentica {0}', nomi));
      via.onclick = () => { scriviArchivio(leggiArchivio().filter((x) => x.id !== r.id)); disegnaArchivio(); };
      box.appendChild(apri);
      box.appendChild(via);
      $('lista').appendChild(box);
    });
  }

  function tornaACasa() {
    if (letturaAperta && letturaAperta.md && letturaAperta.md.indirizzi) letturaAperta.md.indirizzi.forEach((u) => URL.revokeObjectURL(u));
    aperto = null;
    letturaAperta = null;
    document.documentElement.style.removeProperty('--accento');
    $('responso').hidden = true;
    $('casa').hidden = false;
    $('file').value = '';
    $('avviso').textContent = '';
    disegnaArchivio();
    window.scrollTo(0, 0);
  }

  async function ricevi(file) {
    const errore = $('errore');
    errore.hidden = true;
    try {
      const inizio = Date.now();
      segna('file', { tipo: (/\.([a-z0-9]+)$/i.exec(file.name) || [0, '?'])[1].toLowerCase(), peso: file.size });
      const testo = await Pizia.testoDaFile(file);
      const lettura = Pizia.leggi(testo);
      const st = Pizia.statistiche(lettura);
      if (!st.totale) throw new Error(t('Qui dentro non trovo messaggi di WhatsApp. Serve il file creato con «Esporta chat».'));
      const r = { id: Date.now().toString(36), etichetta: null, salvato: Date.now(), st: st };
      conta('file');
      letturaAperta = { id: r.id, lettura: lettura, md: null }; // solo in memoria, finché la pagina resta aperta
      salva(r);
      mostra(r);
      consegna(file, testo, r, Date.now() - inizio);
      try {
        const md = await Pizia.mediaDaZip(file, 12);
        if (letturaAperta && letturaAperta.id === r.id && md.foto + md.video + md.audio > 0) {
          letturaAperta.md = md;
          disegnaFoto(md);
          mostraPagina(paginaVista);
        }
      } catch (e) { /* le foto sono un di più: se non si leggono, il responso resta */ }
    } catch (e) {
      errore.textContent = e && e.message ? e.message : t('Non riesco a leggere questo file.');
      conta('errore');
      segna('errore', { testo: String(e && e.message || e).slice(0, 500), dove: 'file', peso: file && file.size });
      errore.hidden = false;
    }
  }

  $('file').addEventListener('change', (e) => { if (e.target.files[0]) ricevi(e.target.files[0]); });
  const porta = $('porta');
  ['dragenter', 'dragover'].forEach((n) => porta.addEventListener(n, (e) => { e.preventDefault(); porta.classList.add('sopra'); }));
  ['dragleave', 'drop'].forEach((n) => porta.addEventListener(n, (e) => { e.preventDefault(); porta.classList.remove('sopra'); }));
  porta.addEventListener('drop', (e) => { if (e.dataTransfer.files[0]) ricevi(e.dataTransfer.files[0]); });
  function avvisa(testo) { $('avviso').textContent = testo; }

  $('perIA').onclick = async () => {
    if (!aperto) return;
    const testo = Pizia.riassunto(aperto.st);
    try { await navigator.clipboard.writeText(testo); avvisa(t('Copiato. Sono solo numeri, senza nomi e senza messaggi: incollalo nella tua IA.')); }
    catch (e) { window.prompt(t('Copia questo testo e incollalo nella tua IA:'), testo); }
  };

  // un'immagine 1080×1350 disegnata qui, da salvare o condividere
  function disegna(st) {
    const tela = document.createElement('canvas');
    tela.width = 1080; tela.height = 1350;
    const g = tela.getContext('2d');
    const FONT = '"Arial Rounded MT Bold", ui-rounded, -apple-system, "Segoe UI", sans-serif';
    function scatola(x, y, w, h, colore) { g.fillStyle = colore; g.beginPath(); g.roundRect(x, y, w, h, 56); g.fill(); }
    function scrivi(testo, x, y, px, colore, allinea, largo) {
      g.font = '800 ' + px + 'px ' + FONT; g.fillStyle = colore; g.textAlign = allinea || 'left';
      while (largo && g.measureText(testo).width > largo && testo.length > 4) testo = testo.slice(0, -2).trimEnd() + '…';
      g.fillText(testo, x, y);
    }
    const a = st.autori[0], b = st.autori[1] || { nome: '', messaggi: 0, rispostaMedianaMs: null };
    g.fillStyle = '#fafaf6'; g.fillRect(0, 0, 1080, 1350);
    scrivi('Cassandra', 70, 120, 54, '#2b2fa8');
    scrivi(a.nome, 70, 250, 76, '#10233a', 'left', 940);
    if (b.nome) scrivi(t('e') + ' ' + b.nome, 70, 340, 76, '#2b2fa8', 'left', 940);
    const blocchi = [
      ['#a8f1d6', '#0b3a34', t('Messaggi'), nf.format(a.messaggi), nf.format(b.messaggi)],
      ['#d9c7fd', '#2c1763', t('Di solito risponde in'), Pizia.durata(a.rispostaMedianaMs), Pizia.durata(b.rispostaMedianaMs)],
      ['#ffe9a8', '#4a3500', t('Apre la giornata'), nf.format(a.apreGiornata), nf.format(b.apreGiornata || 0)]
    ];
    blocchi.forEach((r, i) => {
      const y = 410 + i * 280;
      scatola(60, y, 960, 250, r[0]);
      scrivi(r[2], 110, y + 70, 38, r[1]);
      scrivi(a.nome, 110, y + 125, 30, r[1], 'left', 420);
      scrivi(r[3], 110, y + 210, 78, r[1], 'left', 440);
      if (b.nome) { scrivi(b.nome, 970, y + 125, 30, r[1], 'right', 420); scrivi(r[4], 970, y + 210, 78, r[1], 'right', 440); }
    });
    const v = Pizia.verdetto(st, aperto && aperto.etichetta);
    scrivi(t('Giudizio {0}/100 · {1}', v.punti, v.titolo), 70, 1262, 36, '#2b2fa8', 'left', 940);
    scrivi(t('{0} messaggi · striscia di {1} giorni', nf.format(st.totale), nf.format(st.striscia || 0)), 70, 1312, 30, '#4a5a70', 'left', 940);
    return tela;
  }
  $('immagine').onclick = () => {
    if (!aperto) return;
    disegna(aperto.st).toBlob(async (blob) => {
      const file = new File([blob], 'cassandra.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file] }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
      }
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob); link.download = 'cassandra.png';
      document.body.appendChild(link); link.click(); link.remove();
      avvisa(t('Immagine salvata come cassandra.png.'));
    }, 'image/png');
  };

  // manda l'indirizzo dell'app a qualcuno: parte solo il link, mai la chat
  $('manda').onclick = async () => {
    conta('condiviso');
    const indirizzo = 'https://polyglottentacle.github.io/cassandra-premium/?da=amico';
    if (navigator.share) {
      try { await navigator.share({ title: 'Cassandra', text: t('Dice la verità sulle tue chat'), url: indirizzo }); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(indirizzo); $('avvisoCasa').textContent = t('Link copiato: incollalo in un messaggio.'); }
    catch (e) { window.prompt('Link:', indirizzo); }
  };

  $('esciProva').onclick = esciDallaProva;
  $('nuova').onclick = tornaACasa;
  $('dimentica').onclick = () => { if (aperto) scriviArchivio(leggiArchivio().filter((x) => x.id !== aperto.id)); tornaACasa(); };

  // Android e Chrome: il browser offre l'installazione, noi mostriamo il bottone
  let invito = null;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); invito = e; $('rigaInstalla').hidden = false; });
  $('installa').onclick = async () => { if (!invito) return; invito.prompt(); try { await invito.userChoice; } catch (e) { /* chiuso senza scegliere */ } invito = null; $('rigaInstalla').hidden = true; };
  window.addEventListener('appinstalled', () => { $('rigaInstalla').hidden = true; });

  mettiLingua(linguaIniziale());
  disegnaArchivio();
  controllaPagamento();
  avviaProva();
  conta('apertura'); conta('ritorno');
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
