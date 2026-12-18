---
description: Drei auslaufende Streifen zwischen Hero-Textfläche und Bild.
---

# Streifen

`with-stripes` zeigt zwei schmale Bänder und einen breiteren Fade.
Deckkraft und Belegungsdichte nehmen zum Bild hin ab. Standard ist eine
Schräge; [`is-vertical`](_is-vertical.usage.md) richtet die Bänder senkrecht aus.

Im vollständigen [Kurven-Hero-Beispiel](_with-curve.usage.md) nur die
Layout-Zeile ersetzen; Bild, direkte `.hero-box` und Text bleiben gleich:

```markdown
{: layout="2;ntl-hero.with-stripes.is-compact" }
```

Der Abschluss gilt für Desktop mit Hintergrundbild. Mobile/Tablet stapeln
Bild und Box ohne seitliche Dekoration; ohne Bild entfällt der Abschluss.
Farben und Abstände folgen denselben Hero-Box-Properties und Profilen.

`with-stripes` ist alternativ zu `with-curve`, `with-tiles` und
`with-box-overlay`. Optional kombinierbar mit
[`with-reveal`](_with-reveal.usage.md), [`with-motion`](_with-motion.usage.md)
und [`is-image-hidden-mobile`](_is-image-hidden-mobile.usage.md).
