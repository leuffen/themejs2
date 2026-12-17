---
description: Footer-Darstellung über eine Klasse am Footer auswählen.
---

# Footer wechseln

| Klasse an `#footer` | Darstellung |
|---|---|
| `style-default` | Folgt dem Seitenprofil |
| [`style-medic`](./_style-medic.usage.md) | Kompakt mit horizontaler Navigation |
| [`style-osman`](./_style-osman.usage.md) | Helle oder dunkle neutrale Fläche mit zwei Linkzeilen |
| [`style-raven`](./_style-raven.usage.md) | Spalten mit hervorgehobener erster Gruppe bei drei Gruppen |
| [`style-leuffen`](./_style-leuffen.usage.md) | Gleich breite Spalten mit mehr Abstand |

Im Styler am Footer genau einen Style wählen. Nur die Klasse wechselt.
Die Inhalte in `.footer-groups`, optionale Aktionen und der Abspann bleiben
erhalten. `style-default` nutzt Osman unter Osman, Raven unter Raven und Dommer, Leuffen unter
Leuffen und sonst die kompakte Darstellung. Für eine feste kompakte Ansicht
ersetzt `style-medic` die bisherige Kombination `style-default default-compact`.

`--footer-background`, `--footer-text-color`, `--footer-border` und
`--footer-gap` überschreiben Fläche, Text, obere Linie und Gruppenabstand.
