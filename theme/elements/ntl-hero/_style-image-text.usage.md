---
description: Bild-Hero mit eigenem Textpanel
---

# Bild-Hero mit eigenem Textpanel

`style-image-text` stellt das Bild im Slot `bg` und den Text in `.box` dar.
Mobil steht das Panel nach dem Bild. `with-glass` verwendet eine
Glasfläche; `is-overlapping` überlappt die Bildkante auch mobil.
`is-compact` verkürzt das überlappende Panel für Unterseitentitel.
Farben und Schriftfamilien kommen aus der seitenweiten Variant.

```markdown
---
{: layout="1;ntl-hero.style-image-text.is-overlapping" }

![Helle Praxisräume](/assets/header-bg.svg)
{: slot="bg" }

## Für Ihre Gesundheit
{: layout=".box" }

Wir nehmen uns Zeit für Ihr Anliegen.

[Kontakt](/kontakt.html){: .btn .btn-primary }
```
