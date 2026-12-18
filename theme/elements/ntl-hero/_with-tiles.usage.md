---
description: Hero-Abschluss aus deckenden und sichtbaren, größer werdenden Quadraten.
---

# Schachbrett

`with-tiles` wechselt zwischen vollständig deckender Fläche und
vollständig sichtbarem Bild. Die Zellen sind in jeder Größenstufe
quadratisch. Drei getrennte Spalten verhindern Überlappungen.

```markdown
{: layout="2;ntl-hero.with-tiles.is-compact"
   section-style="--hero-tile-size: 12px;" }
```

Bild und direkte `.hero-box` entsprechen dem
[vollständigen Hero-Beispiel](_with-curve.usage.md).

| Maß | Bei `--hero-tile-size: 12px` |
| --- | --- |
| Kleine Quadrate | 12 × 12 px |
| Mittlere Quadrate | 24 × 24 px |
| Große Quadrate | 48 × 48 px |
| Gesamter Bildrand | 84 px |
| Vertikale Wiederholungsperioden | 24 / 48 / 96 px |

`--hero-tile-size` steht am Hero und ist eine positive CSS-Länge
(mindestens 1 px). Sie bestimmt Breite und Höhe der kleinsten Zelle;
die folgenden Quadrate sind in beiden Achsen 2× und 4× so groß.
Mit `10px` entstehen 10 × 10, 20 × 20 und 40 × 40 px große Zellen.

Jede Spalte wechselt zwischen deckender Fläche und sichtbarem Bild.
Die mittlere Spalte startet mit Bild, die äußeren mit Fläche.
Unterschiedliche Größen besitzen eigene Zeilengrenzen; am unteren
Hero-Rand kann ein Quadrat angeschnitten sein.

Die deckenden Felder übernehmen die vorhandene Hero-Box-Fläche.
Es gibt keine zusätzliche Teildeckkraft, keine Überlagerung und keine
Tile-Motion. `with-reveal` darf das Hintergrundbild aufbauen; das Raster
bleibt dabei unverändert.

Der Abschluss gilt für Desktop mit Bild. Mobile/Tablet verwenden den
normalen gestapelten Aufbau, optional mit `is-image-hidden-mobile`.
`with-tiles` ist alternativ zu `with-curve`, `with-stripes` und
`with-box-overlay`.
