---
description: Hero-Textfläche mit geschwungenem Übergang zum Hintergrundbild.
---

# Kurven-Hero

`with-curve` ergänzt den Default-Hero mit einer direkten `.hero-box` und
Bild im Slot `bg`. Die gemeinsame Theme-Basis, `ntl-hero` und ein vorhandener
`tj-content-pane` mit Text-Block-Pre-Parser müssen geladen sein.

```markdown
---
{: layout="2;ntl-hero.with-curve.is-compact" }

![](https://cdn.leuffen.de//leu-stock/v2/212/125-58_gfedcba/AdobeStock_437404171.webp)
{: slot="bg" }

---
{: layout="2.5;.hero-box" }

# Check-up & Diagnostik
{: layout="3" .kicker-line data-kicker="Privatleistungen" }

Informationen zu Untersuchungen, Laborpaketen und persönlicher Beratung.
```

Alle Hero-Texte stehen innerhalb der Box. Das Bild ist ein vorhandenes
Demo-Motiv; Bild und Text können beispielsweise durch Teamfoto und
Einführung einer Karriereseite ersetzt werden.

| Zustand | Verhalten |
| --- | --- |
| Desktop mit Bild | Fläche bis zur linken Hero-Kante; Text an der Containerkante; Bogen rechts neben dem Text. |
| Mobile/Tablet | Bild vor der vollbreiten Box; kein vertikaler Bogen. |
| Langer Text | Box und Hero wachsen; Inhalt und Fokusrahmen werden nicht beschnitten. |
| Ohne Bild | Vollbreite Textbox ohne leeren Bildbereich oder Bogen. |

Der automatische Hero-Breakpoint bleibt `xl`; zwei Werte wie `md, xl`
ermöglichen zusätzlich den gestapelten Tablet-Modus. `is-compact` ist
kombinierbar. `with-box-overlay` ist eine alternative Komposition und darf
nicht gleichzeitig gesetzt werden. Bei beiden Klassen bleibt der bestehende
Overlay-Hero aktiv; die Kurve wird nicht ausgegeben.

## Formen

| Klassen am Hero | Wirkung |
| --- | --- |
| `with-curve` | Außenbogen: Fläche wölbt sich in das Bild. |
| `with-curve is-concave` | Innenbogen: Bild schneidet konkav in den Abschluss. |
| `with-curve is-wave` | Weiche S-Kontur mit auslaufender Deckkraft. |

`is-concave` und `is-wave` sind Alternativen. `with-curve`,
[Streifen](_with-stripes.usage.md), [Kacheln](_with-tiles.usage.md) und
`with-box-overlay` werden nicht miteinander kombiniert.
Die Form verändert weder Textbreite noch Reihenfolge der Inhalte.

Optional: [Bildaufbau](_with-reveal.usage.md) mit `with-reveal` und
[Bild mobil ausblenden](_is-image-hidden-mobile.usage.md) mit
`is-image-hidden-mobile`.

## Optionen

| Ziel | Property | Wirkung |
| --- | --- | --- |
| Hero | `--container-width` | Gemeinsame Containerkante für den Inhalt. |
| Hero | `--min-height`, `--max-height` | Vorhandene Desktop-Höhensteuerung; lange Inhalte dürfen darüber hinaus wachsen. |
| Hero | `--breakpoint` | Bestehender automatischer Mode-Wechsel. |
| Box | `--hero-box-width` | Desktop-Fläche, standardmäßig 50 %; maximal 80 % lassen Platz für den Bogen. |
| Box | `--hero-box-padding` | Innenabstand; links bleibt die Desktop-Containerkante maßgeblich. |
| Box | `--hero-box-background`, `--hero-box-color` | Fläche einschließlich Bogen und dazu passende Textfarbe. |

Der Abschluss beansprucht ein Viertel der Boxbreite zusätzlich. Mobile/Tablet
und der Zustand ohne Bild verwenden immer die volle Boxbreite. Desktop
verzichtet auf Box-Border, Box-Radius, Schatten und Blur; der Styler blendet
die dort wirkungslosen Optionen aus. Auf schmalen Flächen bleiben die
normalen Box-Optionen verfügbar.

Farben und Schrift folgen den unabhängigen Profiles. Die Kurve besitzt
keine eigene Farbpalette. `data-kicker` und `.kicker-line` bleiben vorhanden;
die dekorative Kicker-Linie steht in dieser Komposition unter dem Oberbegriff.

[Default-Hero](_style-default.usage.md) ·
[Hero-Box](classes/_hero-box.usage.md)
