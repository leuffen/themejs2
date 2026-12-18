---
description: Kompaktes Informationsband mit optionalem Icon und seitlicher Aktion.
---

# Flowline

`style-flowline` verbindet eine kurze Information und eine optionale Aktion.
Die gemeinsame Theme-Basis, `ntl-2col`, `nte-icon` und Kramdown im vorhandenen
`tj-content-pane` mit Text-Block-Pre-Parser müssen geladen sein.

```markdown
## Ihr persönlicher Check-up
{: layout="ntl-2col.style-flowline" }

#[nte-icon.bi.bi-heart-pulse aria-hidden="true"]

Sprechen Sie uns an – wir beraten Sie zu den passenden Untersuchungen.

[Jetzt Termin vereinbaren]({{ '/misc/termin-redirect.html' | relative_url }}){: .btn .btn-primary }
{: .aside }
```

Das Heading bleibt ohne `.header` im Hauptinhalt. Das Icon ist ein direktes
Default-Slot-Kind; der Buttonabsatz erhält `.aside`, der Link die Button-
Klassen. Ein kurzer Hinweis darf Heading, Icon oder Aktion weglassen.

| Bereich | Content |
| --- | --- |
| Main | Optional eine Überschrift, ein direktes dekoratives Icon und ein kurzer Absatz. |
| Aside | Optional ein Absatz mit einer Aktion als normalem Link/Button. |
| Header/Footer | Weiterhin außerhalb des Wrappers; keine seitliche Textspalte. |
| Top/Bottom | Weiterhin über die volle Breite innerhalb des Wrappers. |

## Responsive

Mobile und Tablet stapeln Main und Aktion. Der Button füllt die verfügbare
Breite; das Icon bleibt links neben dem Text. Desktop verteilt den freien
Platz an Main und hält die Aktion rechts in ihrer natürlichen Breite.
Lange Buttontexte umbrechen; die Aktionsspalte belegt höchstens 45 %.
Ohne Aktion nutzt Main die Breite, ohne Icon entfällt dessen Spalte.

Der automatische `--breakpoint` bleibt `lg`. Zwei Werte wie `md, xl`
ergänzen einen Tablet-Modus. Der Style verwendet keine eigenen Media Queries
oder Resize Listener. Spaltengewichte, Sticky, Reverse und Breakout gehören
nicht zu dieser Komposition; der Styler bietet sie hier nicht an.

## Optionen

| Property am Layout | Wirkung |
| --- | --- |
| `--background` | Fläche des sichtbaren Wrappers; Default `var(--nt-primary-subtle)`. |
| `--inner-padding` | Gemeinsamer Innenabstand. |
| `--gap` | Abstand zwischen Inhalt und Aktion sowie weiteren belegten Regionen. |
| `--border`, `--border-radius` | Rahmen und Form des Bands. |
| `--container-width` | Containerbreite auf Desktop/Tablet; Mobile nutzt immer 100 %. |
| `--breakpoint` | Vorhandener Mode-Wechsel. |

Am tatsächlichen Icon steuern `--nte-icon-size` und `--nt-primary` Größe
und Farbe. Farben, Typografie und Abstände verwenden die vorhandenen Tokens.
Für eine ruhige Variante genügt beispielsweise
`section-style="--background: var(--nt-surface-muted);"` am Layout.

## Stellenanzeige

Unabhängige Verwendung derselben Komposition; keine zusätzliche Variante:

```markdown
## Gemeinsam Medizin gestalten
{: layout="ntl-2col.style-flowline" }

#[nte-icon.bi.bi-people aria-hidden="true"]

Lernen Sie unser Team und die offenen Stellen kennen.

[Offene Stellen ansehen]({{ '/misc/karriere.html' | relative_url }}){: .btn .btn-primary }
{: .aside }
```

Die Linkziele gehören zur Demo und werden im Nutzprojekt durch dessen reale
Ziele ersetzt. Größere zentrierte Einladungen und Formularflächen verwenden
weiterhin [style-cta](_style-cta.usage.md).
