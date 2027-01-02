# Phase Shift

Ein Roguelike mit 60 Wellen, optionalem Endlosmodus, 6 Figuren mit je zwei Passiven zur Wahl, vielen Items und Kombos. Die Windows-Version ist in 3D und mit Godot 4.8 gebaut.

| Ordner oder Datei | Inhalt |
| --- | --- |
| `phase-shift/` | Regeln, Texte, Zahlen und Menüs. Läuft auch allein im Browser |
| `3d/` | die Windows-Version. Sie führt die Dateien aus `phase-shift/` aus und zeichnet alles in 3D |
| `phase-shift/STAND.md` | **hier anfangen:** aktueller Stand, Wünsche, Entscheidungen, offene Punkte |
| `phase-shift/AGENTS.md` | wie alles gebaut ist |
| `AGENTS.md` | Regeln für alle, die mitarbeiten |
| `checks/`, `3d/checks/` | Programme zum Prüfen |

Bauen und testen, dafür reicht Node:

```sh
npm run build
node --test
```

Wie die Windows-Version entsteht, steht am Ende von `phase-shift/AGENTS.md`.
