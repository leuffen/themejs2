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

| Achse | Klassen |
| --- | --- |
| Variant | `variant-default`, `variant-raven`, `variant-dommer` |
| Color | `color-default`, `color-mueller`, `color-raven`, `color-dommer` |
| Font | `font-default`, `font-mueller`, `font-raven`, `font-dommer` |

Osman, ePraxis und Unify bleiben je Achse als Bestandsprofile verfügbar.
Color-/Font-Defaults sind leer. `variant-default` ist die bisherige
Müller-Elementgestaltung; klassenlos gilt die gemeinsame Basis.
Pro Achse maximal eine Klasse, alle am selben Träger. Ohne aktive Profile
individuelle globale Tokens am Root, andernfalls am Profilträger im
Layer `website`. [Development-Vertrag](../../themejs2-development/references/framework/2_Theme.md#-22-themevariants).

`data-nt-scheme="light"`/`"dark"`: festes Scheme, sonst OS-Präferenz.
`light-dark()` in Inputs möglich. Paketversion prüfen.
