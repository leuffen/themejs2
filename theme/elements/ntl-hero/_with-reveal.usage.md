---
description: Baut das Hero-Bild einmalig mit CSS auf.
---

# Einmaliger Bildaufbau

`with-reveal` ergänzt `with-curve`, `with-stripes` oder `with-tiles`
im Default-Hero mit direkter `.hero-box` und `bg`. Das Bild wird auf
Desktop in etwa 0,9 Sekunden von rechts aufgedeckt. Bei Streifen gleiten
zusätzlich die deckenden Bänder in ihre Endposition. Kurve, Kachelraster
und Text bleiben dabei fest.

```markdown
{: layout="2;ntl-hero.with-stripes.with-reveal.is-compact" }
```

Native CSS-Trigger starten die Animation beim ersten Eintritt in den
sichtbaren Bereich, sofern alle benötigten Properties unterstützt werden.
Der Fallback startet beim Rendern. Die Animation läuft einmal je
Animationsinstanz; erneutes Aktivieren des Modifiers oder ein Wechsel
von Mobile zurück zu Desktop kann sie erneut starten. Es gibt keinen
JavaScript-Controller und keinen dauerhaften „bereits gezeigt“-Speicher.

Mobile/Tablet und `prefers-reduced-motion: reduce` zeigen die statische,
vollständig sichtbare Darstellung. Optional lässt sich bei Streifen
`with-motion` für die unabhängige Abstandsmotion ergänzen.
