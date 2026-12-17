# Website-Rahmen umschalten

Navbar, Header und Footer oben in `default.html` wählen. Die Kommentare
nennen die verfügbaren Varianten. `none` oder YAML-`null` blendet einen Bereich aus.
Die Includes liegen unter `_includes/layout/<bereich>/<variante>.html`.

Alle Seiten verwenden die gemeinsame Navbar in `_includes/layout/navbar/medic.html`.
`nte-navbar#navbar` umschließt die drei Zeilen. Zuerst kommt `#topbar` mit
den Meldungen, dann folgen die beiden `nte-navbar-line` für Kontakt und
Hauptnavigation. Das Offcanvas bleibt ein Geschwisterelement der Navbar.

Kontaktleiste, Logo, Modifier und den Link „Alle Demos“ direkt im Include
bearbeiten. Keine zusätzlichen Navbar-Schalter in `_config.yml` oder im
Seiten-Frontmatter anlegen. Für E-Mail und Kartenlink
die Liquid-Kommentare um den jeweiligen Block entfernen. `navbar: none` blendet
die gesamte Navigation einschließlich Meldungszeile und mobilem Menü aus.

`layout` bleibt für Jekyll reserviert. `_config.yml` weist Seiten das Layout
`default` zu. Es erbt von `blank`. Beide Rechtslayouts liefern ihren eigenen Titel.

## Nur für Demo-Seiten

Fehlende Schlüssel übernehmen den jeweiligen Website-Default.
Beispiel für eine Seite mit eigenem Hero und dem Raven-Footer

```yaml
layout_override:
  header: none
  footer: raven
```

## Theme-Profile

Die Demo setzt je eine Klasse für Variant, Color und Font über `body_class`.
Gemeinsame Werte stehen in `_config.yml`, Einzelbeispiele können sie im Front
Matter ersetzen. Den Switcher in `20_body.html` bei neuen oder entfernten
Profilen aktualisieren. Die Layout-Auswahl bleibt davon unabhängig.

Statische Einstellungen direkt am Verwendungsort pflegen, wenn nur
eine Stelle sie benötigt; keine zusätzliche Konfigurationsvariable.

## Urlaubs- und Vertretungsmeldungen

- `<leuffen-vacation-modal>` muss in `20_body.html` eingebunden bleiben und darf nicht entfernt werden.
- Wenn eine Urlaubs- oder Vertretungsmeldung oder ihr Popup deaktiviert werden soll, ändere ausschließlich die betreffenden Einträge in `docs/_data/openhours.yml`. Ändere dafür nicht das Layout.

