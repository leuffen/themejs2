---
description: Hero-Abschluss als deckendes Schachbrett mit zunehmenden Feldbreiten.
---

# Schachbrett

`with-tiles` wechselt zwischen vollständig deckender Fläche und
vollständig sichtbarem Bild. Drei getrennte Spalten teilen dieselben
Zeilengrenzen; kein Feld überlappt ein anderes.

```markdown
{: layout="2;ntl-hero.with-tiles.is-compact"
   section-style="--hero-tile-size: 12px;" }
```

Bild und direkte `.hero-box` entsprechen dem
[vollständigen Hero-Beispiel](_with-curve.usage.md).

| Maß | Bei `--hero-tile-size: 12px` |
| --- | --- |
| Gemeinsame Zeilenhöhe | 12 px |
| Spaltenbreiten | 12 / 24 / 48 px |
| Gesamter Bildrand | 84 px |
| Erste Zeile | Fläche / Bild / Fläche |
| Zweite Zeile | Bild / Fläche / Bild |

`--hero-tile-size` steht am Hero und ist eine positive CSS-Länge
(mindestens 1 px). Sie bestimmt Zeilenhöhe und Grundbreite; die weiteren
Spalten sind 2× und 4× so breit. Mit `10px` entsteht ein 70 px breiter Rand.

Die deckenden Felder übernehmen die vorhandene Hero-Box-Fläche.
Es gibt keine zusätzliche Teildeckkraft, keine Überlagerung und keine
Tile-Motion. `with-reveal` darf das Hintergrundbild aufbauen; das Raster
bleibt dabei unverändert.

Der Abschluss gilt für Desktop mit Bild. Mobile/Tablet verwenden den
normalen gestapelten Aufbau, optional mit `is-image-hidden-mobile`.
`with-tiles` ist alternativ zu `with-curve`, `with-stripes` und
`with-box-overlay`.
