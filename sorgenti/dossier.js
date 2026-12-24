/* Cassandra · il dossier: prime volte, ieri e oggi, ritorni, frase di sempre, il film della chat e la chat d'esempio.
   Gira tutto sul dispositivo. Nel browser è window.Dossier, in Node si usa con require per le prove.
   Le frasi hanno l'italiano come chiave: [it, en, nl, es, pt, fr, de]. */
(function (radice, fabbrica) {
  if (typeof module === 'object' && module.exports) module.exports = fabbrica(require('../pizia.js'));
  else radice.Dossier = fabbrica(radice.Pizia);
})(typeof self !== 'undefined' ? self : this, function (Pizia) {
  'use strict';
  const LINGUE = ['it', 'en', 'nl', 'es', 'pt', 'fr', 'de'];
  const LOCALI = { it: 'it-IT', en: 'en-GB', nl: 'nl-NL', es: 'es-ES', pt: 'pt-BR', fr: 'fr-FR', de: 'de-DE' };
  const GIORNO = 86400000;
  const FRASI = [
    ['Il film della vostra chat', 'The film of your chat', 'De film van jullie chat', 'La película de vuestro chat', 'O filme da conversa de vocês', 'Le film de votre discussion', 'Der Film eures Chats'],
    ['Guarda il film', 'Watch the film', 'Bekijk de film', 'Ver la película', 'Ver o filme', 'Regarder le film', 'Film ansehen'],
    ['La vostra storia in {0} scene. Puoi salvarle come immagini o come video.', 'Your story in {0} scenes. Save them as images or as a video.', 'Jullie verhaal in {0} scènes. Bewaar ze als foto of als video.', 'Vuestra historia en {0} escenas. Puedes guardarlas como imágenes o como vídeo.', 'A história de vocês em {0} cenas. Salve como imagens ou como vídeo.', 'Votre histoire en {0} scènes. À enregistrer en images ou en vidéo.', 'Eure Geschichte in {0} Szenen. Als Bilder oder als Video speichern.'],
    ['La vostra storia in {0} scene, dalla prima parola al giudizio.', 'Your story in {0} scenes, from the first word to the verdict.', 'Jullie verhaal in {0} scènes, van het eerste woord tot het oordeel.', 'Vuestra historia en {0} escenas, de la primera palabra al veredicto.', 'A história de vocês em {0} cenas, da primeira palavra ao veredito.', 'Votre histoire en {0} scènes, du premier mot au verdict.', 'Eure Geschichte in {0} Szenen, vom ersten Wort bis zum Urteil.'],
    ['Le prime volte', 'First times', 'De eerste keren', 'Las primeras veces', 'As primeiras vezes', 'Les premières fois', 'Die ersten Male'],
    ['Le prime parole d\'affetto', 'The first words of love', 'De eerste lieve woorden', 'Las primeras palabras de cariño', 'As primeiras palavras de carinho', 'Les premiers mots d\'amour', 'Die ersten Liebesworte'],
    ['Il primo «mi manchi»', 'The first “I miss you”', 'De eerste “ik mis je”', 'El primer «te echo de menos»', 'O primeiro “saudade”', 'Le premier « tu me manques »', 'Das erste „du fehlst mir“'],
    ['Il primo nomignolo', 'The first pet name', 'Het eerste koosnaampje', 'El primer apodo cariñoso', 'O primeiro apelido carinhoso', 'Le premier petit nom', 'Der erste Kosename'],
    ['Il primo bacio scritto', 'The first written kiss', 'De eerste geschreven kus', 'El primer beso escrito', 'O primeiro beijo escrito', 'Le premier bisou écrit', 'Der erste geschriebene Kuss'],
    ['La prima promessa', 'The first promise', 'De eerste belofte', 'La primera promesa', 'A primeira promessa', 'La première promesse', 'Das erste Versprechen'],
    ['La prima scusa', 'The first apology', 'De eerste sorry', 'La primera disculpa', 'O primeiro pedido de desculpa', 'Les premières excuses', 'Die erste Entschuldigung'],
    ['La prima gelosia', 'The first jealousy', 'De eerste jaloezie', 'Los primeros celos', 'O primeiro ciúme', 'La première jalousie', 'Die erste Eifersucht'],
    ['{0}, {1}', '{0}, on {1}', '{0}, op {1}', '{0}, el {1}', '{0}, em {1}', '{0}, le {1}', '{0}, am {1}'],
    ['Cassandra cerca le parole, non il contesto: leggi la frase prima di festeggiare.', 'Cassandra looks for words, not context: read the message before you celebrate.', 'Cassandra zoekt woorden, geen context: lees de zin voor je het viert.', 'Cassandra busca palabras, no el contexto: lee la frase antes de celebrar.', 'Cassandra procura palavras, não o contexto: leia a frase antes de comemorar.', 'Cassandra cherche des mots, pas le contexte : lisez la phrase avant de fêter ça.', 'Cassandra sucht Wörter, nicht den Zusammenhang: Lies den Satz, bevor du feierst.'],
    ['Ieri e oggi', 'Then and now', 'Toen en nu', 'Ayer y hoy', 'Antes e agora', 'Hier et aujourd\'hui', 'Damals und heute'],
    ['I primi {0} giorni a confronto con gli ultimi {0}.', 'The first {0} days compared with the last {0}.', 'De eerste {0} dagen vergeleken met de laatste {0}.', 'Los primeros {0} días comparados con los últimos {0}.', 'Os primeiros {0} dias comparados com os últimos {0}.', 'Les {0} premiers jours comparés aux {0} derniers.', 'Die ersten {0} Tage im Vergleich zu den letzten {0}.'],
    ['Messaggi al giorno', 'Messages a day', 'Berichten per dag', 'Mensajes al día', 'Mensagens por dia', 'Messages par jour', 'Nachrichten pro Tag'],
    ['{0}: quota dei messaggi', '{0}: share of messages', '{0}: aandeel berichten', '{0}: parte de los mensajes', '{0}: parte das mensagens', '{0} : part des messages', '{0}: Anteil der Nachrichten'],
    ['{0}: di solito risponde in', '{0}: usually replies in', '{0}: antwoordt meestal in', '{0}: suele responder en', '{0}: costuma responder em', '{0} : répond d\'habitude en', '{0}: antwortet meist in'],
    ['{0}: parole d\'affetto ogni 100 messaggi', '{0}: loving words per 100 messages', '{0}: lieve woorden per 100 berichten', '{0}: palabras de cariño por cada 100 mensajes', '{0}: palavras de carinho a cada 100 mensagens', '{0} : mots tendres pour 100 messages', '{0}: Liebesworte pro 100 Nachrichten'],
    ['prima', 'then', 'toen', 'antes', 'antes', 'avant', 'damals'],
    ['adesso', 'now', 'nu', 'ahora', 'agora', 'maintenant', 'heute'],
    ['Chi torna dopo il silenzio', 'Who comes back after silence', 'Wie terugkomt na stilte', 'Quién vuelve tras el silencio', 'Quem volta depois do silêncio', 'Qui revient après le silence', 'Wer nach der Stille zurückkommt'],
    ['{0} giorni di silenzio, poi {1}', '{0} days of silence, then {1}', '{0} dagen stilte, dan {1}', '{0} días de silencio, luego {1}', '{0} dias de silêncio, depois {1}', '{0} jours de silence, puis {1}', '{0} Tage Stille, dann {1}'],
    ['La frase di sempre', 'The line you always say', 'De vaste zin', 'La frase de siempre', 'A frase de sempre', 'La phrase de toujours', 'Der ewige Satz'],
    ['{0} · {1} volte', '{0} · {1} times', '{0} · {1} keer', '{0} · {1} veces', '{0} · {1} vezes', '{0} · {1} fois', '{0} · {1}-mal'],
    ['La vostra maratona', 'Your marathon', 'Jullie marathon', 'Vuestra maratón', 'A maratona de vocês', 'Votre marathon', 'Euer Marathon'],
    ['messaggi di fila in {0}', 'messages in a row in {0}', 'berichten achter elkaar in {0}', 'mensajes seguidos en {0}', 'mensagens seguidas em {0}', 'messages d\'affilée en {0}', 'Nachrichten am Stück in {0}'],
    ['messaggi in {0} giorni', 'messages in {0} days', 'berichten in {0} dagen', 'mensajes en {0} días', 'mensagens em {0} dias', 'messages en {0} jours', 'Nachrichten an {0} Tagen'],
    ['Circa {0} pagine di un libro', 'About {0} pages of a book', 'Ongeveer {0} pagina\'s van een boek', 'Unas {0} páginas de un libro', 'Cerca de {0} páginas de um livro', 'Environ {0} pages d\'un livre', 'Etwa {0} Buchseiten'],
    ['Chi tiene viva la chat', 'Who keeps the chat alive', 'Wie de chat levend houdt', 'Quién mantiene vivo el chat', 'Quem mantém a conversa viva', 'Qui fait vivre la discussion', 'Wer den Chat am Leben hält'],
    ['Come siete cambiati', 'How you have changed', 'Hoe jullie veranderd zijn', 'Cómo habéis cambiado', 'Como vocês mudaram', 'Comment vous avez changé', 'Wie ihr euch verändert habt'],
    ['Da {0} a {1} messaggi al giorno', 'From {0} to {1} messages a day', 'Van {0} naar {1} berichten per dag', 'De {0} a {1} mensajes al día', 'De {0} para {1} mensagens por dia', 'De {0} à {1} messages par jour', 'Von {0} auf {1} Nachrichten pro Tag'],
    ['Il vostro ritmo', 'Your rhythm', 'Jullie ritme', 'Vuestro ritmo', 'O ritmo de vocês', 'Votre rythme', 'Euer Rhythmus'],
    ['Sempre {0} messaggi al giorno', 'Still {0} messages a day', 'Nog steeds {0} berichten per dag', 'Siempre {0} mensajes al día', 'Sempre {0} mensagens por dia', 'Toujours {0} messages par jour', 'Immer noch {0} Nachrichten pro Tag'],
    ['giorni di silenzio', 'days of silence', 'dagen stilte', 'días de silencio', 'dias de silêncio', 'jours de silence', 'Tage Stille'],
    ['Poi {0} ha scritto:', 'Then {0} wrote:', 'Toen schreef {0}:', 'Luego {0} escribió:', 'Depois {0} escreveu:', 'Puis {0} a écrit :', 'Dann schrieb {0}:'],
    ['Poi è tornato un messaggio di {0}.', 'Then a message from {0} came back.', 'Toen kwam er weer een bericht van {0}.', 'Luego volvió un mensaje de {0}.', 'Depois voltou uma mensagem de {0}.', 'Puis un message de {0} est revenu.', 'Dann kam wieder eine Nachricht von {0}.'],
    ['Il giudizio', 'The verdict', 'Het oordeel', 'El veredicto', 'O veredito', 'Le verdict', 'Das Urteil'],
    ['Un gioco, non una sentenza', 'A game, not a ruling', 'Een spel, geen vonnis', 'Un juego, no una sentencia', 'Um jogo, não uma sentença', 'Un jeu, pas une sentence', 'Ein Spiel, kein Richterspruch'],
    ['{0} e {1}', '{0} and {1}', '{0} en {1}', '{0} y {1}', '{0} e {1}', '{0} et {1}', '{0} und {1}'],
    ['{0} e altri {1}', '{0} and {1} others', '{0} en {1} anderen', '{0} y {1} más', '{0} e mais {1}', '{0} et {1} autres', '{0} und {1} andere'],
    ['Dossier', 'Dossier', 'Dossier', 'Dosier', 'Dossiê', 'Dossier', 'Dossier'],
    ['Il dossier completo', 'The full dossier', 'Het volledige dossier', 'El dosier completo', 'O dossiê completo', 'Le dossier complet', 'Das ganze Dossier'],
    ['In questa chat ho trovato:', 'In this chat I found:', 'In deze chat vond ik:', 'En este chat he encontrado:', 'Nesta conversa encontrei:', 'Dans cette discussion, j\'ai trouvé :', 'In diesem Chat habe ich gefunden:'],
    ['un film di {0} scene con la vostra musica, da salvare', 'a film of {0} scenes with your own music, to save', 'een film van {0} scènes met jullie eigen muziek, om te bewaren', 'una película de {0} escenas con vuestra música, para guardar', 'um filme de {0} cenas com a música de vocês, para salvar', 'un film de {0} scènes avec votre musique, à enregistrer', 'einen Film mit {0} Szenen und eurer Musik, zum Speichern'],
    ['La musica nasce dalla vostra chat: ogni nota della melodia è un messaggio. Chi scrive sceglie lo strumento, la lunghezza sceglie la nota.', 'The music comes from your chat: every note of the melody is a message. The writer picks the instrument, the length picks the note.', 'De muziek komt uit jullie chat: elke noot van de melodie is een bericht. Wie schrijft kiest het instrument, de lengte kiest de noot.', 'La música nace de vuestro chat: cada nota de la melodía es un mensaje. Quien escribe elige el instrumento, la longitud elige la nota.', 'A música nasce da conversa de vocês: cada nota da melodia é uma mensagem. Quem escreve escolhe o instrumento, o tamanho escolhe a nota.', 'La musique naît de votre discussion : chaque note de la mélodie est un message. Qui écrit choisit l\'instrument, la longueur choisit la note.', 'Die Musik entsteht aus eurem Chat: Jede Note der Melodie ist eine Nachricht. Wer schreibt, wählt das Instrument, die Länge wählt den Ton.'],
    ['Spegni la musica', 'Turn music off', 'Muziek uit', 'Apagar la música', 'Desligar a música', 'Couper la musique', 'Musik aus'],
    ['Accendi la musica', 'Turn music on', 'Muziek aan', 'Encender la música', 'Ligar a música', 'Activer la musique', 'Musik an'],
    ['{0} prime volte, con data e frase', '{0} first times, with date and message', '{0} eerste keren, met datum en zin', '{0} primeras veces, con fecha y frase', '{0} primeiras vezes, com data e frase', '{0} premières fois, avec date et phrase', '{0} erste Male, mit Datum und Satz'],
    ['il confronto tra ieri e oggi', 'the comparison between then and now', 'de vergelijking tussen toen en nu', 'la comparación entre ayer y hoy', 'a comparação entre antes e agora', 'la comparaison entre hier et aujourd\'hui', 'den Vergleich zwischen damals und heute'],
    ['{0} ritorni dopo il silenzio', '{0} comebacks after silence', '{0} keer terug na stilte', '{0} regresos tras el silencio', '{0} retornos depois do silêncio', '{0} retours après le silence', '{0} Rückkehren nach der Stille'],
    ['1 prima volta, con data e frase', '1 first time, with date and message', '1 eerste keer, met datum en zin', '1 primera vez, con fecha y frase', '1 primeira vez, com data e frase', '1 première fois, avec date et phrase', '1 erstes Mal, mit Datum und Satz'],
    ['1 ritorno dopo il silenzio', '1 comeback after silence', '1 keer terug na stilte', '1 regreso tras el silencio', '1 retorno depois do silêncio', '1 retour après le silence', '1 Rückkehr nach der Stille'],
    ['tutte le frasi di ogni ricerca', 'all the messages of every search', 'alle zinnen van elke zoekopdracht', 'todas las frases de cada búsqueda', 'todas as frases de cada busca', 'toutes les phrases de chaque recherche', 'alle Sätze jeder Suche'],
    ['il dossier da stampare o salvare in PDF', 'the dossier to print or save as PDF', 'het dossier om te printen of als pdf te bewaren', 'el dosier para imprimir o guardar en PDF', 'o dossiê para imprimir ou salvar em PDF', 'le dossier à imprimer ou enregistrer en PDF', 'das Dossier zum Drucken oder als PDF'],
    ['Sblocca il dossier · {0}', 'Unlock the dossier · {0}', 'Ontgrendel het dossier · {0}', 'Desbloquea el dosier · {0}', 'Desbloqueie o dossiê · {0}', 'Débloquer le dossier · {0}', 'Dossier freischalten · {0}'],
    ['Paghi una volta e vale per tutte le tue chat su questo dispositivo. Nessun abbonamento.', 'Pay once, use it for all your chats on this device. No subscription.', 'Eén keer betalen, voor al je chats op dit apparaat. Geen abonnement.', 'Pagas una vez y vale para todos tus chats en este dispositivo. Sin suscripción.', 'Você paga uma vez e vale para todas as suas conversas neste dispositivo. Sem assinatura.', 'Vous payez une fois, pour toutes vos discussions sur cet appareil. Sans abonnement.', 'Einmal zahlen, für alle deine Chats auf diesem Gerät. Kein Abo.'],
    ['Questa chat è corta: il dossier avrà poco da raccontare. Ti consiglio di provarne una più lunga.', 'This chat is short, so the dossier will have little to tell. Try a longer one first.', 'Deze chat is kort: het dossier heeft weinig te vertellen. Probeer eerst een langere.', 'Este chat es corto: el dosier tendrá poco que contar. Prueba antes con uno más largo.', 'Esta conversa é curta: o dossiê terá pouco a contar. Experimente antes uma mais longa.', 'Cette discussion est courte : le dossier aura peu à raconter. Essayez-en d\'abord une plus longue.', 'Dieser Chat ist kurz: Das Dossier hat wenig zu erzählen. Probier erst einen längeren.'],
    ['Ho già pagato', 'I already paid', 'Ik heb al betaald', 'Ya he pagado', 'Já paguei', 'J\'ai déjà payé', 'Ich habe schon bezahlt'],
    ['Incolla il link del tuo acquisto', 'Paste your purchase link', 'Plak je aankooplink', 'Pega el enlace de tu compra', 'Cole o link da sua compra', 'Collez le lien de votre achat', 'Füge deinen Kauf-Link ein'],
    ['Attiva', 'Activate', 'Activeren', 'Activar', 'Ativar', 'Activer', 'Aktivieren'],
    ['Copia il link per gli altri tuoi dispositivi', 'Copy the link for your other devices', 'Kopieer de link voor je andere apparaten', 'Copia el enlace para tus otros dispositivos', 'Copie o link para seus outros dispositivos', 'Copier le lien pour vos autres appareils', 'Link für deine anderen Geräte kopieren'],
    ['Tienilo per te: apre il dossier a chi lo usa.', 'Keep it to yourself: it unlocks the dossier for whoever uses it.', 'Houd hem voor jezelf: wie hem gebruikt, opent het dossier.', 'Guárdalo para ti: abre el dosier a quien lo use.', 'Guarde só para você: ele abre o dossiê para quem usar.', 'Gardez-le pour vous : il ouvre le dossier à qui l\'utilise.', 'Behalte ihn für dich: Er öffnet das Dossier für jeden, der ihn nutzt.'],
    ['I pagamenti non sono ancora attivi. Intanto guarda la chat d\'esempio.', 'Payments are not active yet. Meanwhile, look at the example chat.', 'Betalen kan nog niet. Bekijk intussen de voorbeeldchat.', 'Los pagos aún no están activos. Mientras tanto, mira el chat de ejemplo.', 'Os pagamentos ainda não estão ativos. Enquanto isso, veja a conversa de exemplo.', 'Les paiements ne sont pas encore actifs. En attendant, regardez la discussion d\'exemple.', 'Zahlungen sind noch nicht aktiv. Sieh dir solange den Beispielchat an.'],
    ['Stampa o salva in PDF', 'Print or save as PDF', 'Print of bewaar als pdf', 'Imprimir o guardar en PDF', 'Imprimir ou salvar em PDF', 'Imprimer ou enregistrer en PDF', 'Drucken oder als PDF speichern'],
    ['Per il dossier ricarica il file: Cassandra non conserva i messaggi.', 'Load the file again for the dossier: Cassandra does not keep messages.', 'Laad het bestand opnieuw voor het dossier: Cassandra bewaart geen berichten.', 'Para el dosier vuelve a cargar el archivo: Cassandra no guarda los mensajes.', 'Para o dossiê, carregue o arquivo de novo: Cassandra não guarda as mensagens.', 'Pour le dossier, rechargez le fichier : Cassandra ne garde pas les messages.', 'Lade die Datei für das Dossier neu: Cassandra speichert keine Nachrichten.'],
    ['Prova con una chat d\'esempio', 'Try an example chat', 'Probeer een voorbeeldchat', 'Prueba con un chat de ejemplo', 'Teste com uma conversa de exemplo', 'Essayer avec une discussion d\'exemple', 'Mit einem Beispielchat testen'],
    ['Chat inventata: qui vedi il dossier completo, gratis.', 'Made-up chat: here you see the full dossier for free.', 'Verzonnen chat: hier zie je gratis het volledige dossier.', 'Chat inventado: aquí ves gratis el dosier completo.', 'Conversa inventada: aqui você vê o dossiê completo de graça.', 'Discussion inventée : vous voyez ici le dossier complet, gratuitement.', 'Erfundener Chat: Hier siehst du das ganze Dossier kostenlos.'],
    ['Salva la scena', 'Save this scene', 'Bewaar deze scène', 'Guardar la escena', 'Salvar a cena', 'Enregistrer la scène', 'Szene speichern'],
    ['Salva il video', 'Save the video', 'Bewaar de video', 'Guardar el vídeo', 'Salvar o vídeo', 'Enregistrer la vidéo', 'Video speichern'],
    ['Preparo il video: {0}%. Tieni aperta questa pagina.', 'Making the video: {0}%. Keep this page open.', 'Video maken: {0}%. Houd deze pagina open.', 'Preparando el vídeo: {0}%. Deja esta página abierta.', 'Preparando o vídeo: {0}%. Mantenha esta página aberta.', 'Préparation de la vidéo : {0} %. Gardez cette page ouverte.', 'Video wird erstellt: {0} %. Lass diese Seite offen.'],
    ['Il video è pronto', 'The video is ready', 'De video is klaar', 'El vídeo está listo', 'O vídeo está pronto', 'La vidéo est prête', 'Das Video ist fertig'],
    ['Il video non è riuscito. Puoi salvare le scene una per una.', 'The video did not work. You can save the scenes one by one.', 'De video is niet gelukt. Je kunt de scènes één voor één bewaren.', 'El vídeo no ha salido. Puedes guardar las escenas una a una.', 'O vídeo não deu certo. Você pode salvar as cenas uma a uma.', 'La vidéo a échoué. Vous pouvez enregistrer les scènes une par une.', 'Das Video hat nicht geklappt. Du kannst die Szenen einzeln speichern.'],
    ['Chiudi il film', 'Close the film', 'Sluit de film', 'Cerrar la película', 'Fechar o filme', 'Fermer le film', 'Film schließen'],
    ['Scena precedente', 'Previous scene', 'Vorige scène', 'Escena anterior', 'Cena anterior', 'Scène précédente', 'Vorherige Szene'],
    ['Scena successiva', 'Next scene', 'Volgende scène', 'Escena siguiente', 'Próxima cena', 'Scène suivante', 'Nächste Szene'],
    ['Pausa', 'Pause', 'Pauze', 'Pausa', 'Pausa', 'Pause', 'Pause'],
    ['Riprendi', 'Resume', 'Verder', 'Reanudar', 'Continuar', 'Reprendre', 'Weiter'],
    ['Scena {0} di {1}: {2}', 'Scene {0} of {1}: {2}', 'Scène {0} van {1}: {2}', 'Escena {0} de {1}: {2}', 'Cena {0} de {1}: {2}', 'Scène {0} sur {1} : {2}', 'Szene {0} von {1}: {2}'],
    ['Le scene contengono nomi e frasi della chat: chiedi il permesso prima di pubblicarle.', 'Scenes contain names and messages from the chat: ask permission before you post them.', 'De scènes bevatten namen en zinnen uit de chat: vraag toestemming voor je ze plaatst.', 'Las escenas contienen nombres y frases del chat: pide permiso antes de publicarlas.', 'As cenas contêm nomes e frases da conversa: peça permissão antes de publicar.', 'Les scènes contiennent des noms et des phrases de la discussion : demandez l\'accord avant de les publier.', 'Die Szenen enthalten Namen und Sätze aus dem Chat: Bitte um Erlaubnis, bevor du sie postest.'],
    ['Altre {0} scene ti aspettano', '{0} more scenes are waiting', 'Er wachten nog {0} scènes', 'Te esperan {0} escenas más', 'Mais {0} cenas esperam por você', '{0} autres scènes vous attendent', '{0} weitere Szenen warten'],
    ['Vedi cosa contiene', 'See what\'s inside', 'Bekijk wat erin zit', 'Mira qué contiene', 'Veja o que tem dentro', 'Voir ce qu\'il contient', 'Sieh, was drin ist'],
    ['Nel dossier completo', 'In the full dossier', 'In het volledige dossier', 'En el dosier completo', 'No dossiê completo', 'Dans le dossier complet', 'Im ganzen Dossier']
  ];
  const DIZ = {};
  LINGUE.forEach((l, i) => { DIZ[l] = {}; FRASI.forEach((f) => { DIZ[l][f[0]] = f[i]; }); });
  let lingua = 'it';
  function t(chiave) {
    let s = DIZ[lingua][chiave];
    if (s == null) return Pizia.t.apply(null, arguments);
    for (let i = 1; i < arguments.length; i++) s = s.split('{' + (i - 1) + '}').join(String(arguments[i]));
    return s;
  }
  const num = (n, d) => new Intl.NumberFormat(LOCALI[lingua], { maximumFractionDigits: d || 0, minimumFractionDigits: 0 }).format(n);
  const data = (ms) => new Date(ms).toLocaleDateString(LOCALI[lingua], { day: 'numeric', month: 'long', year: 'numeric' });

  // ---- i calcoli ----
  const PRIME = [['amore', 'Le prime parole d\'affetto'], ['manchi', 'Il primo «mi manchi»'], ['nomignoli', 'Il primo nomignolo'], ['baci', 'Il primo bacio scritto'], ['promesse', 'La prima promessa'], ['scuse', 'La prima scusa'], ['gelosia', 'La prima gelosia']];
  function maratona(m) {
    let meglio = null, da = 0;
    for (let i = 0; i <= m.length; i++) {
      if (i && (i === m.length || m[i].timestamp - m[i - 1].timestamp > 1800000)) {
        if (!meglio || i - da > meglio.messaggi) meglio = { messaggi: i - da, inizio: m[da].timestamp.getTime(), ms: m[i - 1].timestamp - m[da].timestamp };
        da = i;
      }
    }
    return meglio && meglio.messaggi >= 20 && meglio.ms >= 60000 ? meglio : null;
  }
  function ritorni(m) {
    const r = [];
    for (let i = 1; i < m.length; i++) {
      const ms = m[i].timestamp - m[i - 1].timestamp;
      if (ms > 3 * GIORNO) r.push({ giorni: Math.round(ms / GIORNO), quando: m[i].timestamp.getTime(), autore: m[i].autore, testo: m[i].tipo === 'testo' ? m[i].testo : '' });
    }
    return r.sort((a, b) => b.giorni - a.giorni);
  }
  function fraseFissa(m, autore) {
    const conti = new Map();
    m.forEach((x) => {
      if (x.autore !== autore || x.tipo !== 'testo' || x.testo.length > 60 || /https?:/.test(x.testo)) return;
      const k = x.testo.toLowerCase().replace(/[^\p{L}\p{N}' ]/gu, ' ').replace(/\s+/g, ' ').trim(), p = k.split(' ').length;
      if (p < 2 || p > 6) return;
      const c = conti.get(k) || { testo: x.testo.trim(), volte: 0 };
      c.volte++; conti.set(k, c);
    });
    let meglio = null;
    conti.forEach((c) => { if (c.volte >= 3 && (!meglio || c.volte > meglio.volte)) meglio = c; });
    return meglio && { autore: autore, testo: meglio.testo, volte: meglio.volte };
  }
  function confronto(m) {
    if (m.length < 100) return null;
    const a = m[0].timestamp.getTime(), z = m[m.length - 1].timestamp.getTime(), tutti = (z - a) / GIORNO;
    if (tutti < 60) return null;
    const giorni = Math.min(90, Math.floor(tutti / 2)), span = giorni * GIORNO;
    const prima = Pizia.statistiche({ messaggi: m.filter((x) => x.timestamp.getTime() < a + span) });
    const adesso = Pizia.statistiche({ messaggi: m.filter((x) => x.timestamp.getTime() > z - span) });
    if (prima.totale < 20 || adesso.totale < 20) return null;
    return { giorni: giorni, prima: prima, adesso: adesso };
  }
  // ---- la musica: 64 messaggi presi lungo tutta la chat diventano 64 note ----
  function noteDi(m, st) {
    const scritti = m.filter((x) => x.tipo === 'testo'), da = scritti.length ? scritti : m, primo = st.autori[0] && st.autori[0].nome, note = [];
    for (let i = 0; i < 64 && da.length; i++) {
      const x = da[Math.floor(i * da.length / 64)], n = (x.testo || '').length;
      note.push([x.autore === primo ? 0 : 1, n % 8]); // il numero di lettere sceglie la nota della scala
    }
    return note;
  }
  const BATTUTA = 1.7; // secondi: nel video una scena dura 2 battute, nel film sullo schermo 3
  /** Compone il sottofondo: 16 battute che si ripetono senza stacco. Ritorna i campioni, da -1 a 1. */
  function musica(d, punti, hz) {
    const N = Math.round(16 * BATTUTA * hz), out = new Float32Array(N), PI2 = Math.PI * 2;
    const somma = d.note.reduce((s, x, i) => (s * 31 + x[0] * 8 + x[1] + i) % 9973, 7), base = 48 + somma % 7; // ogni chat ha la sua tonalità
    const lieta = punti >= 45, scala = lieta ? [0, 2, 4, 7, 9] : [0, 3, 5, 7, 10];
    const giro = (punti >= 70 ? [[0, 4, 7], [7, 11, 14], [9, 12, 16], [5, 9, 12]] : lieta ? [[9, 12, 16], [5, 9, 12], [0, 4, 7], [7, 11, 14]] : [[0, 3, 7], [8, 12, 15], [3, 7, 10], [10, 14, 17]]);
    const f = (n) => 440 * Math.pow(2, (n - 69) / 12);
    // le code che superano la fine rientrano dall'inizio: così il giro non si sente
    const suona = (t, dura, forza, onda) => { const i0 = Math.round(t * hz), k = Math.round(dura * hz); for (let i = 0; i < k; i++) out[(i0 + i) % N] += onda(i / hz, i / k) * forza; };
    for (let b = 0; b < 16; b++) {
      const t = b * BATTUTA, acc = giro[b % 4];
      acc.forEach((n, j) => { const w = f(base + 12 + n) * PI2, w2 = w * 1.004; suona(t, BATTUTA * 1.35, .055, (x, q) => (Math.sin(w * x) + Math.sin(w2 * x) + .25 * Math.sin(2 * w * x)) * Math.sin(Math.PI * Math.min(1, q)) * (j ? 1 : .8)); });
      const wb = f(base - 12 + acc[0] % 12) * PI2;
      [0, .5].forEach((q) => suona(t + q * BATTUTA, BATTUTA * .48, .2, (x) => (Math.sin(wb * x) + .3 * Math.sin(2 * wb * x)) * Math.min(1, x / .012) * Math.exp(-3.2 * x)));
      if (b >= 4) { // il battito arriva dopo la prima frase
        [0, .5].forEach((q) => suona(t + q * BATTUTA, .22, .3, (x) => Math.sin(PI2 * (48 * x + 3 * (1 - Math.exp(-30 * x)))) * Math.exp(-16 * x) * Math.min(1, x / .003)));
        let r = 1 + b; [.25, .75].forEach((q) => suona(t + q * BATTUTA, .07, .035, (x) => { r = (r * 16807) % 2147483647; return (r / 1073741823 - 1) * Math.exp(-60 * x); }));
      }
      [0, .375, .5, .75].forEach((q, j) => { // quattro messaggi per battuta
        const x0 = d.note[(b * 4 + j) % (d.note.length || 1)]; if (!x0) return;
        const acuto = !x0[0], grado = x0[1], nota = base + (acuto ? 24 : 12) + scala[grado % 5] + 12 * Math.floor(grado / 5), w = f(nota) * PI2;
        suona(t + q * BATTUTA, 1.3, acuto ? .13 : .16, acuto
          ? (x) => (Math.sin(w * x) + .35 * Math.sin(3 * w * x) * Math.exp(-9 * x)) * Math.min(1, x / .004) * Math.exp(-3.6 * x) // carillon
          : (x) => (Math.sin(w * x) + .5 * Math.sin(2 * w * x) * Math.exp(-5 * x) + .2 * Math.sin(4 * w * x) * Math.exp(-12 * x)) * Math.min(1, x / .006) * Math.exp(-4.2 * x)); // corda pizzicata
      });
    }
    let picco = 0; for (let i = 0; i < N; i++) { out[i] = Math.tanh(out[i] * 1.2); picco = Math.max(picco, Math.abs(out[i])); }
    if (picco) for (let i = 0; i < N; i++) out[i] *= .8 / picco;
    return out;
  }
  /** Il dossier di una chat. Tutto in memoria: chi lo chiama non deve salvarlo. */
  function calcola(lettura, st) {
    const m = lettura.messaggi.filter((x) => x.tipo !== 'sistema' && x.autore);
    const prime = PRIME.map((p) => { const f = Pizia.cerca(lettura, { tema: p[0] })[0]; return f && { id: p[0], titolo: p[1], quando: f.quando, autore: f.autore, testo: f.testo }; }).filter(Boolean).sort((a, b) => a.quando - b.quando);
    return {
      prime: prime, ritorni: ritorni(m), maratona: maratona(m), confronto: confronto(m),
      frasi: st.autori.slice(0, 2).map((a) => fraseFissa(m, a.nome)).filter(Boolean),
      note: noteDi(m, st),
      pagine: Math.round(st.autori.reduce((s, a) => s + a.parole, 0) / 250),
      corta: st.totale < 100
    };
  }
  /** Le righe di «Ieri e oggi»: [etichetta, prima, adesso] già pronte da leggere. */
  function righeConfronto(c) {
    const righe = [[t('Messaggi al giorno'), num(c.prima.totale / c.giorni, 1), num(c.adesso.totale / c.giorni, 1)]];
    c.adesso.autori.slice(0, 2).forEach((b) => {
      const a = c.prima.autori.find((x) => x.nome === b.nome);
      if (!a) return;
      righe.push([t('{0}: quota dei messaggi', b.nome), Math.round(a.messaggi / c.prima.totale * 100) + '%', Math.round(b.messaggi / c.adesso.totale * 100) + '%']);
      if (a.rispostaMedianaMs != null && b.rispostaMedianaMs != null) righe.push([t('{0}: di solito risponde in', b.nome), Pizia.durata(a.rispostaMedianaMs), Pizia.durata(b.rispostaMedianaMs)]);
      if (a.affetto || b.affetto) righe.push([t('{0}: parole d\'affetto ogni 100 messaggi', b.nome), num(a.affetto / a.messaggi * 100, 1), num(b.affetto / b.messaggi * 100, 1)]);
    });
    return righe;
  }

  // ---- il film: ogni scena si disegna da sola su una tela 1080×1920, p va da 0 a 1 ----
  const W = 1080, H = 1920, FONT = '"Arial Rounded MT Bold", "SF Pro Rounded", ui-rounded, -apple-system, "Segoe UI", Roboto, sans-serif';
  const C = { notte: '#10233a', carta: '#fafaf6', indaco: '#2b2fa8', viola: '#7b3fe4', menta: '#a8f1d6', oro: '#ffd23f', rosa: '#ffbfd0', lilla: '#d9c7fd', cielo: '#bde6fb', rosso: '#e23b4e' };
  const frena = (x) => 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3);
  const fase = (p, da, a) => frena((p - da) / (a - da));
  function righeDi(g, s, largo, massimo) {
    const out = []; let ora = '';
    String(s).replace(/\s+/g, ' ').trim().split(' ').forEach((parola) => {
      while (g.measureText(parola).width > largo && parola.length > 1) { // parola più larga della tela: si spezza
        let n = parola.length; while (n > 1 && g.measureText(parola.slice(0, n)).width > largo) n--;
        if (ora) { out.push(ora); ora = ''; }
        out.push(parola.slice(0, n)); parola = parola.slice(n);
      }
      const prova = ora ? ora + ' ' + parola : parola;
      if (g.measureText(prova).width > largo) { out.push(ora); ora = parola; } else ora = prova;
    });
    if (ora) out.push(ora);
    if (out.length > massimo) { out.length = massimo; let u = Array.from(out[massimo - 1]); while (u.length && g.measureText(u.join('') + '…').width > largo) u.pop(); out[massimo - 1] = u.join('').trimEnd() + '…'; }
    return out;
  }
  // scrive e ritorna la y dopo l'ultima riga; rimpicciolisce finché sta in «massimo» righe
  function scrivi(g, s, x, y, px, colore, o) {
    o = Object.assign({ largo: 900, massimo: 3, minimo: 40, allinea: 'left', peso: 800, alfa: 1, passo: 1.14 }, o);
    let righe;
    for (;;) { g.font = o.peso + ' ' + px + 'px ' + FONT; righe = righeDi(g, s, o.largo, 99); if (righe.length <= o.massimo || px <= o.minimo) break; px -= 4; }
    righe = righeDi(g, s, o.largo, o.massimo);
    g.save(); g.globalAlpha *= o.alfa; g.fillStyle = colore; g.textAlign = o.allinea; g.textBaseline = 'alphabetic';
    righe.forEach((r, i) => g.fillText(r, x, y + px + i * px * o.passo)); g.restore();
    return y + righe.length * px * o.passo;
  }
  function fumetto(g, s, y, sinistra, colore, inchiostro, p, massimo) {
    g.font = '700 54px ' + FONT;
    const righe = righeDi(g, s, 720, massimo || 6), largo = Math.max(150, Math.max.apply(null, righe.map((r) => g.measureText(r).width))) + 96, alto = righe.length * 68 + 76, x = sinistra ? 90 : W - 90 - largo;
    g.save(); g.translate(sinistra ? x : x + largo, y + alto); g.scale(p, p); g.translate(sinistra ? -x : -(x + largo), -(y + alto));
    g.fillStyle = colore; g.beginPath(); g.roundRect(x, y, largo, alto, sinistra ? [52, 52, 52, 10] : [52, 52, 10, 52]); g.fill();
    g.fillStyle = inchiostro; g.textAlign = 'left'; righe.forEach((r, i) => g.fillText(r, x + 48, y + 84 + i * 68)); g.restore();
    return y + alto;
  }
  function scene(r, d, verdetto) {
    const st = r.st, a = st.autori[0], b = st.autori[1], tutte = [];
    const nomi = st.autori.length === 2 ? t('{0} e {1}', a.nome, b.nome) : st.autori.length > 2 ? t('{0} e altri {1}', a.nome, st.autori.length - 1) : a.nome;
    const metti = (titolo, sfondo, inchiostro, disegna) => tutte.push({ titolo: titolo, sfondo: sfondo, inchiostro: inchiostro, disegna: disegna });
    metti(nomi, C.indaco, '#fff', (g, p, f) => {
      const y = scrivi(g, nomi, 90, 260, 150, '#fff', { massimo: 4, minimo: 84, alfa: fase(p, 0, .25) });
      scrivi(g, data(st.primo.quando) + ' – ' + data(st.ultimo), 90, y + 30, 46, C.oro, { massimo: 2, alfa: fase(p, .15, .4) });
      const s = fase(p, .05, .45);
      if (f) { g.drawImage(f.angelo, 60, 1920 - 760 * s, 560, 672); g.drawImage(f.diavolo, 490, 1960 - 760 * s, 560, 672); }
    });
    metti(num(st.totale), C.menta, '#0b3a34', (g, p) => {
      for (let i = 0; i < 26; i++) { // i messaggi piovono e si ammucchiano
        const q = fase(p, i * .018, i * .018 + .3), riga = Math.floor(i / 4), x = 90 + (i % 4) * 235 + (riga % 2) * 40 - 20, y = 1650 - riga * 118;
        g.save(); g.globalAlpha = q; g.fillStyle = i % 3 === 1 ? C.oro : i % 3 ? '#fff' : '#22c9a5'; g.beginPath(); g.roundRect(x, y - (1 - q) * 900, 200, 92, 34); g.fill(); g.restore();
      }
      const y = scrivi(g, num(st.totale * fase(p, 0, .5)), 90, 210, 250, '#0b3a34', { massimo: 1, minimo: 120 });
      const y2 = scrivi(g, t('messaggi in {0} giorni', num(st.giorniAttivi)), 90, y + 10, 72, '#0b3a34', { massimo: 2 });
      if (d.pagine > 1) scrivi(g, t('Circa {0} pagine di un libro', num(d.pagine)), 90, y2 + 30, 52, '#0b3a34', { alfa: fase(p, .4, .65), massimo: 2 });
    });
    if (b) metti(t('Chi tiene viva la chat'), C.carta, C.notte, (g, p) => {
      scrivi(g, t('Chi tiene viva la chat'), 90, 210, 104, C.notte, { massimo: 3 });
      const chi = st.autori.slice(0, 3), mx = chi[0].messaggi, l = (900 - (chi.length - 1) * 40) / chi.length;
      chi.forEach((x, i) => {
        const h = Math.max(24, 900 * x.messaggi / mx * fase(p, .1 + i * .08, .6 + i * .08)), sx = 90 + i * (l + 40);
        g.fillStyle = [C.indaco, '#ff5d8f', '#22c9a5'][i]; g.beginPath(); g.roundRect(sx, 1680 - h, l, h, [44, 44, 0, 0]); g.fill();
        scrivi(g, Math.round(x.messaggi / st.totale * 100) + '%', sx + l / 2, 1680 - h - 118, 92, C.notte, { allinea: 'center', massimo: 1, largo: l + 30 });
        scrivi(g, x.nome, sx + l / 2, 1694, 54, C.notte, { allinea: 'center', massimo: 1, largo: l + 20, minimo: 38 });
      });
    });
    const M = d.maratona;
    if (M) metti(t('La vostra maratona'), C.oro, '#4a3500', (g, p) => {
      scrivi(g, t('La vostra maratona'), 90, 210, 112, '#3a2a00', { massimo: 2 });
      const q = fase(p, .05, .65), n = Math.min(120, M.messaggi);
      for (let i = 0; i < n; i++) { // un segno per messaggio, in cerchio come un cronometro
        const an = -Math.PI / 2 + i / n * Math.PI * 2, su = i / n < q;
        g.strokeStyle = su ? '#e23b4e' : '#e0b21f'; g.lineWidth = n > 80 ? 11 : 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(540 + Math.cos(an) * 330, 1010 + Math.sin(an) * 330); g.lineTo(540 + Math.cos(an) * 400, 1010 + Math.sin(an) * 400); g.stroke();
      }
      scrivi(g, num(M.messaggi * q), 540, 880, 210, '#3a2a00', { allinea: 'center', massimo: 1, largo: 560 });
      const y = scrivi(g, t('messaggi di fila in {0}', Pizia.durata(M.ms)), 540, 1470, 70, '#3a2a00', { allinea: 'center', massimo: 2 });
      scrivi(g, data(M.inizio), 540, y + 18, 50, '#3a2a00', { allinea: 'center', massimo: 1, alfa: fase(p, .5, .7) });
    });
    const F = d.prime.find((x) => x.id === 'amore') || d.prime[0];
    if (F) metti(t(F.titolo), C.rosa, '#5e0f2e', (g, p) => {
      const y = scrivi(g, t(F.titolo), 90, 210, 116, '#5e0f2e', { massimo: 4 });
      const k = 1 + Math.sin(p * Math.PI * 6) * .03; // un cuore che batte
      g.save(); g.translate(540, 1500); g.scale(5.6 * k, 5.6 * k); g.fillStyle = C.rosso; g.globalAlpha = fase(p, 0, .3); g.beginPath(); g.moveTo(0, 38); g.bezierCurveTo(-70, -8, -42, -56, 0, -24); g.bezierCurveTo(42, -56, 70, -8, 0, 38); g.fill(); g.restore();
      fumetto(g, F.testo, Math.max(y + 80, 740), true, '#fff', C.notte, fase(p, .2, .5), 5);
      scrivi(g, t('{0}, {1}', F.autore, data(F.quando)), 540, 1725, 50, '#5e0f2e', { allinea: 'center', massimo: 1, alfa: fase(p, .45, .7) });
    });
    if (d.frasi.length) metti(t('La frase di sempre'), C.lilla, '#2c1763', (g, p) => {
      let y = scrivi(g, t('La frase di sempre'), 90, 210, 116, '#2c1763', { massimo: 3 }) + 130;
      d.frasi.forEach((f, i) => {
        const q = fase(p, .1 + i * .25, .4 + i * .25), sin = !i;
        y = fumetto(g, f.testo, y, sin, sin ? '#fff' : C.viola, sin ? C.notte : '#fff', q, 3);
        y = scrivi(g, t('{0} · {1} volte', f.autore, num(f.volte)), sin ? 100 : 980, y + 18, 50, '#2c1763', { allinea: sin ? 'left' : 'right', massimo: 1, alfa: q }) + 110;
      });
    });
    const R = d.ritorni[0];
    if (R) metti(num(R.giorni) + ' ' + t('giorni di silenzio'), C.notte, '#fff', (g, p) => {
      const y = scrivi(g, num(R.giorni * fase(p, 0, .45)), 90, 210, 300, '#fff', { massimo: 1 });
      scrivi(g, t('giorni di silenzio'), 90, y, 88, '#fff', { massimo: 2 });
      const n = Math.min(R.giorni, 60), col = 10; // un punto per ogni giorno muto
      for (let i = 0; i < n; i++) { g.fillStyle = i === n - 1 ? C.oro : '#5a6c8c'; g.globalAlpha = p * 1.6 > i / n ? 1 : .15; g.beginPath(); g.arc(120 + (i % col) * 92, 860 + Math.floor(i / col) * 78, i === n - 1 ? 24 : 15, 0, 7); g.fill(); } g.globalAlpha = 1;
      const yy = 880 + Math.ceil(n / col) * 78 + 50;
      const y2 = scrivi(g, R.testo ? t('Poi {0} ha scritto:', R.autore) : t('Poi è tornato un messaggio di {0}.', R.autore), 90, yy, 60, C.oro, { massimo: 2, alfa: fase(p, .4, .6) });
      if (R.testo) fumetto(g, R.testo, y2 + 40, true, '#fff', C.notte, fase(p, .5, .75), 3);
    });
    const K = d.confronto, ritmo = K && [num(K.prima.totale / K.giorni, 1), num(K.adesso.totale / K.giorni, 1)];
    const cambio = t(ritmo && ritmo[0] !== ritmo[1] ? 'Come siete cambiati' : 'Il vostro ritmo'); // «cambiati» solo se i numeri lo dicono
    if (st.mesi.length > 2) metti(cambio, C.cielo, '#0b3550', (g, p) => {
      const y = scrivi(g, cambio, 90, 210, 116, '#0b3550', { massimo: 3 });
      if (ritmo) scrivi(g, ritmo[0] === ritmo[1] ? t('Sempre {0} messaggi al giorno', ritmo[0]) : t('Da {0} a {1} messaggi al giorno', ritmo[0], ritmo[1]), 90, y + 30, 66, '#0b3550', { massimo: 3, alfa: fase(p, .2, .45) });
      const mesi = st.mesi, mx = Math.max.apply(null, mesi.map((m) => m.totale)), q = fase(p, .1, .75), l = 900 / mesi.length;
      mesi.forEach((m, i) => { const h = 760 * m.totale / mx * fase(q, i / mesi.length * .6, i / mesi.length * .6 + .4); g.fillStyle = m.totale === mx ? C.rosso : '#0b7fab'; g.beginPath(); g.roundRect(90 + i * l + l * .08, 1640 - h, l * .84, Math.max(6, h), [Math.min(22, l * .3), Math.min(22, l * .3), 0, 0]); g.fill(); });
      const nome = (m) => { const x = m.mese.split('-'); return new Date(+x[0], +x[1] - 1, 1).toLocaleDateString(LOCALI[lingua], { month: 'short', year: 'numeric' }); };
      scrivi(g, nome(mesi[0]), 90, 1660, 44, '#0b3550', { massimo: 1 }); scrivi(g, nome(mesi[mesi.length - 1]), 990, 1660, 44, '#0b3550', { massimo: 1, allinea: 'right' });
    });
    metti(t('Il giudizio'), C.viola, '#fff', (g, p, f) => {
      scrivi(g, t('Il giudizio'), 90, 210, 92, C.oro, { massimo: 1 });
      const q = fase(p, .15, .65), alto = 880, base = 1660;
      g.fillStyle = C.notte; g.beginPath(); g.roundRect(150, base - alto - 40, 150, alto + 80, 34); g.fill();
      ['#e23b4e', '#ff7b54', '#ffb23f', '#f2c94c', '#9acd32', '#22c9a5', '#3fb6ff'].forEach((c, i) => { g.fillStyle = c; g.globalAlpha = verdetto.punti * q >= i * 100 / 7 ? 1 : .22; g.fillRect(168, base - (i + 1) * alto / 7 + 6, 114, alto / 7 - 10); }); g.globalAlpha = 1;
      g.fillStyle = '#fff'; g.beginPath(); g.roundRect(134, base - alto * verdetto.punti / 100 * q - 16, 182, 32, 12); g.fill();
      scrivi(g, Math.round(verdetto.punti * q) + '', 360, 370, 330, '#fff', { massimo: 1, largo: 640 });
      scrivi(g, verdetto.titolo, 370, 790, 88, '#fff', { massimo: 5, largo: 620, minimo: 54, alfa: fase(p, .5, .75) });
      if (f) { g.drawImage(f.angelo, 380, 1330, 290, 348); g.drawImage(f.diavolo, 690, 1330, 290, 348); }
    });
    return tutte;
  }
  /** Disegna una scena, con il marchio in fondo. */
  function disegna(g, scena, p, figure) {
    g.fillStyle = scena.sfondo; g.fillRect(0, 0, W, H);
    scena.disegna(g, p, figure);
    if (scena.sfondo === C.indaco) return; // sulla copertina i due personaggi arrivano fino in fondo
    scrivi(g, 'Cassandra', 90, 1800, 44, scena.inchiostro, { massimo: 1 });
    scrivi(g, t('Un gioco, non una sentenza'), 990, 1806, 34, scena.inchiostro, { massimo: 1, allinea: 'right', peso: 600, minimo: 26, largo: 620 });
  }

  // ---- la chat d'esempio: inventata, sempre uguale ----
  // n: frasi qualunque · f: la frase fissa di ciascuno · a: affetto · m: mi manchi · b: baci · p: promessa · g: gelosia · s: ritorno dopo il silenzio
  const ESEMPI = {
    it: { n: ['Com\'è andata oggi?', 'Tutto bene, sono appena uscita', 'Pizza stasera?', 'Ahah sei il solito', 'Arrivo tra dieci minuti', 'Hai visto la foto che ti ho mandato?', 'Domani ho una giornata piena', 'Prendo io il pane', 'Che film guardiamo?', 'Grazie, mi hai salvato', 'Sono stanca ma felice', 'Ti chiamo dopo cena'], f: ['Buongiorno raggio di sole', 'Hai mangiato qualcosa?'], a: 'Ok lo dico io per primo: ti amo', m: 'Questa settimana è lunga, mi manchi', b: 'Notte, un bacio grande', nn: 'Dormi bene tesoro', p: 'Ti prometto che a giugno andiamo al mare', g: 'Un po\' gelosa lo sono, lo ammetto', s: 'Scusa. Ho sbagliato e questi giorni senza di te sono stati lunghissimi' },
    en: { n: ['How was your day?', 'All good, just left work', 'Pizza tonight?', 'Haha you never change', 'There in ten minutes', 'Did you see the photo I sent?', 'Tomorrow is a busy one', 'I\'ll get the bread', 'What are we watching?', 'Thanks, you saved me', 'Tired but happy', 'I\'ll call you after dinner'], f: ['Good morning sunshine', 'Did you eat something?'], a: 'Ok I\'ll say it first: I love you', m: 'This week is so long, I miss you', b: 'Night, big kiss', nn: 'Sleep well honey', p: 'I promise we go to the sea in June', g: 'I\'m a little jealous, I admit it', s: 'Sorry. I was wrong, and these days without you were endless' },
    nl: { n: ['Hoe was je dag?', 'Goed, ik ben net klaar', 'Pizza vanavond?', 'Haha je bent ook altijd hetzelfde', 'Ben er over tien minuten', 'Heb je de foto gezien?', 'Morgen heb ik een drukke dag', 'Ik haal het brood', 'Welke film kijken we?', 'Bedankt, je hebt me gered', 'Moe maar blij', 'Ik bel je na het eten'], f: ['Goedemorgen zonnetje van me', 'Heb je al gegeten?'], a: 'Oké ik zeg het als eerste: ik hou van je', m: 'Deze week duurt lang, ik mis je', b: 'Slaap lekker, dikke kus', nn: 'Welterusten schatje', p: 'Ik beloof dat we in juni naar zee gaan', g: 'Een beetje jaloers ben ik wel', s: 'Sorry. Ik zat fout en deze dagen zonder jou duurden eindeloos' },
    es: { n: ['¿Qué tal el día?', 'Todo bien, acabo de salir', '¿Pizza esta noche?', 'Jaja no cambias', 'Llego en diez minutos', '¿Has visto la foto que te mandé?', 'Mañana tengo un día lleno', 'Compro yo el pan', '¿Qué película vemos?', 'Gracias, me has salvado', 'Cansada pero feliz', 'Te llamo después de cenar'], f: ['Buenos días rayo de sol', '¿Has comido algo?'], a: 'Vale, lo digo yo primero: te quiero', m: 'Qué semana más larga, te echo de menos', b: 'Buenas noches, un beso enorme', nn: 'Que duermas bien cariño', p: 'Te prometo que en junio vamos al mar', g: 'Un poco celosa sí estoy, lo admito', s: 'Lo siento. Me equivoqué y estos días sin ti han sido eternos' },
    pt: { n: ['Como foi seu dia?', 'Tudo bem, acabei de sair', 'Pizza hoje à noite?', 'Haha você não muda', 'Chego em dez minutos', 'Viu a foto que eu mandei?', 'Amanhã meu dia está cheio', 'Eu compro o pão', 'Que filme vamos ver?', 'Obrigada, você me salvou', 'Cansada mas feliz', 'Te ligo depois do jantar'], f: ['Bom dia raio de sol', 'Já comeu alguma coisa?'], a: 'Tá bom, eu falo primeiro: te amo', m: 'Que semana longa, saudade de você', b: 'Boa noite, um beijo enorme', nn: 'Dorme bem meu amor', p: 'Eu prometo que em junho vamos à praia', g: 'Um pouco de ciúme eu tenho, admito', s: 'Me desculpa. Eu errei e esses dias sem você foram eternos' },
    fr: { n: ['Comment s\'est passée ta journée ?', 'Tout va bien, je viens de sortir', 'Pizza ce soir ?', 'Haha tu ne changes pas', 'J\'arrive dans dix minutes', 'Tu as vu la photo que je t\'ai envoyée ?', 'Demain j\'ai une grosse journée', 'Je prends le pain', 'On regarde quel film ?', 'Merci, tu m\'as sauvée', 'Fatiguée mais heureuse', 'Je t\'appelle après le dîner'], f: ['Bonjour rayon de soleil', 'Tu as mangé quelque chose ?'], a: 'Bon, je le dis en premier : je t\'aime', m: 'Quelle longue semaine, tu me manques', b: 'Bonne nuit, gros bisous', nn: 'Dors bien mon amour', p: 'Je te promets qu\'en juin on va à la mer', g: 'Un peu jalouse, je l\'avoue', s: 'Désolé. J\'ai eu tort et ces jours sans toi ont été interminables' },
    de: { n: ['Wie war dein Tag?', 'Alles gut, ich bin gerade raus', 'Pizza heute Abend?', 'Haha du änderst dich nie', 'Bin in zehn Minuten da', 'Hast du das Foto gesehen?', 'Morgen wird ein voller Tag', 'Ich hole das Brot', 'Welchen Film schauen wir?', 'Danke dir, du hast mich gerettet', 'Müde aber glücklich', 'Ich rufe dich nach dem Essen an'], f: ['Guten Morgen mein Sonnenschein', 'Hast du etwas gegessen?'], a: 'Okay, ich sage es zuerst: ich liebe dich', m: 'Diese Woche ist so lang, ich vermisse dich', b: 'Gute Nacht, dicker Kuss', nn: 'Schlaf gut Schatz', p: 'Ich verspreche dir, im Juni fahren wir ans Meer', g: 'Ein bisschen eifersüchtig bin ich schon', s: 'Entschuldige. Ich lag falsch und diese Tage ohne dich waren endlos' }
  };
  function esempio(l) {
    const E = ESEMPI[l] || ESEMPI.en, A = 'Sofia', B = 'Leo', righe = [];
    let seme = 7; const caso = (n) => { seme = (seme * 1103515245 + 12345) % 2147483648; return Math.floor(seme / 2147483648 * n); };
    const due = (n) => String(n).padStart(2, '0');
    const dico = (d, chi, testo) => righe.push(due(d.getDate()) + '/' + due(d.getMonth() + 1) + '/' + d.getFullYear() + ', ' + due(d.getHours()) + ':' + due(d.getMinutes()) + ' - ' + chi + ': ' + testo);
    const SPECIALI = { 9: [B, E.nn], 16: [A, E.b], 24: [B, E.a], 25: [A, E.a.split(': ').pop()], 41: [A, E.m], 63: [B, E.p], 88: [A, E.g], 121: [B, E.s], 150: [B, E.m], 190: [A, E.a.split(': ').pop()], 210: [B, E.a.split(': ').pop()] };
    for (let g = 0; g < 240; g++) {
      if (g > 111 && g < 121) continue; // nove giorni di silenzio, poi torna Leo
      const quanti = g === 176 ? 94 : g < 60 ? 5 + caso(5) : g < 111 ? 3 + caso(3) : 6 + caso(6);
      const d = new Date(2026, 0, 10 + g, g === 176 ? 21 : 8, 5 + caso(40));
      if (SPECIALI[g] && g === 121) dico(d, B, E.s);
      else if (g !== 176) dico(d, caso(10) < 7 ? A : B, '');
      if (righe[righe.length - 1].endsWith(': ')) { const chiA = righe[righe.length - 1].includes(' - ' + A); righe[righe.length - 1] += chiA ? E.f[0] : E.f[1]; }
      for (let i = 0; i < quanti; i++) {
        d.setMinutes(d.getMinutes() + (g === 176 ? 1 + caso(3) : 9 + caso(120)));
        dico(d, (i + caso(5)) % 5 < 3 ? A : B, E.n[caso(E.n.length)]);
      }
      if (SPECIALI[g] && g !== 121) { d.setMinutes(d.getMinutes() + 7); dico(d, SPECIALI[g][0], SPECIALI[g][1]); }
    }
    return righe.join('\n');
  }

  return { t: t, lingua: (l) => { lingua = DIZ[l] ? l : 'en'; }, calcola: calcola, musica: musica, BATTUTA: BATTUTA, righeConfronto: righeConfronto, scene: scene, disegna: disegna, esempio: esempio, data: data, num: num, FRASI: FRASI, LARGO: W, ALTO: H };
});
