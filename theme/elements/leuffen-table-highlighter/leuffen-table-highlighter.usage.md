---
description: Zeigt nur den heutigen Tag oder hebt ihn in der Öffnungszeiten-Tabelle hervor.
---

# Öffnungszeiten nach Wochentag

Umschließe die Tabelle mit `leuffen-table-highlighter`. Das vorhandene
Öffnungszeiten-Include kann unverändert bleiben.

```html
<leuffen-table-highlighter class="is-today-only">
  {% include components/site/opening-hours.html class="style-open-hours" %}
</leuffen-table-highlighter>
```

- Ohne Klasse bleibt die ganze Woche sichtbar; die heutige Zeile wird
  hervorgehoben.
- `is-today-only` zeigt zunächst nur die heutigen Zeiten. Mit „Ganze Woche
  anzeigen“ und „Nur heute anzeigen“ wechselst du die Ansicht. Die heutige
  Zeile bleibt auch in der aufgeklappten Woche hervorgehoben.

Die Komponente prüft die erste Zelle (`th` oder `td`) jeder Zeile im
`tbody` der ersten Tabelle. Sie erkennt `Mo` bis `So`, auch mit Punkt,
und ausgeschriebene deutsche Wochentage. Die lokale Browserzeit bestimmt
den Tag. Uhrzeiten werden nicht ausgewertet.

Passende Zeilen erhalten `is-today`. Ohne Treffer bleibt die Tabelle
vollständig sichtbar, ohne Markierung und Schalter.
