# Projektbeschreibung für eine KI: kiki.bros.bot Würfel Ärger

Du bekommst hier die vollständige Beschreibung eines fertigen Browser-Spiels. Nutze sie, um Fragen dazu zu beantworten oder das Spiel weiterzuentwickeln. Bitte halte dich an Figuren, Ton und Technik wie beschrieben.

## 1. Worum geht es?

Ein Würfel-Laufspiel (Familie der Ludo-/Pachisi-Spiele) für 2 bis 4 Spieler im Stil des **kiki.bros.bot**-Projekts. Statt farbiger Hütchen ziehen die Köpfe der vier Figuren über das Brett. Kinderfreundlich, verspielt, mit Bouzouki-Klängen.

**Die Figuren** (feste Reihenfolge = Spielerplätze):

| Platz | Figur | Farbe | Aussehen |
|---|---|---|---|
| 1 | **Joti** | Rot `#e0413a` | großer Bruder, lockige braune Haare, schwarze Brille |
| 2 | **Mick** | Blau `#2f74d8` | lockige braune Haare, runde goldene Brille, Hörgerät, blauer Pulli |
| 3 | **Kiki** | Grün `#2fa65a` | lange grün-blaue Haare, Sommersprossen, Herz-Ohrring |
| 4 | **Biskoti** | Gelb `#f2bd1d` | kleiner weißer Roboter mit Kopfhörern, goldenem Lorbeerkranz und blauem Umhang |

## 2. Spielregeln

- Jede Figur hat **4 Spielsteine**. Sie starten im eigenen Haus (einer Burg in der Ecke).
- Gewürfelt wird mit einem 3D-Würfel (Klick auf Würfel/Knopf oder Leertaste).
- **Mit einer 6** darf ein Stein aufs Startfeld. Nach einer 6 wird noch einmal gewürfelt.
- Herauskommen ist Pflicht, und das Startfeld muss zuerst geräumt werden.
- Wer mit seinem Stein genau auf dem Feld eines Gegners landet, **wirft ihn raus**. Der Stein muss zurück ins Haus (mit Kampfszene).
- Auf eigene Steine darf man nicht ziehen. Im Zielbereich darf nicht übersprungen werden.
- Wenn kein Stein auf dem Brett ist, gibt es **3 Würfelversuche**.
- Sieger ist, wer zuerst **alle 4 Steine im Ziel** hat. Danach wird um die weiteren Plätze weitergespielt.

## 3. Bedienung und Ablauf

- **Startfenster** („Neues Spiel“) mit dem Bild von Biskoti („Gefalle ich euch?“): Für jede Figur Name eingeben und **Mensch / Computer / aus** wählen (mindestens 2). Option „Computer zieht schnell“. Die Einstellungen werden im Browser gespeichert (`localStorage`, Schlüssel `kbw-setup`).
- **Eigener Name (freiwillig):** neutrales Feld mit Platzhalter „✏️ Joti“ usw.; bleibt es leer, heißt die Figur wie die Figur.
- **Eigenes Bild (freiwillig):** Im Startfenster Knopf „📷 Bild“ neben jeder Figur (online bei der eigenen Figur) – Foto wählen. Es wird im Browser mittig quadratisch auf 160×160 px zugeschnitten (JPEG) und erscheint auf Spielsteinen, Spielerliste und Kampfszene. Gespeichert wird es **nur auf dem eigenen Gerät** (`localStorage`, Schlüssel `kbw-bild-0` bis `kbw-bild-3`), nichts wird hochgeladen. Das rote × stellt die Originalfigur wieder her.
- Ziehbare Steine pulsieren. Beim Darüberfahren zeigt ein gestrichelter Kreis das Zielfeld.
- Rechts: Status, Würfel, Spielerliste mit Köpfen und Fortschritt („Ziel 2/4“), Protokoll, Knöpfe **Neues Spiel · Ton an/aus · Musik an/aus**.
- **Siegerfenster** mit dem Bild „Joti, Kiki und Mick beim Essen“, dem Text „Geschafft – jetzt erst mal was essen! 🍝“ und der Platzierung.

## 3b. Online spielen

- Startfenster hat zwei Reiter: **„📱 An diesem Gerät“** und **„🌐 Online“**.
- **Raum erstellen**: Es entsteht ein 5-stelliger Raumcode (ohne verwechselbare Zeichen wie 0/O, 1/I), der groß angezeigt wird, plus Knopf „📤 Einladung teilen“ (Link `?raum=CODE`). **Beitreten**: Code eintippen.
- **Niemand wird automatisch auf eine Figur gesetzt.** Jede Figur hat einen eigenen Knopf **„Diese Figur nehmen“**. Gestartet werden kann erst, wenn alle eine Figur gewählt haben. Freie Plätze: Computer (abwählbar).
- **Mit Fremden spielen**: Wartebereich; wer am längsten wartet, wird Gastgeber und lädt bis zu 3 andere ein; Start automatisch, freie Plätze übernimmt der Computer. Hier gibt es **keine Namen** (nur Joti/Mick/Kiki/Biskoti), **keinen Chat, keine Fotos**.
- **Technik**: Supabase Realtime (Broadcast + Presence), **keine Datenbanktabellen**. Ein Gerät ist **Gastgeber**: nur er würfelt und steuert die Computer-Figuren und sendet jeden Wurf (mit Spielstand-Schnappschuss) und jeden Zug; die anderen Geräte spielen genau dasselbe nach. Gäste senden nur „würfeln“-/„ziehen“-Wünsche. Passt der Spielstand nicht, übernimmt der Gast den Schnappschuss.
- Verlässt ein Gast das Spiel, übernimmt der Computer seine Figur. Verlässt der Gastgeber, sehen die anderen „Der Gastgeber hat das Spiel verlassen“.
- Eigene Fotos werden **nie** übertragen – jedes Gerät zeigt seine eigenen Bilder.
- Zugang in `online-config.js` (`url` + **öffentlicher** Publishable/anon Key). Der geheime Secret/service_role Key gehört niemals in den Code.
- Testmodus ohne Internet: auf localhost mit `?testonline` spielen mehrere Browser-Tabs über BroadcastChannel miteinander.

## 3c. Kiki-Reaktionen und Lautstärke

- Kiki-Köpfe aus dem Bild „Kiki erklärt Pico die KI“: bei einer **6** zwinkert Kiki (`kiki-zwinkert.png`), Figur **im Ziel** → `kiki-freut-sich.png`, **Sieg** → `kiki-lacht.png`; erscheinen kurz oben rechts am Würfelfeld.
- Zwei Regler: **🔊 Klänge** und **🎵 Musik** (getrennte Lautstärke, auf dem Gerät gespeichert).

## 4. Computer-Gegner

Bewertet jeden möglichen Zug mit Punkten: Rauswerfen (sehr hoch), Herauskommen, ins Ziel ziehen, Weiterkommen. Er meidet Felder, auf denen er selbst rausgeworfen werden könnte, und rettet bedrohte Steine. Dazu kommt ein kleiner Zufallsanteil.

## 5. Gestaltung

- Hintergrund **griechisches Blau** (`#1d4e89` / dunkel `#0b1a33`), helles/dunkles Farbschema
- Spielbrett: **Wiese** mit Feldweg, Bäumen und Felsen; die Häuser sind **Burgen** mit Fähnchen in Figurenfarbe
- Spielsteine: runde Köpfe der Figuren mit farbigem Rand
- Titel mit den vier Köpfen nebeneinander + „kiki.bros.bot Würfel Ärger“
- Schrift: **lokale runde Systemschrift** (Segoe UI Rounded / Arial Rounded), **keine Google Fonts**
- Animationen: hüpfende Steine, rollender 3D-Würfel, Kampfszene beim Rauswurf (die zwei Köpfe mit Schwertern), Wackeln des Bretts; `prefers-reduced-motion` wird beachtet

## 6. Klang: Bouzouki

- Alle Töne werden **im Browser berechnet** (Web Audio API, Karplus-Strong-Saitensynthese), es gibt **keine Audiodateien**.
- Bouzouki-Charakter: heller, metallischer Anschlag, doppelt bespannte Saiten (zwei leicht verstimmte Saiten + Oktavsaite), **Tremolo** (schnelles Zupfen), leichtes Echo.
- Tonleiter: **Hijaz auf D** (D – Es – Fis – G – A – B – C), wie im Rembetiko.
- Effekte: Würfeln, jeder Schritt, Herauskommen, Rauswurf (absteigender Lauf + tiefer Basston), Stein im Ziel, Sieg (kleine Melodie mit Tremolo).
- **Hintergrundmusik** (standardmäßig aus): ein kleiner Tanz im Hasapiko-Stil (4/4, 104 Schläge/Minute), Bass D/A im Wechsel, Melodie wird jedes Mal neu aus der Hijaz-Tonleiter erfunden. Es ist kein bekanntes Lied.

## 7. Technik und Dateien

- `index.html`: das komplette Spiel (HTML, CSS, JavaScript in einer Datei, ohne Frameworks)
- `bilder/joti.png`, `mick.png`, `kiki.png`, `boskoti.png`: runde Köpfe (Biskoti heißt intern `boskoti.png`)
- `bilder/biskoti-gefalle-ich-euch.webp`: Startfenster
- `bilder/familie-essen.webp`: Siegerfenster
- `bilder/kiki-zwinkert.png`, `kiki-freut-sich.png`, `kiki-lacht.png`: Reaktionen
- `online-config.js`: Supabase-Zugang (nur öffentlicher Schlüssel)
- `datenschutz.html`: Datenschutzerklärung mit Platzhaltern
- Läuft im Browser; offline spielbar. Nur der Online-Modus nutzt Supabase. Keine Anmeldung, keine Datenbanktabellen
- Basis war das Spiel „Ärgere dich nicht.html“ der Projektinhaberin, umgebaut auf das kiki.bros.bot-Thema

## 8. Mögliche nächste Schritte

- **Online spielen mit Freunden per Raumcode** (braucht einen Echtzeit-Dienst wie Supabase Realtime; Würfelergebnisse sollten nicht vom Browser eines Spielers kommen). Ohne Chat, ohne Fotos, ohne echte Namen.
- Online mit Fremden nur mit zusätzlichem Schutz (kinderfreundliches Projekt), Datenschutzerklärung nötig.
- Optional ein kinderfreundlicher Computer-Modus wie beim kiki.bros.bot-Tic-Tac-Toe (Kind gewinnt regelmäßig).
- Veröffentlicht: https://theopoula88.github.io/kiki-bros-wuerfel-aerger/ (Code: https://github.com/Theopoula88/kiki-bros-wuerfel-aerger)
- Supabase-Projekt „kiki-bros-wuerfel-aerger“, Region Frankfurt, RLS automatisch an; nur Realtime wird genutzt.
- Noch offen: Impressum und Datenschutz ausfüllen.
