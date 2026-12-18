---
description: Weiche S-Kontur zwischen Hero-Textfläche und Bild.
---

# Weiche Welle

`is-wave` verbindet zwei Ellipsenhälften mit einem weichen Übergang.
Der Fade betrifft nur die Dekoration; Text und Fokusrahmen bleiben frei.
Nicht mit `is-concave` kombinieren.

Im vollständigen [Kurven-Hero-Beispiel](_with-curve.usage.md) nur die
Layout-Zeile ersetzen; Bild, direkte `.hero-box` und Text bleiben gleich:

```markdown
{: layout="2;ntl-hero.with-curve.is-wave.is-compact" }
```

Der Abschluss gilt für Desktop mit Hintergrundbild. Mobile/Tablet stapeln
Bild und Box ohne seitliche Dekoration; ohne Bild entfällt der Abschluss.
Farben und Abstände folgen denselben Hero-Box-Properties und Profilen.
