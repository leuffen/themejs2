# Nextrap Base Styles

ThemeJS2 materialisiert die gemeinsame Basis einmal. Keine zweite
Registrierung oder unabhängige Token-Skala hinzufügen.

| Package | Funktion |
| --- | --- |
| [style-base](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-styles/style-base/.ai-usage-info.md) | Runtime-Tokens und Schemes |
| [style-reset](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-styles/style-reset/.ai-usage-info.md) | Browser-Reset |
| [style-elements](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-styles/style-elements/.ai-usage-info.md) | Native Element-Patterns |
| [style-utils](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-styles/style-utils/.ai-usage-info.md) | Utilities |
| [style-typography](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-styles/style-typography/.ai-usage-info.md) | Typography |
| [style-button](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-styles/style-button/.ai-usage-info.md) | Buttons |

Wichtige Eingaben: `--nt-primary`, `--nt-secondary`, `--nt-tertiary`,
`--nt-accent`, `--nt-neutral`, `--nt-text`, `--nt-header`,
`--nt-success`, `--nt-info`, `--nt-warning`, `--nt-danger`,
`--nt-radius`, `--nt-font-family`. Setze nur dokumentierte Inputs.
`--nt-header` folgt normalerweise `--nt-text`; abgeleitete Tokens nicht
pauschal überschreiben.

`data-nt-scheme="light"` bzw. `"dark"` erzwingt ein Scheme;
ohne Attribut gilt die OS-Präferenz. Theme-Inputs können `light-dark()`
verwenden. Prüfe die installierte Version vor Verwendung.
