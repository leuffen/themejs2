---
description: Gemeinsamer Sass-Entry für ntl-hero.
---

Wird von `theme/index.scss` geladen. Consumer verwenden ausschließlich
`@use "@leuffen/themejs2" as themejs;` und `themejs.theme()`.

- [style-default](_style-default.usage.md)
- [style-image-text](_style-image-text.usage.md)
- [style-editorial](_style-editorial.usage.md)
- [style-campaign](_style-campaign.usage.md)
- [with-curve](_with-curve.usage.md): nach außen gebogener Übergang
- [is-concave](_is-concave.usage.md): nach innen gebogene Kurve
- [is-wave](_is-wave.usage.md): weicher S-förmiger Übergang
- [with-stripes](_with-stripes.usage.md): schräge, deckende Streifen
- [is-vertical](_is-vertical.usage.md): senkrechte Streifen
- [with-tiles](_with-tiles.usage.md): Schachbrett mit größer werdenden Quadraten
- [with-reveal](_with-reveal.usage.md): einmaliger Bildaufbau
- [with-motion](_with-motion.usage.md): variable Abstände der Streifen
- [with-background-fade](_with-background-fade.usage.md): Bildauslauf unter folgenden Cards
- [is-image-hidden-mobile](_is-image-hidden-mobile.usage.md): Hintergrund in
  Mobile/Tablet ausblenden; mit allen vier Styles kombinierbar

Die Übergänge verwenden `style-default`, eine direkte `.hero-box` und
einen direkten `bg`-Slot. Genau eine Familie aus `with-curve`,
`with-stripes`, `with-tiles` oder `with-box-overlay` wählen.
Animationen sind optional, nur auf Desktop aktiv und berücksichtigen
`prefers-reduced-motion`. Ohne Bild-Ausblendoption stapeln Mobile/Tablet
Bild und Box weiterhin.

## Gemeinsame Unterelemente

`.hero-box` gehört an den Inhaltskasten innerhalb von `ntl-hero` und
legt eine halbtransparente Fläche hinter den Inhalt. Die eigenständige
[Hero-Button-Bar](../hero-button-bar/hero-button-bar.usage.md) gruppiert
Buttons je Absatz und lässt sich mit jedem Hero-Style kombinieren.

## Beispiel

Voraussetzung sind die gemeinsame Theme-Basis, das registrierte
`ntl-hero` und Kramdown-Inhalte im vorhandenen `tj-content-pane`.
Der Bildabsatz wird ausdrücklich dem Hintergrundslot `bg` zugeordnet.

```markdown
## Willkommen
{: layout="ntl-hero" }

Ein kurzer Einstieg.

![Blick in die Praxis](/assets/praxis.webp)
{: slot="bg" }
```
