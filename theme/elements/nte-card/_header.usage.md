---
description: Ordnet Icon oder Zahlenbadge links neben Titel und Kurztext im vorhandenen Card-Header an.
---

# Card-Header mit Marker

Die gemeinsame Card-Baseline erkennt ein direktes `nte-icon` oder
`.badge` im vorhandenen Header-Slot. Titel, Marker und optionaler Kurztext
werden durchgehend mit `.header` zugeordnet. Ein weiterer Slot, eine neue
Card-Komponente oder eine zusätzliche Style-Klasse ist nicht nötig.

```markdown
### Gesundheits-Check-up
{: .header }

#[nte-icon.header.bi.bi-clipboard2-check aria-hidden="true"]

Persönliche Vorsorge und Beratung.
{: .header }

- Untersuchung und Beratung
- Besprechung der Ergebnisse
{: .list .list-status-plain .list-item-tick }
```

Der Ausschnitt steht in einer vorhandenen `ntl-card-row`. Alternativ kann
das Heading selbst mit `layout="nte-card"` eine eigenständige Card öffnen.
Explizites `slot="header"` nicht mit dieser automatischen Zuordnung mischen:
Ein expliziter Header einer noch nicht umgewandelten Child-Section kann
sonst in den Header der Row verschoben werden.

## Zahlen statt Icon

Das Icon durch einen Absatz mit echtem Text ersetzen:

```markdown
1
{: .badge .rounded-circle .header aria-hidden="true" }
```

`aria-hidden="true"` nur für dekorative oder im Titel wiederholte Marker
verwenden. Eigenständige Information wie eine Altersangabe bleibt für
assistive Technik sichtbar.

## Verhalten

Ein Header enthält einen Titel, höchstens einen Marker und optional einen
Kurztext-Absatz. Weitere Absätze gehören in den Content. Der Badge-Absatz
zählt nicht als Kurztext. Ohne Kurztext entstehen weder eine zusätzliche
Textzeile noch deren Gap.

Das Icon bleibt auch mobil links und quadratisch. Seine Größe folgt den
vorhandenen Spacing-Tokens; `--nte-icon-size` am Icon erlaubt eine lokale
Abweichung und ist im Styler auswählbar. Lange Titel dürfen umbrechen;
gezielte `&shy;`-Trennstellen verbessern die Lesbarkeit.

Die Komposition gilt für eigenständige Default-Cards sowie die gemeinsame
Card-Baseline in Layouts. Die [Kartenreihe](../ntl-card-row/_style-default.usage.md)
und [Pricing](../ntl-card-row/_style-pricing.usage.md) verwenden dieselbe
CSS-Komposition. Jeder Header wächst mit seinem eigenen Inhalt; die Höhen
werden nicht zwischen benachbarten Cards synchronisiert.
