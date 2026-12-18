---
description: Ganzflächiges Card-Overlay mit optionalem Bild und Text vollständig darüber.
---

# Card mit Overlay und optionalem Bild

`with-image-background` legt ein Overlay über die gesamte Card-Fläche.
Ein vorhandenes Bild liegt dahinter; ohne Bild wirkt das Overlay auf den
normalen Card-Hintergrund. Header, Kurztext, Content, Buttons und Footer
stehen darüber und bleiben im normalen Textfluss. Lange Inhalte vergrößern
die Card auch auf Mobile; es entsteht keine zusätzliche Bildzeile.

Der Modifier gilt für eine eigenständige `nte-card.style-default` und
für einzelne Cards in `ntl-card-row.style-default` ohne `is-featured`.
Andere Row-Styles behalten ihren bestehenden Vertrag.

## Eigenständige Card

```markdown
## Persönliche Beratung
{: layout="nte-card.with-image-background" .header }

![](/assets/praxis.webp)
{: slot="image" }

Wir besprechen Ihre Fragen und die nächsten Schritte.

[Termin vereinbaren](/termin.html)
{: slot="footer" }
```

Der Bildpfad und das Linkziel sind Beispiele. Für ein rein dekoratives
Bild einen leeren Alternativtext verwenden.

## Card innerhalb einer Reihe

```markdown
---
{: layout="2;ntl-card-row" section-style="--cols: 6;" }

### Gesundheits-Check-up
{: .header }

Persönliche Vorsorge und Beratung.

### Unsere Diagnostik
{: .header section-class="with-image-background" }

![](/assets/praxis.webp)
{: slot="image" }

#[nte-icon.header.bi.bi-heart-pulse aria-hidden="true"]

Informationen zu Untersuchungen und ihrem Ablauf.
{: .header }

Wir besprechen passende Untersuchungen mit Ihnen.

[Mehr erfahren](/diagnostik.html)
{: .footer }
```

`section-class` gehört auf die erzeugte Card. `.header` am Titel,
Icon und Kurztext nutzt den bestehenden Header-Vertrag. Die automatisch
gesetzte Klasse `style-parent` bleibt erhalten. Der Bildabsatz verwendet
den bestehenden `image`-Slot.

## Overlay ohne Bild

Den Bildabsatz weglassen; derselbe Modifier bleibt aktiv und im Styler
auswählbar. Eine Farbe oder ein Verlauf mit Alpha verdunkelt oder färbt
die vorhandene Card-Fläche:

```markdown
### Informationen im Überblick
{: .header section-class="with-image-background"
   section-style="--overlay-background: rgb(20 45 70 / 85%);" }

Alle Informationen und nächsten Schritte auf einen Blick.
```

Dieser Ausschnitt gehört in die oben gezeigte Card-Row. Ein leerer
Bild-Slot ist nicht nötig.

## Darstellung und Optionen

Ein vorhandenes Bild füllt die Card mit `object-fit: cover`. Das Overlay
liegt auf dem Wrapper und reicht auch ohne Bild über die gesamte Fläche.
Standard ist ein Verlauf mit 72 bis 88 Prozent `--nt-dark`.

| Property an der Card | Wirkung |
| --- | --- |
| `--overlay-background` | Overlay-Farbe oder Verlauf; Alpha im Farbwert steuert die Deckkraft. |
| `--nt-text` | Gemeinsame Farbe für Text, Heading, Icon und Links; Default `var(--nt-text-on-dark)`. |
| `--background-color` | Card-Grundfläche unter dem Overlay und dem optionalen Bild. |

Für eine helle Tönung beispielsweise
`--overlay-background: rgb(210 235 245 / 85%); --nt-text: var(--nt-dark);`
setzen. Beide Werte sind bei aktivem Modifier auch ohne Bild im Styler
verfügbar. Bei Farbe, Deckkraft und Bildwechsel die Lesbarkeit prüfen.

`--inner-padding`, `--gap`, `--border`, `--border-radius` und
`--card-shadow` bleiben wirksam. Die Card-Höhe folgt dem Inhalt und
dem Stretch ihrer Reihe. `--image-aspect-ratio` wird hier nicht verwendet.

Ohne Bild bleibt die Bildregion ausgeblendet; Overlay, Rundung und
Padding bleiben erhalten. `with-image-background` ist alternativ zu
`with-image-fullsize` und `with-image-overlay`. Der bestehende Image-Overlay-Modifier
überlagert nur Bild und Content; die neue Variante umfasst alle
Textregionen. Image-Bleed benötigt keine zusätzliche Einstellung.
