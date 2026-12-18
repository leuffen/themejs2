---
description: Einmaliger, dezenter Bildaufbau im Hero mit Bildübergang.
---

# Bildaufbau

`with-reveal` ergänzt `with-curve`, `with-stripes` oder `with-tiles`
im Default-Hero mit direkter `.hero-box` und Bild im Slot `bg`.
Im vollständigen [Hero-Beispiel](_with-curve.usage.md) die Layout-Zeile ersetzen:

```markdown
{: layout="2;ntl-hero.with-stripes.with-reveal.is-compact" }
```

Das Bild wird am Desktop in 0,9 Sekunden von rechts freigegeben.
Streifen gleiten aus einem kleinen rechten Versatz an ihre Position;
Kachelgruppen erscheinen zeitversetzt. Text und Buttons stehen von Beginn an.
Die Dekoration verändert keine Layoutmaße.

Bei nativen CSS-Timeline-Triggern beginnt der Aufbau beim ersten
Viewport-Eintritt; sonst beim Rendern beziehungsweise Anwenden des Styles.
Die Animation läuft einmal pro Animationsinstanz. Erneutes Rendern,
`display: none` mit anschließendem Show oder Mobile → Desktop können
eine neue Instanz starten; es gibt keine gespeicherte Abspielhistorie.

Mobile/Tablet und `prefers-reduced-motion: reduce` zeigen unmittelbar
den fertigen statischen Zustand. Ein Bildlade- oder Scroll-Controller wird
nicht hinzugefügt. Ohne Motion bleibt der Hero nach dem Aufbau vollständig ruhig.

Optional [`with-motion`](_with-motion.usage.md) für Streifen oder Kacheln
ergänzen. Aufbau und langsame Randbewegung steuern getrennte CSS-Werte.
