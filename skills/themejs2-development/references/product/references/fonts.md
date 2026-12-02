# Schriften in ThemeJS2-Projekten

`@leuffen/themejs2/font/`: ubuntu, work-sans, opensans-regular,
cinzel-opensans, garamond-opensans, urbanist-opensans (Paketstand prüfen).
Vorhandene `font-*`-Profile wählen; `font-default` ist leer. Individuelle
Familien über `--nt-font-family` und `--nt-font-family-header` am gemeinsamen
Scope-Element setzen. [Font-Vertrag](../../framework/2_Theme.md#-222-themefonts).

Weitere Module nur im zentralen SCSS-Entry. Exportierte Familien und
ggf. Zielmetriken übernehmen: `$font-size-adjust-base` → `font-size-adjust:
ex-height …`, `$font-size-adjust-header` → `cap-height …` im Website-Scope.
Metriken ≠ Größen-Tokens. Keine doppelten `@font-face`, kein Sass-Import
in Customized Variant. Font-Dateien/Darstellung prüfen.
