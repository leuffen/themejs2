# Nextrap Base Styles

Basis einmal materialisieren; keine zweite Registrierung/Token-Skala.

| Package | Funktion |
| --- | --- |
| [style-base](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-styles/style-base/.ai-usage-info.md) | Runtime-Tokens und Schemes |
| [style-reset](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-styles/style-reset/.ai-usage-info.md) | Browser-Reset |
| [style-elements](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-styles/style-elements/.ai-usage-info.md) | Native Element-Patterns |
| [style-utils](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-styles/style-utils/.ai-usage-info.md) | Utilities |
| [style-typography](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-styles/style-typography/.ai-usage-info.md) | Typography |
| [style-button](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-styles/style-button/.ai-usage-info.md) | Buttons |

Inputs: `--nt-primary`, `--nt-secondary`, `--nt-tertiary`,
`--nt-accent`, `--nt-neutral`, `--nt-text`, `--nt-header`,
`--nt-success`, `--nt-info`, `--nt-warning`, `--nt-danger`,
`--nt-radius`, `--nt-font-family`. Nur dokumentierte Inputs; `--nt-header` folgt normalerweise `--nt-text`.
Abgeleitete Tokens nicht pauschal überschreiben.

## Unabhängige Theme-Profile

| Profile Axis | CSS-Klassen |
| --- | --- |
| Variant | `variant-default`, `variant-raven`, `variant-dommer` |
| Color | `color-default`, `color-mueller`, `color-raven`, `color-dommer` |
| Font | `font-default`, `font-mueller`, `font-raven`, `font-dommer` |

Osman, ePraxis und Leuffen bleiben je Profile Axis verfügbar.

| Color Profile | Charakter |
| --- | --- |
| `color-petrol` | Ruhiges Petrol mit Mint-Akzent. |
| `color-terracotta` | Warme Erdtöne mit Sand-Akzent. |
| `color-violet` | Violett mit gedämpftem Gold-Akzent. |
| `color-nord-dark` | Dunkle Nord-Palette mit Frost- und Aurora-Akzenten. |
| `color-pink` | Kräftiges Magenta mit dunklem Aubergine und Pink-Akzent. |
| `color-tropical` | Tropisches Türkis mit Coral-Akzent. |
| `color-electric` | Intensives Blau mit Lime-Akzent. |
| `color-saffron` | Safran und warme Brauntöne mit sonnigem Akzent. |

`color-nord-dark` setzt im Profile Scope standardmäßig ein dunkles Scheme.
Ein explizites `data-nt-scheme` am Scope oder einem Vorfahren bleibt gültig;
die Nord-Palette selbst bleibt dunkel. Die übrigen neuen Color Profiles
unterstützen Light und Dark über `light-dark()`.

| Font Profile | Heading | Body |
| --- | --- | --- |
| `font-editorial` | EB Garamond | Open Sans |
| `font-organic` | BioRhyme | Work Sans |
| `font-digital` | Ubuntu | Open Sans |
| `font-minimal` | CDN Grotesk | CDN Grotesk |
| `font-classic` | EB Garamond | EB Garamond |
| `font-heritage` | Cinzel | Open Sans |
| `font-modern` | Urbanist | Roboto |

Die Font Profiles sind unabhängig von Variant und Color kombinierbar.

Color-/Font-Defaults sind leer. `variant-default` ist die bisherige
Müller-Elementgestaltung; klassenlos gilt die gemeinsame Basis.
Je Profile Axis maximal eine CSS-Klasse, alle am selben Scope-Element.
Ohne aktive Profiles globale Token Overrides am Root, andernfalls am
Scope-Element im
Layer `website`. [Development-Vertrag](../../themejs2-development/references/framework/2_Theme.md#-22-themevariants).

`data-nt-scheme="light"`/`"dark"`: festes Scheme, sonst OS-Präferenz.
`light-dark()` in Inputs möglich. Paketversion prüfen.
