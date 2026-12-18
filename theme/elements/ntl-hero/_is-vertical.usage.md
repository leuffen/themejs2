---
description: Senkrechte Ausrichtung des Hero-Streifenübergangs.
---

# Senkrechte Streifen

`is-vertical` ergänzt ausschließlich `with-stripes`. Bandbreiten und
abnehmende Deckkraft bleiben gleich; der diagonale Versatz entfällt.

Im vollständigen [Kurven-Hero-Beispiel](_with-curve.usage.md) nur die
Layout-Zeile ersetzen; Bild, direkte `.hero-box` und Text bleiben gleich:

```markdown
{: layout="2;ntl-hero.with-stripes.is-vertical.is-compact" }
```

Der Abschluss gilt für Desktop mit Hintergrundbild. Mobile/Tablet stapeln
Bild und Box ohne seitliche Dekoration; ohne Bild entfällt der Abschluss.
Farben und Abstände folgen denselben Hero-Box-Properties und Profilen.
