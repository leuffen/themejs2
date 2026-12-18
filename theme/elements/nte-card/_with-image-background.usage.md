---
description: Bildhintergrund einer Card mit Header, Content und Footer vollständig darüber.
---

# Card mit vollständigem Bildhintergrund

`with-image-background` setzt das vorhandene Bild hinter die gesamte
Card. Header, Kurztext, Content, Buttons und Footer stehen darüber und
bleiben im normalen Textfluss. Lange Inhalte vergrößern die Card auch
auf Mobile; es gibt keine feste Texthöhe und keine zusätzliche Bildzeile.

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

## Darstellung und Optionen

Das Bild füllt die Card mit `object-fit: cover`. Die vorhandene
`--overlay-background`-Property legt einen dunklen Verlauf über die
gesamte Bildfläche, standardmäßig von 72 bis 88 Prozent
`--nt-dark`. Text und Links verwenden `--nt-text-on-dark`.
Ein eigener Verlauf soll auch unter Header und Footer genug Deckung
behalten; bei einem Bildwechsel Lesbarkeit prüfen.

`--inner-padding`, `--gap`, `--border`, `--border-radius` und
`--card-shadow` bleiben wirksam. Die Card-Höhe folgt dem Inhalt und
dem Stretch ihrer Reihe. `--image-aspect-ratio` wird hier nicht verwendet.

Ohne Bild fällt die Card auf ihre normale Darstellung zurück.
`with-image-background` ist alternativ zu `with-image-fullsize`
und `with-image-overlay`. Der bestehende Image-Overlay-Modifier
überlagert nur Bild und Content; die neue Variante umfasst alle
Textregionen. Image-Bleed benötigt keine zusätzliche Einstellung.
