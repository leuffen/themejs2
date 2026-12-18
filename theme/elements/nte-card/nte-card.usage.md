---
description: Bindet die gemeinsame Baseline für eigenständige Karten ein.
---

# Cards

Der öffentliche Theme-Entry registriert den automatischen Default.
Die Slots und vorhandenen Modifier beschreibt
[`style-default`](_style-default.usage.md).
Eine [Overlay-Card](_with-image-background.usage.md) legt Header, Content
und Footer über eine Farbfläche und ein optionales Bild.

[Card-Modifier](_modifiers.usage.md) stehen direkt an der Card bereit,
unabhängig vom Parent-Style. Dazu gehören `is-highlighted`,
`with-image-background`, die vorhandenen Image-/Bleed-Optionen und
`aside`. [Highlight](_is-highlighted.usage.md) baut die Hervorhebung beim
vollständigen Sichtbarwerden auf; die automatische Klasse `style-parent`
bleibt erhalten.

```markdown
## Einblick
{: layout="nte-card" }

Ein kurzer Überblick.

[Weiterlesen](/einblicke.html)
{: slot="footer" }
```
