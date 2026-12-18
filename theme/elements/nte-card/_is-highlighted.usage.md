---
description: Baut die Card-Hervorhebung mit Schatten erst bei vollständiger Sichtbarkeit auf.
---

# Hervorgehobene Card

`is-highlighted` wirkt direkt an jeder `nte-card`, unabhängig vom Parent
oder dessen Style. Die gesamte Card einschließlich eines vorhandenen
Links wird auf 105 Prozent skaliert und erhält einen dezenten Schatten.

```markdown
## Persönliche Beratung
{: layout="nte-card.is-highlighted" .header }

Alle Fragen und nächsten Schritte im Überblick.
```

Innerhalb einer Card-Row bleibt der vorhandene Autorenvertrag:

```markdown
### Persönliche Beratung
{: .header section-class="is-highlighted" }

Alle Fragen und nächsten Schritte im Überblick.
```

Der Aufbau beginnt erst, wenn die gesamte Card sichtbar ist, und dauert etwa
0,45 Sekunden:
normale Größe ohne zusätzlichen Schatten → hervorgehobene Card mit Schatten.
Text und Bild bleiben dabei sichtbar. `with-image-background` ist kombinierbar.

## Browser- und Bewegungsverhalten

| Zustand | Verhalten |
| --- | --- |
| Native `timeline-trigger` mit Crossing-Range, `animation-trigger` und `trigger-scope` unterstützt | Aufbau erst bei vollständig sichtbarer Card; `play-once` erhält danach den Endzustand. |
| Card erst teilweise sichtbar | Normale Größe ohne zusätzlichen Highlight-Schatten; der Aufbau wartet. |
| Card höher als der sichtbare Bereich | Kein Aufbau, solange vollständige Sichtbarkeit unmöglich ist. |
| Verlassen und erneuter Eintritt | Kein erneuter Aufbau derselben Animationsinstanz. |
| Reduced Motion oder fehlende Trigger-Unterstützung | Statische Hervorhebung ohne vorzeitig gestartete Ersatzanimation. |
| Mobile Card-Row mit `with-horizontal-flow` | Statische Hervorhebung; deren eigene Scrollfläche belegt keine Sichtbarkeit im Dokument-Viewport. |
| Klasse entfernen und erneut setzen | Eine neue Animationsinstanz kann erneut aufbauen. |

Die Aktivierungsgrenzen `entry-crossing 100% exit-crossing 0%` verlangen,
dass die Unterkante bereits innerhalb liegt und die Oberkante noch nicht
herausgerollt ist. Bei übergroßen Cards überlappen diese Grenzen nicht.

Der native `view()`-Trigger bezieht sich auf den nächsten Scrollcontainer.
Bei normalen Cards ist das der Dokument-Viewport. Mobile horizontal
scrollende Card-Rows werden vom animierten Aufbau ausgenommen: Ihre
lokale Scrollfläche würde sonst bereits außerhalb des Viewports auslösen.
Es wird kein zusätzlicher Sichtbarkeitscontroller und keine neue
Abhängigkeit geladen.

Die Umsetzung verwendet das vorhandene öffentliche
`@nextrap/ntl-card-row`-Mixin `is-highlighted()` direkt am Card-Host.
Der spätere Modifier-Layer erhält den Vorrang gegenüber Row- und Profilregeln.
