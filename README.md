# ThemeJS2

`@leuffen/themejs2` ist die gemeinsame Theme-Basis für statische Jekyll-Websites mit Nextrap-Komponenten und TrunkJS-Runtime.

- [Usage-Skill](skills/themejs2-usage/SKILL.md): Website-Komposition, Markdown, Layouts, Elemente, Utilities und Variants.
- [Development-Skill](skills/themejs2-development/SKILL.md): SCSS-Architektur, Element-Styles, Variants, Produktentwicklung und Build.

Die Skills verweisen auf die jeweils benötigten References und API-Beispiele.

[Demo](docs/index.md) · [Jekyll Includes](README_INCLUDES.md) · [Migrationen](MIGRATIONS.md)

## Upgrade bestehender Websites

Vor jedem ThemeJS2-Upgrade die installierte und die gewünschte Version
ermitteln. Das [Migrationsprotokoll](MIGRATIONS.md) der Zielversion im entsprechenden
Release-Stand lesen. Nach der Installation liegt dasselbe Protokoll unter
`node_modules/@leuffen/themejs2/MIGRATIONS.md`.
Alle zutreffenden Einträge in Versionsreihenfolge umsetzen und betroffene
Dateien prüfen. Kopierte Layouts und Includes gezielt abgleichen; sie werden
durch npm-Updates nicht ersetzt.

## Klassen und Lesbarkeit

Entwicklungsziel ist flaches, deklaratives Markup und CSS, dessen Herkunft im Browser-Inspektor nachvollziehbar bleibt. Pro Element ein Grundstil (`style-*`), am Body das Profil (`variant-*`). Zustände und Darstellungswechsel heißen `is-*` (z. B. `is-inverted`, `is-highlighted`), additive Features `with-*` (z. B. `with-frame`). Utilities wie `text-center` bleiben unverändert.

Mobile First ohne Klasse. TrunkJS schaltet z. B. `xl:is-desktop` oder `:md:is-tablet:xl:is-desktop`. `is-mobile` nur als expliziter Platzhalter bei Bedarf. Nur unterstützte Modi anbieten.

Nextrap exportiert pro visuellem Modifier ein gleichnamiges, selektorunabhängiges Sass-Mixin. Wiederholte Kombinationen im ThemeJS2-Profil am Element einbinden. Instanzklassen für Ausnahmen reservieren. Basis → Elementstil → Profil → lokale Ausnahme. Werte über CSS-Variablen im externen Sass am Ziel setzen. Nur Abweichungen deklarieren, verschachtelte Selektoren und redundante Resets vermeiden. Im Inspektor Herkunft und Rückfall nach Entfernen des Overrides prüfen. Siehe `docs/modifier-naming.md`.

[Klassen, Migration und Sass-Beispiele](docs/modifier-naming.md)
