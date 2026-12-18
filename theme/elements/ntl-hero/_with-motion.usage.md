---
description: Langsame, optionale Bewegung von Hero-Streifen und Kacheln.
---

# Dezente Randbewegung

`with-motion` ergänzt ausschließlich `with-stripes` oder `with-tiles`
im Default-Hero mit direkter `.hero-box` und Hintergrundbild.
Im vollständigen [Hero-Beispiel](_with-curve.usage.md) die Layout-Zeile ersetzen:

```markdown
{: layout="2;ntl-hero.with-tiles.with-reveal.with-motion.is-compact" }
```

Ein Zyklus dauert 16 Sekunden. Streifen verschieben sich höchstens um
vier CSS-Pixel. Kacheln driften vertikal um wenige Pixel; drei versetzte
Gruppen verändern ihre Deckkraft langsam zwischen 75 und 100 Prozent
ihrer jeweiligen statischen Deckkraft.

Die deckende Textfläche, Überschrift, Buttons und das Bild selbst bleiben
ruhig. Hover und Fokus innerhalb des Hero pausieren die Randbewegung.
Der einmalige [Bildaufbau](_with-reveal.usage.md) ist davon unabhängig.

Mobile/Tablet und `prefers-reduced-motion: reduce` bleiben statisch.
Typisierte interne CSS-Properties ermöglichen kontinuierliche Übergänge;
diese Implementierungswerte sind keine Styler-Regler.
