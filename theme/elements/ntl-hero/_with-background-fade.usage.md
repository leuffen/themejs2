---
description: Verlängert Hero-Bild und Kontur mit gemeinsamem Auslauf hinter folgende Inhalte.
---

# Hintergrund unter folgenden Cards ausblenden

`with-background-fade` verlängert auf Desktop das vorhandene Hero-Bild
und seine Kontur nach unten. Beide laufen gemeinsam zur Seitenfläche aus;
die folgenden Cards liegen darüber. Die konkave Kurve setzt sich ohne
Bruch fort, Streifen behalten ihre geschlossene linke Fläche bis zum Ende
der Verlängerung. Der Hero behält seine natürliche Höhe; Abstände und
Positionierung der anschließenden Abschnitte bleiben im normalen Flow.

Die Option gehört an `ntl-hero.style-default` mit direktem `bg`-Slot.
Sie funktioniert mit den Kurven-, Streifen- und Kachelvarianten sowie dem
normalen Default-Hero. Ein zweites Bild oder ein zusätzlicher Wrapper
ist nicht erforderlich.

```markdown
---
{: layout="2;ntl-hero.with-curve.with-background-fade.is-compact"
   section-style="--hero-background-fade-height: 20rem;" }

![Blick in die Praxis](/assets/praxis.webp)
{: slot="bg" }

---
{: layout="2.5;.hero-box" }

# Check-up & Diagnostik
{: layout="3" }

Informationen zu Untersuchungen und persönlicher Beratung.

---
{: layout="2;ntl-card-row" section-style="--cols: 6;" }

### Gesundheits-Check-up
{: .header }

Persönliche Vorsorge und Beratung.

### Unsere Diagnostik
{: .header }

Informationen zu Untersuchungen und ihrem Ablauf.
```

Der Trennblock eröffnet eine Card-Row **ohne eigene Überschrift**.
Die Card-Titel bleiben erhalten. So liegen direkt die Cards auf dem
auslaufenden Hintergrund.

| Property am Hero | Default | Wirkung |
| --- | --- | --- |
| `--hero-background-fade-height` | `20rem` | Zusätzliche Höhe von Bild und Kontur unterhalb des Hero; dort fällt ihre gemeinsame Deckkraft bis auf null. |

Der Wert ist eine nicht negative CSS-Länge. Bei `0px` endet das Bild
am Hero. Die Bilddarstellung nutzt weiterhin den vorhandenen
`object-fit: cover`-Vertrag; eine größere Höhe kann den Bildausschnitt ändern.
Bild und Kontur werden zuerst zusammengezeichnet und danach gemeinsam
ausgeblendet. Dadurch scheint im Auslauf kein Bild durch die deckende
linke Fläche, auch wenn ihre Farbe vom Seitengrund abweicht. Der gesamte
Textbereich bleibt vollständig deckend; die folgenden Cards liegen
außerhalb dieser Fade-Maske.

Technisch sitzt die gemeinsame Maske auf dem vorhandenen `root`-Part.
Ihre Höhe umfasst Hero und Verlängerung; `mask-clip: no-clip` erhält den
gemalten Überlauf. Die Formmasken der Kurven und Kacheln bleiben erhalten.

Folgende Geschwister erhalten einen isolierten Zeichenkontext und werden
über dem Hero-Hintergrund dargestellt. Sie benötigen eine transparente
Abschnittsfläche, wenn der Auslauf zwischen den Cards sichtbar sein soll.
Ein eigener deckender Abschnittshintergrund verdeckt das Bild absichtlich.

In Mobile/Tablet bleibt der vorhandene Stack ohne Bildverlängerung
erhalten. `is-image-hidden-mobile` blendet das Bild dort weiterhin ganz aus.
Ohne Hintergrundbild hat der Modifier keine Wirkung.
