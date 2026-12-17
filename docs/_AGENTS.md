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

- `index.md` zeigt alle Demos mit dem Medic-Profil. Globale Menüs folgen
  den Verzeichnissen `themes/`, `services/` und `misc/`. Ihre `index.md` und
  die verlinkten Seiten erhalten `ptags: [nav]`.
- Pro Theme liegen Startseite und Unterseiten in `themes/<name>/`. Auf jeder
  Seite `demo_navigation_root: themes/<name>` ohne abschließenden Slash setzen.
  Die Startseite `index.md` trägt den Theme-Namen als `nav_title`. Im lokalen
  Menü gelten `short_title` und `order`. `footer-nav` ergänzt den lokalen Footer.
  Das gemeinsame Profil in `_config.yml` am Theme-Verzeichnis festlegen.
- Services und Misc erben Medic und verwenden die globale Navigation.
  Keine Permalinks setzen. Bei Übernahme in eine Kundenwebsite
  `demo_navigation_root`, `layout_override` und Demo-Links entfernen.
- Terminlinks führen über `misc/termin-redirect.md`. Nur dort das Ziel aus
  `standorte.default.termin_url` auswerten.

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
