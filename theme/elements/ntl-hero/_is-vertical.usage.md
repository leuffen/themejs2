---
description: Senkrechte Variante der deckenden Hero-Streifen.
---

# Senkrechte Streifen

`with-stripes is-vertical` verwendet dieselben Breiten und Abstände wie
[with-stripes](_with-stripes.usage.md), setzt den seitlichen Versatz aber
auf null. Standard sind 3, 6 und 12 px breite Bänder mit 10 px Abstand.

```markdown
{: layout="2;ntl-hero.with-stripes.is-vertical.is-compact" }
```

Die Option gilt auf Desktop mit direkter `.hero-box` und `bg`.
`--hero-stripe-width` und `--hero-stripe-gap` bleiben wirksam.
Der Styler blendet `--hero-stripe-slant` bei dieser Variante aus.
Optional lassen sich `with-reveal`, `with-motion` und
`is-image-hidden-mobile` kombinieren.
