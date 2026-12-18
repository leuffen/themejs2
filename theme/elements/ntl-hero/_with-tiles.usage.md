---
description: Unterschiedlich große Kacheln als auslaufender Hero-Bildrand.
---

# Kacheln

`with-tiles` zeigt drei unterschiedlich breite Randspalten mit verschieden
hohen Rechtecken. Die Blöcke werden zum Bild hin lichter und transparenter.
Die Textfläche bleibt durchgehend vorhanden.

Im vollständigen [Kurven-Hero-Beispiel](_with-curve.usage.md) nur die
Layout-Zeile ersetzen; Bild, direkte `.hero-box` und Text bleiben gleich:

```markdown
{: layout="2;ntl-hero.with-tiles.is-compact" }
```

Der Abschluss gilt für Desktop mit Hintergrundbild. Mobile/Tablet stapeln
Bild und Box ohne seitliche Dekoration; ohne Bild entfällt der Abschluss.
Farben und Abstände folgen denselben Hero-Box-Properties und Profilen.

`with-tiles` ist alternativ zu `with-curve`, `with-stripes` und
`with-box-overlay`. Optional kombinierbar mit
[`with-reveal`](_with-reveal.usage.md), [`with-motion`](_with-motion.usage.md)
und [`is-image-hidden-mobile`](_is-image-hidden-mobile.usage.md).

Mit Motion reagieren drei versetzte Kachelgruppen. Wiederkehrende Kacheln
derselben Gruppe teilen ihre Phase; es gibt keine Zufallsanimation.
