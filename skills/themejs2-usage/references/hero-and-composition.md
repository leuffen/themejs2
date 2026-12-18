# Hero und Website-Komposition

Neue Haupt-/Landingpage: Hero → passende Layouts → ggf. freigegebene CTA mit realem Ziel.
Textauftrag ≠ Umbau. Vorhandenes `tj-content-pane`/registrierte NTL/NTE,
kein zweiter Wrapper.

```markdown
## Willkommen
{: layout="ntl-hero" }

Ein kurzer Einstieg.

![Blick in die Praxis](/assets/praxis.webp)
{: slot="bg" }

## Unsere Leistungen
{: layout="ntl-card-row" section-style="--cols: 6;" }

### Beratung

Wir klären gemeinsam, welche Optionen infrage kommen.

### Termin

Informationen zum Erstgespräch.
```

Beispiel-Bildpfad; reale Bilder/Ziele prüfen. Default automatisch.
Alternativen/Optionen:
[Hero-Styles](../../../theme/elements/ntl-hero/ntl-hero.usage.md),
[NTL-Katalog](ntl-elements.md). Die
[`.hero-box`](../../../theme/elements/ntl-hero/classes/_hero-box.usage.md)
gehört zum Hero. Die [`.hero-button-bar`](../../../theme/elements/hero-button-bar/hero-button-bar.usage.md)
funktioniert eigenständig. Mit `section-class="xl:is-desktop"` stehen die
Buttons jedes Absatzes ab XL nebeneinander.

Für einen dekorativen Bildübergang den Default-Hero mit direkter
`.hero-box` und `bg` verwenden. Eine Übergangsfamilie wählen:

| Darstellung | Klassen am Hero |
| --- | --- |
| Nach außen gebogen | `with-curve` |
| Nach innen gebogen | `with-curve is-concave` |
| Weiche S-Kurve | `with-curve is-wave` |
| Schräge Streifen | `with-stripes` |
| Senkrechte Streifen | `with-stripes is-vertical` |
| Schachbrett | `with-tiles` |

[Markdown-Grundkomposition](../../../theme/elements/ntl-hero/_with-curve.usage.md).
Optional `with-reveal` für den einmaligen Aufbau; bei Streifen
zusätzlich `with-motion` für langsam wechselnde Abstände. Die Streifenbreite, ihr
Abstand und die Neigung sind über `--hero-stripe-width`,
`--hero-stripe-gap` und `--hero-stripe-slant` einstellbar. Das
Schachbrett verwendet `--hero-tile-size`. Die Effekte gelten nur
auf Desktop und entfallen bei reduzierter Bewegung.

Mit [`with-background-fade`](../../../theme/elements/ntl-hero/_with-background-fade.usage.md)
läuft das Bild unter den folgenden Cards aus. Die Länge steuert
`--hero-background-fade-height`; die Card-Row beginnt dafür ohne eigene
Abschnittsüberschrift. Alle Inhalte bleiben im normalen Flow.

Mobile/Tablet stapeln normalerweise Bild und Text. Mit
[`is-image-hidden-mobile`](../../../theme/elements/ntl-hero/_is-image-hidden-mobile.usage.md)
entfällt der Bildbereich vollständig. Diese Option funktioniert auch mit
`style-image-text`, `style-editorial` und `style-campaign` und verändert
keine Bilder innerhalb von Text oder Footer.

[Bausteinkatalog](../../../docs/content/aerzte/__INDEX.md) und
[Layout-Index](../../../docs/_layouts/__INDEX.md) vor Komposition lesen.
