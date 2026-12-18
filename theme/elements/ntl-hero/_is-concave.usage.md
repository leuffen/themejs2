---
description: Nach innen gebogener Abschluss des Kurven-Hero.
---

# Innenbogen

`is-concave` ergänzt `with-curve` um eine konkave Kante. Die Aussparung
bleibt außerhalb der Textbox. Nicht mit `is-wave` kombinieren.

Im vollständigen [Kurven-Hero-Beispiel](_with-curve.usage.md) nur die
Layout-Zeile ersetzen; Bild, direkte `.hero-box` und Text bleiben gleich:

```markdown
{: layout="2;ntl-hero.with-curve.is-concave.is-compact" }
```

Der Abschluss gilt für Desktop mit Hintergrundbild. Mobile/Tablet stapeln
Bild und Box ohne seitliche Dekoration; ohne Bild entfällt der Abschluss.
Farben und Abstände folgen denselben Hero-Box-Properties und Profilen.
