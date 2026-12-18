---
description: Sass-Entry für native Aufzählungen und funktionale Listen-Styles.
---

Die gemeinsame Theme-Basis lädt [style-default](_style-default.usage.md)
und [style-specialties](_style-specialties.usage.md).

## Beispiel

Die gemeinsame Theme-Basis muss geladen sein. Der vorhandene
Markdown-Renderer erzeugt im Content eine native `ul`-Liste;
eine zusätzliche Web Component oder Style-Klasse ist nicht erforderlich.

```markdown
- Erstgespräch
- Untersuchung
- Beratung
```

## Status- und Häkchenlisten

Die vorhandene Nextrap-Klassen-API ergänzt einfache Marker ohne neue
Listenkomponente. `list-status-plain` zeigt das Symbol frei stehend;
`list-status-circle` stellt es in einer gefüllten Kreisfläche dar.

```markdown
- Individuelle Untersuchung und Beratung
- Labor-Check mit ausgewählten Werten
- Besprechung der Ergebnisse
{: .list .list-status-plain .list-item-tick }
```

`list-item-tick` und `list-item-cross` wählen Häkchen beziehungsweise Kreuz.
Im Styler die `.list` auswählen: Markerform, Symbol,
`--list-status-indicator-color` und `--list-status-indicator-size` sind
einstellbar. Die jeweils alternative Form oder das alternative Symbol
wird beim Wechsel entfernt. Die Farbe muss ausreichenden Kontrast zur
Listenfläche behalten.
