---
description: Vergleicht Angebote und Laborpakete mit gemeinsamem Header, Preis, Leistungslisten und optionaler Empfehlung.
---

# Preisvergleich

`style-pricing` verwendet dieselben Card-Flächen, Abstände und Marker-Header
wie die Default-Reihe. `--cols: 4` zeigt drei, `--cols: 6` zwei Karten in
der breiten Ansicht. Mobil stapeln sich die Karten. Leistungslisten bleiben
auch in schmalen Drittel-Cards einspaltig. Die gemeinsame Nextrap-Koordination
richtet die belegten Header je sichtbarer Reihe aus. Einzelne Cards pro
Reihe erhalten keine reservierte Höhe; geänderte Inhalte werden erneut
vermessen. Es gibt keinen Autorenwert für eine feste Headerhöhe.

Der Preis steht als H4 direkt innerhalb der Card; `layout="!;"` erhält die
Überschrift ohne zusätzlichen Abschnitt. Titel, optionales Icon und
Kurztext gehören mit `.header` in den gemeinsamen Header. Eine Tönung
hebt diesen Bereich ab; sein Innenradius folgt Card-Radius und Einrückung.

Die bestehende Child-Klasse `is-featured` hebt ein empfohlenes Angebot
hervor. `pricing-label` bleibt sichtbarer Markdown-Inhalt und steht im
Textfluss, damit lange Labels keine Titel verdecken. Ein Element mit
`is-unavailable` innerhalb eines Listeneintrags kennzeichnet eine nicht
enthaltene Leistung. Explizite `.list`-Klassen verwenden ihre eigenen
Marker; einfache Paketlisten übernehmen den vorhandenen Häkchenstil.

## Markdown mit Content Pane

```markdown
## Unsere Angebote
{: layout="ntl-card-row.style-pricing" section-style="--cols: 6;" }

### Basis
{: .header }

#[nte-icon.header.bi.bi-box aria-hidden="true"]

Für den Einstieg.
{: .header }

#### 49 € / Monat
{: layout="!;" }

- Persönliche Beratung
- Monatlicher Bericht

[Anfragen](/kontakt.html){: .btn .btn-primary }
{: .footer }

### Begleitung
{: .header section-class="is-featured" }

#[nte-icon.header.bi.bi-people aria-hidden="true"]

Für die regelmäßige Zusammenarbeit.
{: .header }

Empfohlen
{: .pricing-label }

#### 89 € / Monat
{: layout="!;" }

- Persönliche Beratung
- Wöchentlicher Bericht

[Anfragen](/kontakt.html){: .btn .btn-primary }
{: .footer }
```

Die Linkziele gehören zur jeweiligen Website. Ein Row-Footer kann
allgemeine Preis- oder Steuerhinweise aufnehmen. Für einen Hinweis mit
eigener Aktion eignet sich eine nachfolgende
[Flowline](../ntl-2col/_style-flowline.usage.md).

## Optionen

`--card-background`, `--card-border`, `--card-radius` und `--card-shadow`
wirken auf alle direkten Cards und sind im Styler der Row verfügbar.
Die Card selbst verwendet `--background-color`, `--border`,
`--border-radius`, `--inner-padding` und `--gap`.
Eine lokale `--card-shadow`-Vorgabe gilt auch für `is-featured`;
`none` entfernt dessen Schatten.

Die [Marker-Komposition](../nte-card/_header.usage.md) unterstützt Icons
und echte Text-Badges. Preis, Leistungslisten und Footer bleiben Content
und werden nicht in den Header verschoben.
