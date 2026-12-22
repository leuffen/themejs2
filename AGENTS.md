# Repository-Regeln

- [Usage](skills/themejs2-usage/SKILL.md) vor Website-Komposition, Content- und Komponenten-Nutzung vollständig lesen.
- [Development](skills/themejs2-development/SKILL.md) vor Entwicklungsarbeiten vollständig lesen und anwenden.
- Bei neuen, umbenannten oder entfernten `variant-*`-, `color-*`- oder
  `font-*`-Profiles im selben PR die Optionen des `nte-theme-switcher` in
  `docs/_layouts/20_body.html` aktualisieren (`data-variant`, `data-color`,
  `data-font`). Nur vorhandene Profile anbieten.

- Bei jeder ThemeJS2-Änderung prüfen, ob Konsumenten-Repositories angepasst
  werden müssen (z. B. API, Markup, Styles, Dependencies, kopierte Layouts
  oder Includes). Falls ja, im selben PR einen Eintrag in
  [MIGRATIONS.md](MIGRATIONS.md) mit Datum, Ausgangs-/Zielversion, betroffenen
  Dateien, Breaking Changes, konkreten Schritten, Vorher/Nachher und
  Kompatibilität ergänzen. Ein Breaking Change ohne Migrationseintrag ist
  unvollständig. Noch unveröffentlichte Einträge unter `Unreleased` sammeln;
  der Release-Verantwortliche ordnet sie der tatsächlichen Version zu.

Die jeweils verlinkten References sind gemäß den Ladebedingungen verbindlich. Bei gemischten Aufgaben beide Skills verwenden.

## Klassen und Lesbarkeit

Entwicklungsziel ist flaches, deklaratives Markup und CSS, dessen Herkunft im Browser-Inspektor nachvollziehbar bleibt. Pro Element ein Grundstil (`style-*`), am Body das Profil (`variant-*`). Zustände und Darstellungswechsel heißen `is-*` (z. B. `is-inverted`, `is-highlighted`), additive Features `with-*` (z. B. `with-frame`). Utilities wie `text-center` bleiben unverändert.

Mobile First ohne Klasse. TrunkJS schaltet z. B. `xl:is-desktop` oder `:md:is-tablet:xl:is-desktop`. `is-mobile` nur als expliziter Platzhalter bei Bedarf. Nur unterstützte Modi anbieten.

Nextrap exportiert pro visuellem Modifier ein gleichnamiges, selektorunabhängiges Sass-Mixin. Wiederholte Kombinationen im ThemeJS2-Profil am Element einbinden. Instanzklassen für Ausnahmen reservieren. Basis → Elementstil → Profil → lokale Ausnahme. Werte über CSS-Variablen im externen Sass am Ziel setzen. Nur Abweichungen deklarieren, verschachtelte Selektoren und redundante Resets vermeiden. Im Inspektor Herkunft und Rückfall nach Entfernen des Overrides prüfen. Siehe `docs/modifier-naming.md`.

## Öffnungszeiten und Meldungen

Features und Zeiträume in `docs/_data/openhours.yml` konfigurieren.
Vor Änderungen [Datenregeln](docs/_data/_AGENTS.md) und
[Sidecar](docs/_data/openhours.yml.d.json) lesen.
