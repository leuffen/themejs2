# Schriften in ThemeJS2-Projekten

Nutze die im verwendeten Paketstand vorhandenen Fontmodule unter
`@leuffen/themejs2/font/`: `ubuntu`, `work-sans`, `opensans-regular`,
`cinzel-opensans`, `garamond-opensans` und `urbanist-opensans`. Prüfe
zuerst, welche Fonts bereits über die gemeinsame Theme-Basis geladen sind.
Verwende vorhandene Font-Familien und semantische Tokens
`--nt-font-family` und `--nt-font-family-header`.

Wenn tatsächlich ein weiteres Fontmodul erforderlich ist, binde es nur
im zentralen SCSS-Entry ein. Übernimm die exportierten Familien und bei
Bedarf getrennte optische Zielmetriken für Basistext und Headings
(`$font-size-adjust-base`, `$font-size-adjust-header`); verwende
`font-size-adjust: ex-height …` für den Basistext und
`font-size-adjust: cap-height …` für Headings im passenden Website-Scope.
Die optischen Zielmetriken ersetzen keine Größen-Tokens. Vermeide
doppelte `@font-face`-Regeln. Verwende in der Customized Variant
keinen Sass-Import. Prüfe die geladenen Font-Dateien und die Darstellung.
