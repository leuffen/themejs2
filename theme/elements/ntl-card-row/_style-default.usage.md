---
description: Ordnet gleichwertige Bild- und Textkarten im responsiven Zwölfspaltenraster an.
---

# Kartenreihe

`ntl-card-row` verwendet automatisch `style-default`. Die Breite kommt aus
`--cols` im Bereich 1 bis 12; direkte Unterabschnitte werden zu `nte-card`.
Bilder belegen `image`, Kartenüberschriften `header` und Aktionen `footer`.
Der Style streckt die Karten und ihre optionalen Footer auf eine gemeinsame Höhe.
Zusätzlich richtet die gemeinsame Nextrap-Koordination belegte Card-Header
je sichtbarer Reihe an deren natürlicher Maximalhöhe aus. Einzelne Cards
pro Reihe behalten ihre natürliche Höhe. Text-, Größen- und Fontänderungen
werden neu berücksichtigt; versteckte, entfernte oder verschachtelte Cards
gehören nicht zur äußeren Gruppe. Autoren setzen keine feste Headerhöhe.

Für [Icon-/Badge-Header](../nte-card/_header.usage.md) Titel, Marker und
Kurztext durchgehend mit `.header` zuordnen. Weitere Inhalte bleiben unter
dem Header. Die Bild-Overlay-Komposition `is-featured` behält ihre eigene
Regionen-Geometrie und nimmt nicht an der Headerkoordination teil.

Modifier am Layout: `is-content-only` blendet ausschließlich den Header
und Footer der Reihe aus und entfernt Card-Rahmen; `with-item-separators` ergänzt
responsive Trenner. `is-featured` zeigt am Desktop alle Cards nach der
ersten als Bild-Overlay; ohne Bild greift der normale Card-Stack.
`with-horizontal-flow` aktiviert den vorhandenen mobilen Nextrap-Scroller.
`aside` am Card-Kind wählt eine sekundäre Fläche, ohne eine neue Komposition.

## Markdown mit Content Pane

```markdown
## Unsere Leistungen
{: layout="ntl-card-row.with-item-separators" section-style="--cols: 6;" }

### Beratung

![Beratung](/assets/beratung.jpg)

Wir klären gemeinsam die nächsten Schritte.

[Termin vereinbaren](/kontakt.html)
{: slot="footer" }

### Begleitung

Wir begleiten die Umsetzung.

[Mehr erfahren](/leistungen.html)
{: slot="footer" }
```

### Inhalt ohne Row-Titel

```markdown
## Beratungsangebote
{: layout="ntl-card-row.is-content-only" section-style="--cols: 6;" }

### Persönlich
Ein Gespräch vor Ort.

### Digital
Eine Beratung per Video.
```

### Leitkarte mit ergänzenden Bildern

```markdown
## Aus dem Magazin
{: layout="ntl-card-row.is-featured" section-style="--cols: 6;" }

### Schwerpunkt
![Schwerpunkt](/assets/schwerpunkt.jpg)
Eine ausführliche Einführung.

### Einblick
![Einblick](/assets/einblick.jpg)
Eine ergänzende Perspektive.
```

## Bildformat und Fläche der direkten Karten

```markdown
## Unsere Leistungen
{: layout="ntl-card-row" section-style="--card-image-aspect-ratio: 4 / 3;" }

### Beratung
![Beratung](/assets/beratung.jpg)

### Behandlung
{: section-style="--image-aspect-ratio: 1 / 1;" }
![Behandlung](/assets/behandlung.jpg)
```

Im Styler die Reihe auswählen und `--card-image-aspect-ratio` setzen.
Der Wert gilt auch mobil. Eine Karte kann mit `--image-aspect-ratio`
abweichen. Das leere Feld übernimmt wieder die Reihe. Ohne Vorgabe gilt
standardmäßig 16:9, mobil 1:1. Verschachtelte Reihen beginnen neu.

`--card-background`, `--card-border`, `--card-radius` und `--card-shadow`
gestalten die Karten. Die Reihe selbst verwendet `--container-background`,
`--container-border` und `--container-border-radius`.
