---
description: Responsive Bildgalerie für direkte Bilder und Markdown-Bildabsätze.
---

# Image Gallery

Der Theme-Entry registriert das Element und bindet alle Nextrap-Gallery-Mixins ein.
Keine zusätzliche Dependency, kein eigenes CSS im Website-Projekt.

```markdown
## Impressionen
{: layout="ntl-image-gallery.with-lightbox.with-zoom" }

![Wartezimmer](./wartezimmer.jpg){: .landscape}

![Empfang](./empfang.jpg){: style="--aspect-ratio: 4/3"}
```

Direkte Bilder, einzelne oder gemeinsame Markdown-Bildabsätze. Unter MD
standardmäßig eine Spalte. Eine Style-Klasse, mehrere Modifier möglich.
Bildklassen: `.landscape`, `.portrait`, `.square`, `.original`.
Variablen: `--aspect-ratio`, `--breakpoint`, `--gap`, `--min-image-width`,
`--row-height` (Justified).

- [style-default](_style-default.usage.md) — Automatisches Raster
- [style-masonry](_style-masonry.usage.md) — Masonry-Galerie
- [style-bento](_style-bento.usage.md) — Bento-Galerie
- [style-justified](_style-justified.usage.md) — Justified Gallery
- [with-zoom](_with-zoom.usage.md) — Hover-Zoom
- [with-motion](_with-motion.usage.md) — Hover-Bewegung
- [with-grayscale](_with-grayscale.usage.md) — Grayscale
- [with-lightbox](_with-lightbox.usage.md) — Lightbox
