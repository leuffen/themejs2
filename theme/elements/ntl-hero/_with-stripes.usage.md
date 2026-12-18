---
description: Drei deckende Hero-Streifen mit festen Breiten und einstellbarer Neigung.
---

# Streifen

`with-stripes` zeichnet drei deckende Bänder mit **3, 6 und 12 px**
horizontaler Breite. Die Textfläche reicht lückenlos bis zur rechten
Kante des ersten Bandes; auch links der schrägen Kante bleibt das Bild
vollständig verdeckt. Das erste Band geht dadurch in die deckende Fläche
über. Danach folgen **10 px** sichtbares Bild, das **6-px-Band**,
weitere **10 px** Bild und das **12-px-Band**.
Die Streifengeometrie selbst bleibt vollständig deckend.

Im vollständigen [Hero-Beispiel](_with-curve.usage.md) nur die Layout-Zeile
ersetzen; Bild, direkte `.hero-box` und Text bleiben gleich:

```markdown
{: layout="2;ntl-hero.with-stripes.is-compact"
   section-style="--hero-stripe-width: 3px; --hero-stripe-gap: 10px; --hero-stripe-slant: 64px;" }
```

| Property am Hero | Default | Wirkung |
| --- | --- | --- |
| `--hero-stripe-width` | `3px` | Grundbreite; die weiteren Bänder sind 2× und 4× so breit. |
| `--hero-stripe-gap` | `10px` | Offene Zwischenräume; derselbe Abstand gehört links der ersten Bandkante zur deckenden Fläche. |
| `--hero-stripe-slant` | `64px` | Horizontaler Versatz der oberen gegenüber der unteren Bandkante; 0–160 px. |

Die Neigung wird als seitlicher Versatz über die gesamte Bildhöhe
einschließlich einer Hintergrundverlängerung eingestellt, nicht als Winkel. Dadurch wächst der seitliche Platzbedarf
bei längeren Texten nicht unkontrolliert. Breite und Abstand verwenden
positive CSS-Längen und sind mindestens 1 px groß.
[`is-vertical`](_is-vertical.usage.md) setzt den Versatz auf null.

[`with-motion`](_with-motion.usage.md) verändert nur die Abstände:
0,6× bis 1,6×, bei 10 px also 6–16 px. Die Textfläche bleibt fest;
Bandbreiten und Deckkraft ändern sich nicht.
[`with-reveal`](_with-reveal.usage.md) ergänzt den einmaligen Bildaufbau
und ein kurzes Einschieben der Kontur. Ihre linke Flächenkante bleibt
fest mit der Textbox verbunden; beim Reveal entsteht dort keine Lücke.

Mit [`with-background-fade`](_with-background-fade.usage.md) reichen die
linke Fläche und alle Bänder durchgehend bis zur verlängerten
Bildunterkante. Bild und Kontur blenden dort gemeinsam zur Seitenfläche
aus; auch während Reveal und Abstandsmotion entsteht kein neuer Ansatz
an der ursprünglichen Hero-Unterkante.

Der Abschluss gilt für Desktop mit Hintergrundbild. Mobile/Tablet stapeln
Bild und Box; optional blendet
[`is-image-hidden-mobile`](_is-image-hidden-mobile.usage.md) das Bild aus.
Die Fläche folgt den Hero-Box-Tokens. `with-stripes` ist alternativ zu
`with-curve`, `with-tiles` und `with-box-overlay`.
