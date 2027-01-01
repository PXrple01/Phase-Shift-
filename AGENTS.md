# Phase Shift – Regeln für alle, die mitarbeiten

Diese Datei gilt für das ganze Repo, für Claude, Codex und Menschen. Lies danach zuerst `phase-shift/STAND.md` (aktueller Stand, Wünsche, offene Punkte) und dann `phase-shift/AGENTS.md` (wie alles gebaut ist).

## Zusammenarbeit

- Antworte auf Deutsch und in einfachen Worten. Erkläre kurz, was du tust und was es bringt.
- Gebaut wird, was gewünscht wurde. Eigene Ideen erst vorschlagen, dann auf ein Ja warten.
- Keine Funktion entfernen, auch keine Easter Eggs. Was schon gefällt, bleibt.
- Wenn etwas nicht geprüft wurde oder nicht klappt, sag es offen.
- Jede Neuerung kommt im selben Commit als neuer Punkt in `phase-shift/AGENTS.md`. Am Ende jeder Arbeit wird `phase-shift/STAND.md` angepasst und mit hochgeladen, damit alle dasselbe wissen.

## Wie sich das Spiel anfühlen soll

- Ruhig, aufgeräumt, hochwertig. Bewegungen sind langsam und weich. Nichts überlappt, nichts flackert, kein Rauschen, keine Animation direkt beim Laden.
- Wenig Text und wenige Knöpfe. Alles, was man selten braucht, liegt hinter einem Menü.
- Schrift und Hintergrund haben überall mindestens einen Kontrast von 6 zu 1 (`contrast` in `colors.js`).
- Auf den Seiten werden nur `transform` und `opacity` bewegt.
- Alles gibt es auf Deutsch und Englisch: `t('Deutsch','English')`.

## Technik

- Keine fremden Bibliotheken. Stil: keine Semikolons, zwei Leerzeichen, kurze englische Kommentare in einfachen Worten. In Godot-Dateien Tabs.
- Vor jedem Commit laufen lassen:
  - `npm run build` schreibt `phase-shift/files.json`, `3d/rules/all.js` und bei Bedarf die Modelle neu. Diese Dateien gehören mit in den Commit, sonst schlägt ein Test fehl.
  - `node --test`
- Das Repo ist öffentlich. Keine persönlichen Daten, Passwörter oder Zugangsschlüssel in Dateien, Kommentare oder Commit-Texte.
- Zeichnungen und Modelle haben eigene Formen. Keine Logos, Cover, Figuren oder offiziellen Karten nachzeichnen.

## Git

- Der neueste fertige Stand liegt auf `main`. Vor jeder Arbeit `git fetch` und `main` übernehmen.
- Jeder arbeitet auf einem eigenen Zweig und bringt Fertiges mit grünen Tests bald nach `main`. Nie mit `--force`, nie auf dem Zweig eines anderen.
- Ziel ist nur die Windows-Version. Die beiden alten Browser-Seiten im Repo `pxrple01/Watchweb` bleiben, wie sie sind.
