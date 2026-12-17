# Website-Regeln

`docs/` enthält die Jekyll-Quellen der Website. `_AGENTS.md`, Sidecars und
interne Dokumentation sind kein Website-Content. Globale Einstellungen in
`_config.yml` nur auf ausdrücklichen Auftrag ändern.

## Layout

`layout_override` im Markdown-Frontmatter ausschließlich für Template-Demos verwenden.
Bei Übernahme in Kundenprojekte den Block entfernen und die Auswahl zentral
in [default.html](_layouts/default.html) setzen. Siehe [Layout-Regeln](_layouts/_AGENTS.md).

## Website-Inhalte

- Praxisdaten und Öffnungszeiten zentral in `_data/general.yml` und
  `_data/openhours.yml` pflegen; Datenregeln unter `_data/_AGENTS.md` beachten.
- Bei Website-Inhalten den Skill `themejs2-usage` laden und anwenden.

## Seitenstruktur und Navigation

- `index/default.md` liefert `/`. Die Demo-Übersicht liegt in `themes/index.md`.
- Ein Unterverzeichnis mit `index.md` und `ptags: [nav]` bildet ein
  Navbar-Dropdown. Unterseiten mit `ptags: [nav]` sind dessen Menüeinträge.
- Terminlinks verweisen standardmäßig auf `/termin`. Externe Terminziele und
  `standorte.*.termin_url` ausschließlich über `termin-redirect.md` auswerten.
  Redirects und Terminrouting nur auf ausdrücklichen Auftrag ändern.

## Abstände in den Vorlagen

Im Standardlayout steuert `tj-content-pane` den Abstand zwischen
Hauptabschnitten über `--nt-spacing-section`. Innerhalb einer Textspalte
oder eines Formulars gilt `--nt-spacing-text`. Für ein Formular nach einem
Absatz genügt deshalb `{: layout="tj-form"}` direkt unter der Trennlinie.
Keine zusätzlichen vertikalen Margin-Utilities für denselben Abstand setzen.
Eigene Abstände für Navigation, Aktionsgruppen und gezielte Überlagerungen
bleiben beim jeweiligen Layout.

[Flow-Beispiele](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-styles/style-flow/README.md)
und [Hinweise zum Theme-Build](_src/_AGENTS.md#reset-und-flow-im-theme-build).
