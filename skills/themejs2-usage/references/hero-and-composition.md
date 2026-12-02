# Hero und Website-Komposition

Bei neuen Haupt- und Landingpages zuerst den Hero wählen, dann passende
Inhaltslayouts und gegebenenfalls eine abschließende CTA. Bestehende Seiten
nicht im Rahmen eines reinen Textauftrags umbauen.

Voraussetzung: vorhandener `tj-content-pane` und registrierte NTL-/NTE-
Komponenten. Kein zweiter Wrapper.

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

Bildpfad nur als Beispiel; reale Kundenbilder und Ziele prüfen.
Der Hero aktiviert automatisch den Default. Alternativen und Optionen:
[Hero-Styles](../../../theme/elements/ntl-hero/ntl-hero.usage.md),
[NTL-Katalog](ntl-elements.md). Gemeinsame Klassen
[`.hero-box`](../../../theme/elements/ntl-hero/classes/_hero-box.usage.md)
und [`.hero-button-bar`](../../../theme/elements/ntl-hero/classes/_hero-button-bar.usage.md)
funktionieren unabhängig von `style-*`.

[Bausteinkatalog](../../../docs/content/aerzte/__INDEX.md) und
[Layout-Index](../../../docs/_layouts/__INDEX.md) vor dem Zusammenbau lesen.
