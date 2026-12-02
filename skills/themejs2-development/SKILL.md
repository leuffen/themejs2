---
name: themejs2-development
description: >
  Verbindlicher Development-Skill für leuffen/themejs2 und darauf basierende
  Projekte. Bei der Entwicklung von SCSS, TypeScript, Komponenten-Styles,
  Variants, Theme-Strukturen, Builds und projektspezifischen Styles verwenden.
---

# ThemeJS2 Development

## § 1 Architektur

ThemeJS2 basiert auf Nextrap und TrunkJS und erzeugt vollständig statisch
auslieferbare Websites. Verwende eine gemeinsame Theme-Basis für alle
Websites. Trenne Komponentenfunktion, Element-Styles, Design Tokens und
visuelle Variants. Verwende vorhandene Libraries, Komponenten, Mixins und
Design Tokens, bevor eigene Implementierungen entstehen.

## § 2 Zuständigkeiten

- TrunkJS: allgemeine Runtime-Funktionen und Utilities.
- Nextrap: Web Components, Layouts und Base Styles.
- ThemeJS2: Website-Kompositionen, Element-Styles und Variants.
- Produktprojekt: kundenspezifische Inhalte und Overrides.

Behebe wiederverwendbare Fehler und implementiere allgemeine Features
im jeweils zuständigen Framework-Repository. Kopiere keine Framework-
Implementierungen in Produktprojekte. Bearbeite keine installierten Dateien
unter `node_modules/`.

## § 3 Theme-Struktur

```text
theme/
├── index.scss
├── elements/
│   └── <element>/
│       ├── <element>.scss
│       ├── _style-default.scss
│       ├── _style-<name>.scss
│       ├── _style-<name>.usage.md
│       └── classes/
├── variants/
│   └── _variant-<name>.scss
└── misc/
    └── <name>/
```

## § 4 Elements

### § 4.1 Zuordnung

Verwende unter `theme/elements/` den tatsächlichen HTML- oder Custom-Element-
Tag als Verzeichnisnamen, etwa `ntl-hero`, `nte-navbar`, `table`.
Feste Layout-Bereiche dürfen begründet über `id_<id>` definiert werden.
Verwende keine BEM-Notation.

### § 4.2 Element-Styles

Lege eigenständige funktionale Darstellungen unter `_style-<name>.scss` ab.
Aktiviere einen Style über `style-<name>` am Element. Jeder neue Style
benötigt eine eigenständige Funktion oder Komposition, die nicht mit
vorhandenen Styles und Modifiern abgedeckt werden kann. Reine Farbvariationen
und andere visuelle Token-Abweichungen rechtfertigen keinen neuen
Element-Style. Benenne Styles kurz, funktional und ohne redundanten
Elementnamen.

### § 4.3 Modifier

Definiere Modifier zusammen mit dem zugehörigen Element-Style in derselben
SCSS-Datei und demselben Mixin. Verwende `<style-name>-<modifier>`,
beispielsweise `table.style-open-hours.open-hours-dark`.
Modifier ergänzen einen Style, ersetzen ihn aber nicht.

### § 4.4 Gemeinsame Klassen

Definiere style-unabhängige Unterklassen in `classes/` des zugehörigen
Elements. Benenne sie mit dem Elementnamen ohne Komponentenpräfix,
etwa `.hero-box` und `.hero-button-bar` für `ntl-hero`.
Begrenze Selektoren auf das Elternelement. Halte das Verzeichnis flach
und vermeide unnötige Selektorverschachtelung.

### § 4.5 Usage-Dokumentation

Erstelle zu jeder Element-SCSS-Datei eine gleichnamige `.usage.md`.
Das Front Matter enthält ausschließlich `description`. Dokumentiere
Funktion, Voraussetzungen, Klassen, Modifier, Slots, Optionen und mindestens
ein Anwendungsbeispiel. Verwende für Content-Elemente bevorzugt Markdown
mit Kramdown und Content Pane. Ergänze HTML-Beispiele, wenn diese zusätzliche
Anwendungsfälle erklären.

## § 5 Variants

Definiere wiederverwendbare Variants unter `theme/variants/_variant-<name>.scss`.
Aktiviere sie über `variant-<name>` am tatsächlichen Variant-Träger,
normalerweise `body`.

Zulässig sind:

- CSS-Custom-Properties innerhalb der Variant-Klasse.
- Variant-spezifische Element Pairings über `+` oder `~`.
- Gezielte Anpassungen einzelner Elemente im Variant-Scope.

Eigenständige funktionale Komponenten-Styles gehören nach `theme/elements/`.
Verwende bestehende `--nt-*`-Tokens. Neue `--theme-*`-Variablen erfordern
ausdrückliche Zustimmung. Der Wechsel einer Variant darf keine Änderung der
Content- oder Markup-Struktur voraussetzen.

## § 6 SCSS-Architektur

Stelle über `theme/index.scss` genau ein öffentliches `theme()`-Mixin bereit.
Verwende folgende Cascade Layers:

```scss
@layer reset, schemes, themes, website;
@layer themes {
  @layer tokens, base, typography, elements,
    components, patterns, utilities, variants;
}
```

Lade CSS-ausgebende Partials mit `meta.load-css` und Sass-Mixins mit
`@use` und `@include` über die zuständigen zentralen Entries. Verwende
keine CSS-Imports, gegenseitigen Imports oder separaten Theme-Entries
für einzelne Kunden oder Variants. Halte die Spezifität niedrig.
Verwende `!important` nicht als Override-Konzept.

## § 7 Misc

Verwende `theme/misc/<name>/` für begründete Styles, die weder Elements
noch Variants zugeordnet werden können. Dokumentiere den Zweck und ordne
die Styles regulär den Elements oder Variants zu, sobald deren Kriterien
erfüllt sind. Binde Misc-Styles im Layer `themes.patterns` ein.

## § 8 Produktprojekte

Lege individuelle SCSS-Anpassungen unter `docs/_scss/` ab. Spiegle bei
Bedarf die Element-Struktur des Frameworks.

- `index.scss`: zentraler SCSS-Entry.
- `Customized-Variant.scss`: individuelle Token-Overrides.
- `elements/`: produktspezifische Element-Styles.
- `misc/`: begründete Sonderlösungen.

Setze individuelle Variant-Werte am tatsächlichen Variant-Träger
im Layer `website`. Lade die Theme-Basis nicht erneut.
Für ausdrücklich gekennzeichnete PageBuilder-Sessions gelten die
gesonderten Preview-, Bugfix- und Feature-Regeln.

## § 9 Entwicklungsworkflow

Lies Repository-Regeln, hierarchische AGENTS.md-Dateien, Sidecars und
betroffene Implementierungen. Prüfe vor der Entwicklung vorhandene APIs und
vergleichbare Elemente. Trenne Framework- und Produktänderungen.

Verwende Demos mit denselben Komponenten, Layouts und Data Contracts wie
reale Kundenprojekte. Erhalte statische Auslieferbarkeit und die vorhandenen
Build-, Release- und Paketverträge. Veröffentliche beide Haupt-Skills mit
dem npm-Paket. Pflege jede verbindliche Regel an genau einer Stelle.

## § 10 References

Lade vor Beginn der Arbeit die für den Scope geltenden Detailregeln.
Die Framework-internen Demo-, Build- und Release-Regeln gelten nicht pauschal
für Produktprojekte.

| Aufgabe | Reference |
| --- | --- |
| Framework-Entwicklung: Pflichtindex, lokale Workflow-Skills | [Framework-Regeln](references/framework/guide.md) |
| Interaktion, Konventionen und Sidecars | [§ 0](references/framework/0_Formulierung_und_Interaktion.md) |
| Architektur und Zielsetzung | [§ 1](references/framework/1_Zielsetzung.md) |
| Element-SCSS, Klassen, Modifier, Variants, Layer | [§ 2](references/framework/2_Theme.md) |
| Demos, Layouts, Includes und Data Contracts | [§ 3](references/framework/3_Docs.md) |
| Nextrap und TrunkJS | [§ 4](references/framework/4_Libraries.md) |
| Skill-Veröffentlichung | [§ 5](references/framework/5_Skills.md) |
| PageBuilder (nur ausdrücklich gekennzeichnete Sessions) | [§ 6](references/framework/6_Pagebuilder-Regeln.md) |
| TypeScript, Komponentenregistrierung, Build, Release, Debugging | [§ 7](references/framework/7_Repository-Entwicklung.md) |
| Produktentwicklung und Customized Variants | [Produkt-Regeln](references/product/guide.md) |
| Setup und Migration | [Setup](references/setup-and-migration.md) |

Verwende für die Anwendung vorhandener Komponenten zusätzlich
[Usage](../themejs2-usage/SKILL.md) und dessen relevante References.

## § 11 Qualitätssicherung

Prüfe betroffene Builds, Komponenten, responsive Zustände, Cascade Layers
und mögliche Regressionen. Bevorzuge DOM-Inspektion und berechnete Styles.
Hole vor Screenshot-Aufnahmen die erforderliche Freigabe ein.
Aktualisiere bei API-Änderungen die zugehörige Usage-Dokumentation.
Benenne fehlgeschlagene oder nicht durchführbare Prüfungen.
