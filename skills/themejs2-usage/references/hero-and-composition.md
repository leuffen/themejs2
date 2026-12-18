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

[Bausteinkatalog](../../../docs/content/aerzte/__INDEX.md) und
[Layout-Index](../../../docs/_layouts/__INDEX.md) vor Komposition lesen.
