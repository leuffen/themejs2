# Website-Rahmen umschalten

Navbar, Header und Footer oben in `default.html` wählen. Die Kommentare
nennen die verfügbaren Varianten. `none` oder YAML-`null` blendet einen Bereich aus.
Die Includes liegen unter `_includes/layout/<bereich>/<variante>.html`.

Standard ist die gemeinsame Navbar in `_includes/layout/navbar/medic.html`.
`nte-navbar#navbar` umschließt die drei Zeilen. Zuerst kommt `#topbar` mit
den Meldungen, dann folgen die beiden `nte-navbar-line` für Kontakt und
Hauptnavigation. Das Offcanvas bleibt ein Geschwisterelement der Navbar.

Kontaktlinks und Modifier direkt im Include bearbeiten. E-Mail und Kartenlink
durch Entfernen der Klasse `d-none` einblenden. Für das Logo nur
`fragments/logo.html` verwenden. Die einzige Liquid-Bedingung im Navbar-Include
zeigt „Alle Demos“ bei gesetztem `demo_navigation_root`. Keine zusätzlichen Schalter
oder auskommentierten Alternativen anlegen. `navbar: none` blendet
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

Die Leuffen-Beispiele verwenden die kompakte Business-Navigation und
den fünfspaltigen Footer. Jede Seite enthält bereits einen eigenen Hero.

```yaml
layout_override:
  navbar: leuffen
  header: none
  footer: leuffen
```

Die Wortmarke nutzt `fragments/logo.html` mit `wordmark="Leuffen"`.
Navbar und Footer verwenden `brand_url` für die Startseite der Demo
und `demo_navigation_root` für die lokale Seitenauswahl.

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
- Medic zeigt über der Navigation nur Hinweise mit `variants="warning"`.
  Unter „Aktuelles“ stehen Urlaubstitel. Vor dem Vorstellungstext stehen Hinweise mit
  `exclude-variants="warning"`. Beide Filter gemeinsam anpassen.
  Eigenständige Pop-ups bleiben im Dialog.
