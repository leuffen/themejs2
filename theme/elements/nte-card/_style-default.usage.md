---
description: Stellt eine eigenständige Karte mit Bild, Header, Content und Footer dar.
---

# Eigenständige Karte

`nte-card` verwendet automatisch `style-default`. Direkte Bilder werden dem
`image`-Slot zugeordnet; explizite Slots sind ebenfalls möglich. Der Style
verwendet einen Wrapper-Abstand und einen unabhängigen Regions-Gap aus den
vorhandenen Nextrap-Tokens. Das Titelbild reicht bis an die Rahmenkanten.

Ein [Marker-Header](_header.usage.md) verwendet denselben Header-Slot für
Icon oder Zahlenbadge, Titel und optionalen Kurztext. Er braucht keine
zusätzliche Style-Klasse und hält das Icon auch mobil links.

Die vorhandenen Nextrap-Modifier `with-image-fullsize`,
`with-image-overlay`, `with-image-bleed`, `with-header-bleed`,
`with-content-bleed` und `with-footer-bleed` bleiben verfügbar.
Bleed beachtet nur die
tatsächlich belegten Slots.

## Markdown mit Content Pane

```markdown
## Einblick
{: layout="nte-card" }

![Einblick in das Projekt](/assets/einblick.jpg)

Ein kurzer Überblick über das Ergebnis.

[Weiterlesen](/einblicke.html)
{: slot="footer" }
```

## Vollständiger Bildhintergrund

[`with-image-background`](_with-image-background.usage.md) legt Header,
Content und Footer über das vorhandene Bild. Der Inhalt bestimmt die
Höhe; Mobile behält diese Komposition. Die Privatleistungen-Demo zeigt
die Variante an der Card „Unsere Diagnostik“.

## Bild-Overlay

```markdown
## Projektgeschichte
{: layout="nte-card.with-image-overlay" }

![Projekt](/assets/projekt.jpg)

Ein kurzer Text auf dem Bild.

[Die Geschichte lesen](/einblicke/projekt.html)
{: slot="footer" }
```

Mit `--image-aspect-ratio`, `--background-color`, `--border`,
`--border-radius` und `--card-shadow` nur die Einzelkarte anpassen.
Für mehrere Karten die [Reihe](../ntl-card-row/_style-default.usage.md)
auswählen. Die automatisch gesetzte Klasse `style-parent` erhalten.
