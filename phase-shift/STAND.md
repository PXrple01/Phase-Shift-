# Phase Shift – Stand und ganzes Wissen

Stand: 2. Januar 2027. Hier steht, was man sonst nur aus den Gesprächen mit der Person weiß, der das Spiel gehört. Wer neu dazukommt (Codex, Claude oder ein Mensch), liest in dieser Reihenfolge:

1. `AGENTS.md` im Hauptordner: die Regeln für alles.
2. Diese Datei: wo wir stehen, was gewünscht ist, was schon schiefging.
3. `phase-shift/AGENTS.md`: wie alles gebaut ist, Punkt 1 bis 30, mit Zahlen und Stellen im Code.
4. `3d/checks/`: die Prüfungen. Was sie tun, steht oben in jeder Datei.

## Wo wir stehen

- **Der neueste Stand liegt auf `main` im Repo `PXrple01/Phase-Shift-`.** Seit dem 1.1.2027 wird nur noch hier gearbeitet. Im Repo `pxrple01/Watchweb` liegen ältere Fassungen und die ältere Geschichte der Commits.
- Ziel ist nur noch die **Windows-Version** (`3d/`, Godot 4.8). Die beiden Browser-Seiten in Watchweb bleiben, wie sie sind, dorthin wird vom Spiel nichts mehr geladen. Die Person bekommt das Spiel als Zip.
- Der Code in `phase-shift/` wird trotzdem weiter geändert: Die Windows-Version führt ihn aus.
- Fertig sind 60 Wellen mit optionalem Endlosmodus, 6 Figuren mit je 2 wählbaren Passiven und je 2 Ults, die Items und Kombos, Karte, Shop, Spind, Akte, Übungsplatz und 3 Schwierigkeiten. Es ist gerade keine Aufgabe halb fertig.
- Zuletzt gebaut wurden fünf eigene Kulissen (21), Begrüßungen im Spind (22) und kurze Hinweise im Itembild einschließlich des eigenen Tons für das Riesenherz (23).
- Hinweise möglichst im vorhandenen Itembild zeigen. Punkt 24 ergänzt drei Stapelhinweise und verlegt zwei Ringe ins Itembild.
- Neu sind die drei schwebenden Spitzenwerte und die Rekordtabelle (25), der Schmelzofen bis +6 und das Aufdecken seltener Items (26) sowie Crit-Reaktionen, der letzte Bosstreffer, die Siegesgesten, die fünf Weltreaktionen und die Blende zur Karte (27).
- Das Rundenende zeigt jetzt die violett-goldene Heldenkarte (28). Große Figur und Items links, Welle, Punkte und drei animierte Auszeichnungen rechts. Die weiteren Zahlen stehen hinter „Details“.
- Für das Startmenü wurde Entwurf 2 gewählt und eingebaut (29). Der goldene Mondbogen verbindet Start und Rundenende. Die Figur steht in der Mitte. Titel und Rang bleiben seitlich, Mondwahl und Spielstart unten.
- Neu ist der Sieg bei Welle 60 (30). Wer danach weiterspielt, behält den Sieg, alle Items und seine Passive. Mit jedem Boss gibt es einen Stern für die Sternenschmiede. Die erste Wahl der Passiven kommt beim Start einer neuen Runde vor dem Geschenk.
- Die Runden sollten kürzer werden und beim Bollwerk fehlte die Gefahr. Q stapelt den eigenen Schild nicht mehr. Neumond und späte Bosse machen mehr Schaden. In vier simulierten Neumond-Runden mit Bollwerk lag der niedrigste Lebensstand bei 60 bis 80 %. Ob sich das schon gefährlich genug anfühlt, ist noch offen.
- 152 Tests bestanden, im großen Godot-Test 1.685 Fälle ohne Fehler. Der Ablauftest bis Welle 125 überspringt Kämpfe und prüft unter anderem die Wertung und das Laden. Die neue Auswahl, der Übergang nach dem Sieg und die Sternenschmiede wurden mit separaten Testspielständen in Godot 4.8 unter Linux geprüft.
- Die Windows-ZIP mit Endlosmodus enthält `Phase Shift.exe` und `phase_rules.windows.x86_64.dll` im selben Ordner. Beide Dateien waren nach dem Entpacken bytegleich mit dem Export. Die EXE lud unter Wine die Hauptszene und beendete sich nach 90 Frames ohne Godot-Fehler. Dieser Test lief ohne Bild und Ton. Start, Lautstärke und Bildrate bei 165 Hz auf einem Windows-PC sind noch offen.

## Mit wem man arbeitet

- Die Person fängt gerade mit Programmieren an. Antworten auf Deutsch, kurz, ohne Fachwörter. Erst sagen, was sich im Spiel geändert hat.
- Codex übernimmt das kreative Design samt Umsetzung im Code. Claude betreut die Spielfunktionen. Bei Überschneidungen setzt Codex die zum Design gehörenden Änderungen direkt um.
- Sie schickt oft Bildschirmfotos und schreibt mehrere Wünsche in eine Nachricht. Alles in einen Plan aufnehmen und Schritt für Schritt abarbeiten, auch wenn mittendrin etwas Neues kommt.
- Wünsche werden gebaut, eigene Ideen nur vorgeschlagen. Geht es ums Aussehen großer Teile, will sie vorher Bilder zur Auswahl sehen und erst dann ein „Los“ geben.
- Claude soll allein arbeiten, ohne viele Helfer gleichzeitig, weil das zu viel vom Nutzungslimit kostet.
- Bilder mit fal.ai und andere Dienste, die Geld kosten, nur nach ausdrücklichem Auftrag.
- Sie spielt auf einem Windows-PC im Vollbild, etwa 1783 × 868 Punkte, mit **165 Hz**. Ein Bild darf also höchstens 6 Millisekunden dauern.

## Was ihr gefällt und was nicht

**Aussehen**

- Knete: rund, leicht unperfekt, nie eckig, dazu der saubere Spielzeug-Look von Echoes of Wisdom. Dicke schwarze Linien, aber nur außen herum, nie im Körper.
- Jede Figur hat einen Schatten am Boden. Nichts schwebt, nichts steckt im Boden, nichts ragt durch etwas anderes.
- Das Feld ist sehr ruhig und schlicht. Gegner sind einfach, aber nicht kindlich.
- Der Boden ist Stein mit echten Rillen. Aufgemalte Rillen haben nicht gereicht.
- Dunkle Grundlage mit Lila in den Menüs. Fleckiges Lila im Hintergrund mag sie nicht. In den Welten dürfen die Farben bunt sein.
- Items sehen aus wie in League of Legends, die Ults haben eigene Icons.
- Hinweise nur bei schwer erkennbaren Auslösungen. Keine zusätzlichen Meldungen über dem Feld und keine Hinweise für feste Werte wie mehr kritischen Schaden. Das Riesenherz soll erst beim Treffer hörbar sein.
- Qualität vor Menge: lieber 6 gute Figuren als viele.

**Menüs**

- Filmszene: Bild in der Mitte, schwarze Balken, Knöpfe im unteren Balken. Der Shop mit Podesten und Lichtkegel gefällt ihr besonders.
- Das Hauptmenü zeigt nur die gewählte Figur und fast keinen Text. Lange Texte stehen nur im Spind.
- In Menüs ist nie die Anzeige aus dem Kampf zu sehen.
- Scalings stehen nur in der Pause. Tränke haben im Shop höchstens zwei Wörter.
- Die Karte wird schräg von oben gezeigt, steiler als früher, aber immer mit Neigung. Die Symbole liegen auf den Münzen.
- Im Spind dreht sich der Ring langsam.
- Töne beim Auswählen sind sehr leise.

**Spiel**

- Die Figur greift nie von selbst an. Die Reichweite sieht man nur bei X.
- Steuerung wie League: Rechtsklick läuft und greift an, X ist Attack Move, dann Q, W, E, D (Flash), R (Ult ab Level 6, stärker mit 11 und 16) und 1, 2, 3.
- Stat-Namen auf Englisch wie in League, veränderte Werte grün.
- Alles wird mit der Zeit stärker. Es gibt keine sinnlosen Tode durch einen einzigen Treffer.
- Die Tempo-Leiste verzeiht viel. Im Kampf fallen fast keine Items.
- Jeder Gegner hat mindestens zwei eigene Laufbewegungen und ist am Anfang 5 % langsamer als die Figur.

**Schon abgelehnt, nicht wieder bauen**

- Aufträge (Quests), Farben als Belohnung für Ränge, eine Lichtlinie um Kombo-Items (dafür gibt es Blitze), eine ständig sichtbare Reichweite, Bewegungsunschärfe über das ganze Bild, und für das Hauptmenü die drei Vorschläge, aus denen nichts wurde.

## Ideen ohne Ja

Erst fragen, dann bauen:

- Ein Boss zerbricht am Ende in Knetstücke
- Fußspuren auf dem Boden
- Risse im Boss in der zweiten Phase
- Ein Ring beim Level-Up
- Ein Schild zerspringt sichtbar
- Eine Leiste, die zeigt, wann ein Boss taumelt
- Ein Schalter für die Grafikqualität, falls 165 Bilder pro Sekunde nicht reichen

## Was noch niemand geprüft hat

- Claude hat weder Windows noch eine Grafikkarte. Geprüft wird unter Linux mit langsamem Zeichnen ohne Grafikkarte. Wie viele FPS der echte PC schafft, kann nur die Person sagen. Die Frage danach ist offen.
- Das exklusive Vollbild (Punkt 19) ist deshalb nur gebaut, nicht ausprobiert. Macht es Ärger, in `project.godot` `window/size/mode.windows` von 4 auf 3 und in `main.gd` bei `"full"` auf `MODE_FULLSCREEN` zurückstellen.
- Mehr als die Hälfte der Dreiecke kommt aus der Landschaft um das Feld. Muss das Zeichnen schneller werden, lohnt es sich dort zuerst.
- Am Ende einer Welle kostet das Speichern einmal etwa 6 Millisekunden. Das fällt in den Übergang.

## Gemessen

| Was | Wert |
| --- | --- |
| Regeln und Seiten pro Bild im Kampf | meist 3 bis 4 ms, mit allem, was Godot im Hintergrund macht |
| Langsamstes Bild im Kampf | früher 20 bis 33 ms, jetzt 9 bis 15 ms |
| Großer Test mit echtem Bild | 1685 Fälle, 0 Fehler |
| Boden | etwa 85.000 Dreiecke je Ort, ohne eigenen Schatten in der Schattenkarte |
| Ganzes Bild im Kampf | etwa 1,1 Millionen Dreiecke mit Schatten, 120 bis 200 Zeichenaufrufe |

Die Zeiten sind auf einem schwankenden Testrechner gemessen. Vergleichen darf man nur Läufe, die direkt nacheinander auf demselben Rechner liefen, und dann den besten von mehreren.

## Was schiefging und was daraus wurde

- **Seiten wurden in jedem Bild neu berechnet.** `world.looked` zählte zu oft hoch. Jede Änderung an einem Attribut betraf die ganze Seite. Lösung: `differ` und `matters` in `3d/rules/page.js`.
- **Zähler als exportierte `let`** kommen in `all.js` nur einmal als Kopie an. Solche Werte gehören in `world`.
- **Linien zwischen gleichen Dingen fehlen**, wenn sie dieselbe `stamp`-Nummer haben.
- **Weiße Punkte an steilen Kanten:** Mit Kantenglättung rechnet die Grafikkarte Werte über den Rand eines Dreiecks hinaus. Solche Werte im Shader immer begrenzen (`clamp`), siehe `floor.gdshader`.
- **Nadeldünne Dreiecke** entstehen, wenn man sehr knapp neben einer Ecke schneidet, und danach lässt sich nichts mehr vereinfachen. `slabs.mjs` schiebt solche Ecken auf die Kante.
- **Ein eigens getrimmter Bau der Rechenbibliothek** (PGO) brachte nur 5 bis 8 %. Nicht weiterverfolgt.
- **Wine** startet das Spiel hier nicht. Der Windows-Bau lässt sich unter Linux also herstellen, aber nicht starten.
- **Prüfen ohne Grafikkarte** ist langsam. `tools/shot.gd` zeichnet deshalb nur die letzten Bilder vor einem Foto.

## So wird gearbeitet

Immer im Hauptordner, mit Node und für 3D mit Godot 4.8 samt Export-Vorlagen:

```sh
git switch main
git pull
npm run build
node --test
```

Prüfen, in `3d/` (`GODOT` ist der Pfad zu Godot):

| Befehl | Wofür |
| --- | --- |
| `node make/check.mjs` | jedes Item, jede Kombo, jeder Gegner und jeder Raum in den Regeln, ohne Bild |
| `GODOT=… checks/all.sh ordner 4 sink=1` | dasselbe mit echtem Bild, dazu: steckt etwas im Boden? |
| `node checks/same.mjs alt.js rules/all.js` | Ist nach einer Beschleunigung wirklich alles gleich? |
| `node --jitless checks/slow.mjs rules/all.js` | Welche Bilder im Kampf sind langsam? |
| `node checks/save.mjs datei.json weaver 24` | ein Spielstand, mit dem man an jeder Stelle einsteigt |
| `GODOT=… checks/godot.sh 1783x868 --fixed-fps 60 res://tools/shot.tscn -- out=/ordner place=frost at=7 fight=1` | ein Foto aus dem Kampf |

Die alte Fassung für `same.mjs` holt `git show HEAD:3d/rules/all.js > alt.js`.

Vor jedem Abgeben:

1. `npm run build` und `node --test`, alles grün
2. Bei Änderungen in 3D der große Test und Fotos bei 1783 × 868 von jeder Seite, die betroffen ist, selbst ansehen
3. Die Neuerung in `phase-shift/AGENTS.md` als neuen Punkt eintragen und diese Datei anpassen
4. Alles nach `main`, dann Windows bauen (Befehle am Ende von `phase-shift/AGENTS.md`) und `Phase Shift.exe` zusammen mit der `.dll` als Zip übergeben

## Was nicht im Repo steht

- Der wörtliche Chat fehlt mit Absicht: Das Repo ist öffentlich, und darin stehen private Dinge.
- Auch Godot, die Export-Vorlagen und das fertige Spiel fehlen, sie sind zu groß.
- In der Akte steckt ein Rätsel. Die Lösung steht nur im Code. Erzähl der Person nichts davon, auch nicht in Berichten, Bildern oder Commit-Texten.
