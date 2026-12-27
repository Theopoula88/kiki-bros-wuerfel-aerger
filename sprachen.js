// Würfel Ärger auf Deutsch, Englisch und Griechisch.
// Neue Texte: deutscher Text links, dann [Englisch, Griechisch].
(function () {
  'use strict';
  var FACH = document.currentScript.getAttribute('data-fach') || 'kikiSprache';
  var SPRACHEN = [['de', 'DE', 'Deutsch'], ['en', 'EN', 'English'], ['el', 'ΕΛ', 'Ελληνικά']];
  var TITEL = { de: 'Sprache', en: 'Language', el: 'Γλώσσα' };
  var ATTRIBUTE = ['aria-label', 'title', 'placeholder', 'alt'];
  var sprache = null;
  try { sprache = new URLSearchParams(location.search).get('sprache') || localStorage.getItem(FACH); } catch (e) {}
  if (!TITEL[sprache]) { sprache = (navigator.language || 'de').slice(0, 2); if (!TITEL[sprache]) sprache = 'de'; }

  // Einen deutschen Text übersetzen: erst ganze Sätze, dann Sätze mit Namen und Zahlen
  function text(roh) {
    if (sprache === 'de' || !roh) return roh;
    var k = roh.trim(), n = sprache === 'en' ? 0 : 1; if (!k) return roh;
    var neu = null;
    if (Object.prototype.hasOwnProperty.call(WOERTER, k)) neu = WOERTER[k][n];
    else for (var i = 0; i < SAETZE.length; i++) { var m = SAETZE[i][0].exec(k); if (m) { neu = SAETZE[i][1 + n].replace(/\$(\d)/g, function (_, z) { return m[z] || ''; }); break; } }
    return neu === null ? roh : roh.replace(k, function () { return neu; });
  }
  window.sprachText = text;

  // Das Spiel schreibt weiter Deutsch. Jeder neue Text wird gleich übersetzt, der deutsche bleibt gemerkt.
  var original = new WeakMap(), gesetzt = new WeakMap();
  function knoten(t) {
    var p = t.parentNode; if (!p || /^(SCRIPT|STYLE)$/.test(p.nodeName) || (p.closest && p.closest('[data-sprachwahl],#kiki-rechtliches'))) return;
    if (gesetzt.get(t) !== t.data) original.set(t, t.data);
    var neu = text(original.get(t)); gesetzt.set(t, neu); if (t.data !== neu) t.data = neu;
  }
  function attribute(e) {
    if (e.closest('[data-sprachwahl],#kiki-rechtliches')) return;
    var o = original.get(e) || {}, g = gesetzt.get(e) || {};
    ATTRIBUTE.forEach(function (a) {
      if (!e.hasAttribute(a)) return; var w = e.getAttribute(a);
      if (g[a] !== w) o[a] = w; g[a] = text(o[a]); if (w !== g[a]) e.setAttribute(a, g[a]);
    });
    original.set(e, o); gesetzt.set(e, g);
  }
  function alles(w) {
    if (w.nodeType === 3) return knoten(w); if (w.nodeType !== 1) return;
    attribute(w); w.querySelectorAll('*').forEach(attribute);
    var g = document.createTreeWalker(w, 4), t; while ((t = g.nextNode())) knoten(t);
  }
  var auge = new MutationObserver(function (l) {
    l.forEach(function (m) { if (m.type === 'childList') m.addedNodes.forEach(alles); else if (m.type === 'characterData') knoten(m.target); else attribute(m.target); });
  });
  function anwenden() {
    document.documentElement.lang = sprache;
    alles(document.documentElement);
    document.querySelectorAll('[data-sprachwahl]').forEach(function (w) {
      w.setAttribute('aria-label', TITEL[sprache]);
      w.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.s === sprache)); });
    });
  }
  function waehlen(s) {
    sprache = s; try { localStorage.setItem(FACH, s); } catch (e) {}
    anwenden();
    var z = document.getElementById('kiki-rechtliches'), q = document.querySelector('script[src*="rechtliches.js"]');   // die Zeile unten in der neuen Sprache holen
    if (z && q) { z.remove(); window.kikiRechtliches = false; var n = document.createElement('script'); n.src = q.src; document.head.appendChild(n); }
  }
  function knoepfe() {
    var w = document.createElement('div'); w.setAttribute('data-sprachwahl', ''); w.setAttribute('role', 'group');
    SPRACHEN.forEach(function (s) {
      var b = document.createElement('button'); b.type = 'button'; b.dataset.s = s[0]; b.lang = s[0]; b.textContent = s[1]; b.title = s[2]; b.setAttribute('aria-label', s[2]);
      b.addEventListener('click', function () { waehlen(s[0]); }); w.appendChild(b);
    });
    return w;
  }
  function start() {
    var stil = document.createElement('style');
    stil.textContent = '[data-sprachwahl]{display:flex;gap:6px;margin:0 0 10px}'
      + '[data-sprachwahl] button{min-width:44px;min-height:44px;padding:0 10px;border-radius:999px;border:2px solid #6a3fd8;background:#fff;color:#4a2aa8;font:700 15px/1 system-ui,sans-serif;cursor:pointer}'
      + '[data-sprachwahl] button[aria-pressed=true]{background:#6a3fd8;color:#fff}[data-sprachwahl] button:focus-visible{outline:3px solid #ffd84d;outline-offset:2px}' + STIL;
    document.head.appendChild(stil);
    PLAETZE.forEach(function (p) { var e = document.querySelector(p); if (e) e.insertBefore(knoepfe(), e.firstChild); });
    anwenden();
    auge.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRIBUTE });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  var PLAETZE = ['.wrap > div', '#setupOv .dlg'];
  var STIL = '.sub{margin-bottom:16px}.fremde{font-size:13.5px;line-height:1.45;margin:10px 0 0;padding:9px 12px;border-radius:12px;background:#fff0c2;color:#2b1d12;border-left:5px solid #f2bd1d}';
  var WOERTER = {
    'kiki.bros.bot Würfel Ärger': ['kiki.bros.bot Dice Trouble', 'kiki.bros.bot Μπελάς με τα ζάρια'], 'Würfel Ärger': ['Dice Trouble', 'Μπελάς με τα ζάρια'],
    'Würfeln, ziehen, rauswerfen – wer bringt zuerst alle vier ins Ziel?': ['Roll, move, knock out – who gets all four home first?', 'Ρίξε, προχώρα, διώξε – ποιος θα φτάσει πρώτος και με τα τέσσερα πιόνια;'],
    'Neues Spiel einrichten': ['Set up a new game', 'Ετοίμασε νέο παιχνίδι'], 'Würfeln (Leertaste)': ['Roll (space bar)', 'Ρίξε το ζάρι (πλήκτρο διαστήματος)'], 'Würfeln': ['Roll', 'Ρίξε το ζάρι'],
    'Leertaste = würfeln · Figur anklicken zum Ziehen': ['Space bar = roll · Click a piece to move it', 'Πλήκτρο διαστήματος = ζάρι · Πάτα ένα πιόνι για να το κουνήσεις'],
    'Neues Spiel': ['New game', 'Νέο παιχνίδι'], 'Ton: an': ['Sound: on', 'Ήχος: ναι'], 'Ton: aus': ['Sound: off', 'Ήχος: όχι'], 'Musik: an': ['Music: on', 'Μουσική: ναι'], 'Musik: aus': ['Music: off', 'Μουσική: όχι'],
    '🔊 Klänge': ['🔊 Sounds', '🔊 Ήχοι'], '🎵 Musik': ['🎵 Music', '🎵 Μουσική'], 'Impressum': ['Legal notice', 'Στοιχεία ταυτότητας'], 'Datenschutz': ['Privacy policy', 'Προστασία δεδομένων'],
    'Biskoti fragt: Gefalle ich euch?': ['Biskoti asks: Do you like me?', 'Ο Biskoti ρωτάει: Σας αρέσω;'],
    'Wer spielt mit? Wähle für jede Figur Mensch, Computer oder aus (mind. 2 Spieler). Freiwillig: Ins Feld kannst du einen eigenen Namen schreiben, mit „📷 Bild“ ein eigenes Foto hochladen.':
      ['Who is playing? Choose human, computer or off for each character (at least 2 players). If you like, type your own name in the box or add your own photo with “📷 Photo”.', 'Ποιος παίζει; Διάλεξε για κάθε φιγούρα άνθρωπο, υπολογιστή ή τίποτα (τουλάχιστον 2 παίκτες). Αν θέλεις, γράψε το δικό σου όνομα ή βάλε δική σου φωτογραφία με το «📷 Εικόνα».'],
    '📱 An diesem Gerät': ['📱 On this device', '📱 Σε αυτή τη συσκευή'], '🌐 Online': ['🌐 Online', '🌐 Online'],
    '🌍 Gut zu wissen:': ['🌍 Good to know:', '🌍 Καλό να ξέρεις:'],
    'Bei „Online“ kann man auch mit fremden Personen spielen. Kinder bitte nur mit Erlaubnis der Eltern.': ['With “Online” you can also play with people you don’t know. Children, please ask your parents first.', 'Στο «Online» μπορείς να παίξεις και με άγνωστα άτομα. Τα παιδιά μόνο με την άδεια των γονιών.'],
    'Computer zieht schnell': ['Computer moves fast', 'Ο υπολογιστής παίζει γρήγορα'], 'Los geht\'s!': ['Let’s go!', 'Πάμε!'],
    'Dein Vorname (sehen nur Familie & Freunde)': ['Your first name (only family & friends see it)', 'Το μικρό σου όνομα (το βλέπουν μόνο οικογένεια και φίλοι)'],
    '🏠 Raum erstellen': ['🏠 Create a room', '🏠 Φτιάξε δωμάτιο'], 'Raumcode': ['Room code', 'Κωδικός δωματίου'], '🔑 Beitreten': ['🔑 Join', '🔑 Μπες'], '🌍 Mit Fremden spielen': ['🌍 Play with strangers', '🌍 Παίξε με αγνώστους'],
    '🛡️ Mit Fremden: kein Chat, keine Namen, keine Fotos – alle spielen als Joti, Mick, Kiki und Biskoti. Eigene Fotos bleiben immer nur auf deinem Gerät.':
      ['🛡️ With strangers: no chat, no names, no photos – everyone plays as Joti, Mick, Kiki and Biskoti. Your own photos always stay on your device.', '🛡️ Με αγνώστους: χωρίς συνομιλία, χωρίς ονόματα, χωρίς φωτογραφίες – όλοι παίζουν ως Joti, Mick, Kiki και Biskoti. Οι φωτογραφίες σου μένουν πάντα μόνο στη συσκευή σου.'],
    '📤 Einladung teilen': ['📤 Share invitation', '📤 Στείλε πρόσκληση'], 'Freie Plätze spielt der Computer': ['The computer plays the free places', 'Τις ελεύθερες θέσεις τις παίζει ο υπολογιστής'], 'Raum verlassen': ['Leave room', 'Βγες από το δωμάτιο'],
    'Suche Mitspieler …': ['Looking for players …', 'Ψάχνω παίκτες …'], 'Sobald jemand da ist, geht es automatisch los. Freie Plätze übernimmt der Computer.': ['The game starts by itself as soon as someone joins. The computer takes the free places.', 'Μόλις έρθει κάποιος, το παιχνίδι ξεκινά μόνο του. Τις ελεύθερες θέσεις τις παίρνει ο υπολογιστής.'],
    'Abbrechen': ['Cancel', 'Ακύρωση'], 'Online werden nur die Spielzüge über den Dienst Supabase übertragen.': ['Online, the moves are sent through the Supabase service.', 'Online στέλνονται οι κινήσεις μέσω της υπηρεσίας Supabase.'],
    'Joti, Kiki und Mick beim Essen': ['Joti, Kiki and Mick eating', 'Ο Joti, η Kiki και ο Mick τρώνε'], 'Spiel vorbei': ['Game over', 'Τέλος παιχνιδιού'], 'Spiel vorbei!': ['Game over!', 'Τέλος παιχνιδιού!'],
    'Geschafft – jetzt erst mal was essen! 🍝': ['Done – now let’s eat something! 🍝', 'Τέλος – ώρα για φαγητό! 🍝'], 'Nochmal spielen': ['Play again', 'Παίξε ξανά'],
    'Mensch': ['Human', 'Άνθρωπος'], 'Computer': ['Computer', 'Υπολογιστής'], '– aus –': ['– off –', '– όχι –'], '📷 Bild': ['📷 Photo', '📷 Εικόνα'],
    'Eigenes Bild wählen': ['Choose your own picture', 'Διάλεξε δική σου εικόνα'], 'Eigenes Bild entfernen': ['Remove your picture', 'Βγάλε την εικόνα σου'],
    'Kiki zwinkert': ['Kiki winks', 'Η Kiki κλείνει το μάτι'], 'Kiki freut sich': ['Kiki is happy', 'Η Kiki χαίρεται'], 'Kiki lacht': ['Kiki laughs', 'Η Kiki γελάει'],
    'Dieses Bild konnte nicht geladen werden. Bitte ein JPG- oder PNG-Foto wählen.': ['This picture could not be loaded. Please choose a JPG or PNG photo.', 'Η εικόνα δεν φορτώθηκε. Διάλεξε φωτογραφία JPG ή PNG.'],
    'Mindestens zwei Farben müssen mitspielen.': ['At least two colours must play.', 'Πρέπει να παίζουν τουλάχιστον δύο χρώματα.'],
    'Online-Spiel – viel Glück!': ['Online game – good luck!', 'Παιχνίδι online – καλή τύχη!'], 'Neues Spiel – viel Glück!': ['New game – good luck!', 'Νέο παιχνίδι – καλή τύχη!'],
    'Online ist noch nicht eingerichtet: Der Supabase-Zugang fehlt in online-config.js.': ['Online play is not set up yet.', 'Το παιχνίδι online δεν είναι έτοιμο ακόμα.'],
    'Keine Internetverbindung?': ['No internet connection?', 'Δεν υπάρχει σύνδεση στο διαδίκτυο;'], 'Die Verbindung hat nicht geklappt. Bitte nochmal versuchen.': ['The connection did not work. Please try again.', 'Η σύνδεση δεν πέτυχε. Δοκίμασε ξανά.'],
    'Mitspieler gefunden – gleich geht es los …': ['Players found – starting soon …', 'Βρέθηκαν παίκτες – ξεκινάμε σε λίγο …'], 'Verbinde mit dem Raum …': ['Connecting to the room …', 'Σύνδεση με το δωμάτιο …'],
    'Wähle deine Figur: Tippe bei einer freien Figur auf „Diese Figur nehmen“.': ['Choose your character: tap “Take this one” next to a free character.', 'Διάλεξε φιγούρα: πάτα «Θέλω αυτή» δίπλα σε μια ελεύθερη φιγούρα.'],
    'Schick den Code an deine Mitspieler. Sie tippen ihn unter „Beitreten“ ein.': ['Send the code to the other players. They type it in under “Join”.', 'Στείλε τον κωδικό στους άλλους παίκτες. Τον γράφουν στο «Μπες».'],
    'Du bist dabei! Der Gastgeber startet das Spiel.': ['You’re in! The host starts the game.', 'Είσαι μέσα! Το παιχνίδι το ξεκινά ο οικοδεσπότης.'],
    'Das bist du': ['That’s you', 'Αυτό είσαι εσύ'], 'noch frei': ['still free', 'ελεύθερη'], 'Diese Figur nehmen': ['Take this one', 'Θέλω αυτή'], 'Gast': ['Guest', 'Επισκέπτης'],
    'Erst müssen alle eine Figur wählen.': ['Everyone has to choose a character first.', 'Πρώτα πρέπει όλοι να διαλέξουν φιγούρα.'],
    'Es müssen mindestens zwei mitspielen – warte auf Mitspieler oder lass den Computer mitspielen.': ['At least two must play – wait for others or let the computer join in.', 'Πρέπει να παίζουν τουλάχιστον δύο – περίμενε παίκτες ή άσε τον υπολογιστή να παίξει.'],
    'Der Raumcode hat 5 Zeichen.': ['The room code has 5 characters.', 'Ο κωδικός δωματίου έχει 5 χαρακτήρες.'], 'Diesen Raum gibt es nicht (mehr). Ist der Code richtig?': ['This room does not exist (any more). Is the code right?', 'Αυτό το δωμάτιο δεν υπάρχει (πια). Είναι σωστός ο κωδικός;'],
    'Dieser Raum ist schon voll oder das Spiel läuft bereits.': ['This room is full or the game has already started.', 'Το δωμάτιο είναι γεμάτο ή το παιχνίδι έχει ήδη αρχίσει.'], 'Der Gastgeber hat das Spiel verlassen.': ['The host has left the game.', 'Ο οικοδεσπότης έφυγε από το παιχνίδι.'],
    'Suche Mitspieler … gerade ist noch niemand da.': ['Looking for players … nobody is here yet.', 'Ψάχνω παίκτες … δεν είναι ακόμα κανείς εδώ.'],
    'Du bist gerade online. Erst „Raum verlassen“ bzw. „Abbrechen“.': ['You are online right now. Please “Leave room” or “Cancel” first.', 'Είσαι online τώρα. Πάτα πρώτα «Βγες από το δωμάτιο» ή «Ακύρωση».'],
    'Einladung kopiert – jetzt z. B. in WhatsApp einfügen.': ['Invitation copied – now paste it into WhatsApp, for example.', 'Η πρόσκληση αντιγράφηκε – επικόλλησέ την π.χ. στο WhatsApp.'],
  };
  var SAETZE = [
    [/^(.+) ist dran – würfeln!$/, '$1’s turn – roll!', 'Σειρά: $1 – ρίξε το ζάρι!'], [/^(.+) ist dran – würfeln! \(3 Versuche\)$/, '$1’s turn – roll! (3 tries)', 'Σειρά: $1 – ρίξε το ζάρι! (3 προσπάθειες)'],
    [/^(.+) ist dran – würfelt gleich …$/, '$1’s turn – about to roll …', 'Σειρά: $1 – ρίχνει σε λίγο …'], [/^(.+) ist dran – würfelt gleich … \(3 Versuche\)$/, '$1’s turn – about to roll … (3 tries)', 'Σειρά: $1 – ρίχνει σε λίγο … (3 προσπάθειες)'],
    [/^(.+) ist dran – denkt nach …$/, '$1’s turn – thinking …', 'Σειρά: $1 – σκέφτεται …'], [/^(.+) ist dran – denkt nach … \(3 Versuche\)$/, '$1’s turn – thinking … (3 tries)', 'Σειρά: $1 – σκέφτεται … (3 προσπάθειες)'],
    [/^(.+) würfelt (\d) – nochmal!$/, '$1 rolls $2 – again!', '$1: ζαριά $2 – ξανά!'], [/^(.+) würfelt (\d) – noch 1 Versuch$/, '$1 rolls $2 – 1 try left', '$1: ζαριά $2 – μένει 1 προσπάθεια'], [/^(.+) würfelt (\d) – noch (\d) Versuche$/, '$1 rolls $2 – $3 tries left', '$1: ζαριά $2 – μένουν $3 προσπάθειες'],
    [/^(.+) würfelt (\d) – kein Zug möglich$/, '$1 rolls $2 – no move possible', '$1: ζαριά $2 – δεν γίνεται κίνηση'], [/^(.+) würfelt (\d) – wähle eine Figur$/, '$1 rolls $2 – choose a piece', '$1: ζαριά $2 – διάλεξε πιόνι'], [/^(.+) würfelt (\d)$/, '$1 rolls $2', '$1: ζαριά $2'],
    [/^(.+): (\d), kein Zug$/, '$1: $2, no move', '$1: $2, καμία κίνηση'],
    [/^⚔️ (.+) wirft (.+) raus! Ab nach Hause!$/, '⚔️ $1 knocks out $2! Off home!', '⚔️ $1 εναντίον $2: πίσω στο σπίτι!'], [/^(.+) wirft (.+) raus!$/, '$1 knocks out $2!', '$1 διώχνει: $2!'],
    [/^Rausschmiss! (.+) gegen (.+)$/, 'Knockout! $1 against $2', 'Έξω! $1 εναντίον $2'], [/^(.+) muss zurück ins Haus\.$/, '$1 has to go back home.', '$1: πίσω στο σπίτι.'], [/^(.+) kommt raus$/, '$1 comes out', '$1: βγαίνει ένα πιόνι'],
    [/^(.+) ist mit einer Figur im Ziel$/, '$1 has a piece home', '$1: ένα πιόνι έφτασε'], [/^🏆 (.+) ist fertig – Platz (\d)$/, '🏆 $1 has finished – place $2', '🏆 $1: τέλος – θέση $2'], [/^(.+) hat eine 6 – nochmal würfeln!$/, '$1 has a 6 – roll again!', '$1: έφερε 6 – ρίξε ξανά!'],
    [/^(.+) gewinnt!$/, '$1 wins!', 'Νίκη: $1!'], [/^Platz (\d)$/, 'Place $1', 'Θέση $1'], [/^Ziel (\d)\/4$/, 'Home $1/4', 'Τέρμα $1/4'], [/^(.+) \(du\)$/, '$1 (you)', '$1 (εσύ)'],
    [/^(.+) ist weg – der Computer übernimmt\.$/, '$1 has left – the computer takes over.', '$1: έφυγε – συνεχίζει ο υπολογιστής.'],
    [/^gespielt von (.+)$/, 'played by $1', 'παίζει: $1'], [/^Noch ohne Figur: (.+)$/, 'Still without a character: $1', 'Χωρίς φιγούρα ακόμα: $1'], [/^(\d+) Mitspieler gefunden – gleich geht's los …$/, 'Players found: $1 – starting soon …', 'Παίκτες: $1 – ξεκινάμε σε λίγο …'],
    [/^Eigenes Bild für (.+) wählen$/, 'Choose your own picture for $1', 'Διάλεξε εικόνα για: $1'], [/^Eigenes Bild für (.+) entfernen$/, 'Remove your picture for $1', 'Βγάλε την εικόνα: $1'], [/^Eigenes Bild für (.+) hochladen$/, 'Add your own picture for $1', 'Βάλε εικόνα για: $1'],
    [/^Eigener Name für (.+) \(freiwillig\)$/, 'Your own name for $1 (optional)', 'Δικό σου όνομα για: $1 (προαιρετικό)'], [/^Typ (.+)$/, 'Player type for $1', 'Τύπος παίκτη: $1'],
    [/^Raumcode: (.+)$/, 'Room code: $1', 'Κωδικός δωματίου: $1'], [/^Spiel mit mir „kiki\.bros\.bot Würfel Ärger“! Raumcode: (.+)$/, 'Play “kiki.bros.bot Dice Trouble” with me! Room code: $1', 'Παίξε μαζί μου «kiki.bros.bot Μπελάς με τα ζάρια»! Κωδικός δωματίου: $1'],
  ];
})();
