---
description: Gemeinsame Registrierung expliziter Card-Modifier unabhängig vom Parent.
---

# Card-Modifier

Interner Mixin-Entry für `theme/index.scss`. Er wird einmal im Layer
`themes.modifiers` nach Element-, Layout- und Profilregeln geladen.
Der spätere `website`-Layer und Inline-Overrides behalten Vorrang.
Autoren importieren weiterhin nur den öffentlichen Theme-Entry.

Folgende Modifier stehen direkt an jeder `nte-card` zur Verfügung:

| Modifier | Wirkung |
| --- | --- |
| `is-highlighted` | Card mit Schatten hervorheben; [Viewport-Aufbau](_is-highlighted.usage.md). |
| `with-image-background` | [Ganzflächiges Overlay](_with-image-background.usage.md), mit oder ohne Bild. |
| `with-image-fullsize` | Vorhandenes Nextrap-Bildformat ohne feste Aspect-Ratio. |
| `with-image-overlay` | Vorhandenes Nextrap-Overlay für Bild und Content. |
| `with-image-bleed` | Bild bis an die äußeren Card-Kanten führen. |
| `with-header-bleed`, `with-content-bleed`, `with-footer-bleed` | Gewählte Textregion bis an die äußeren Card-Kanten führen. |
| `aside` | Sekundäre Card-Fläche aus `--card-background` beziehungsweise `--nt-surface-muted`. |

Bild- und Bleed-Helper verwenden die öffentlichen Nextrap-Mixins.
`with-image-background` ist alternativ zu `with-image-fullsize`,
`with-image-overlay` und `with-image-bleed`. Explizite Text-Bleeds bleiben
mit dem vollständigen Overlay kombinierbar; die Blockkanten folgen den
tatsächlich belegten Textregionen.

Die Modifier gelten für eigenständige Cards sowie Cards in Rows und Grids.
Eine automatisch gesetzte `style-parent`-Klasse bleibt erhalten.
`--cols` und die besonderen `is-featured`-Kompositionen von Pricing und
Stories gehören weiterhin zum jeweiligen Layoutvertrag.
