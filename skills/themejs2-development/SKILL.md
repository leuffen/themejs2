---
name: themejs2-development
description: >
  Framework- und Produktentwicklung mit @leuffen/themejs2:
  SCSS, TypeScript, Komponenten-Styles, Variant, Color, Font und Build.
---

# ThemeJS2 Development

## § 1 Architektur

Statische Websites; gemeinsame Theme-Basis. Funktion, Element-Style,
Layout-Variant, Farb- und Font-Profil trennen; vorhandene APIs/Mixins bevorzugen.

## § 2 Zuständigkeiten

| Ebene | Verantwortung |
| --- | --- |
| TrunkJS | Runtime, Utilities |
| Nextrap | Components, Layouts, Base Styles |
| ThemeJS2 | Website-Komposition, Element-Styles, Variant, Color, Font |
| Produkt | Inhalte, individuelle Overrides |

Allgemeine Features/Fixes im zuständigen Framework implementieren.
Keine Kopien im Produkt; `node_modules/` nicht bearbeiten.

## § 3 Theme-Struktur

```text
theme/index.scss
theme/elements/<tag|id_<id>>/
  <element>.scss
  _style-<name>.scss
  _style-<name>.usage.md
  classes/
theme/variants/_variant-<name>.scss
theme/colors/_color-<name>.scss
theme/fonts/_font-<name>.scss
theme/misc/<name>/
```

## § 4 Elements

### § 4.1 Zuordnung

Tag als Verzeichnisname; `id_<id>` nur für begründete feste Frame-Bereiche.
Kein BEM.

### § 4.2 Element-Styles

`_style-<name>.scss` → `style-<name>`. Neue Styles nur bei funktionaler
Lücke; keine Farbvarianten. Kurze funktionale Namen ohne Elementpräfix.

### § 4.3 Modifier

Entwicklungsziel ist flaches, deklaratives Markup und CSS, dessen Herkunft im Browser-Inspektor nachvollziehbar bleibt. Pro Element ein Grundstil (`style-*`), am Body das Profil (`variant-*`). Zustände und Darstellungswechsel heißen `is-*` (z. B. `is-inverted`, `is-highlighted`), additive Features `with-*` (z. B. `with-frame`). Utilities wie `text-center` bleiben unverändert.

Mobile First ohne Klasse. TrunkJS schaltet z. B. `xl:is-desktop` oder `:md:is-tablet:xl:is-desktop`. `is-mobile` nur als expliziter Platzhalter bei Bedarf. Nur unterstützte Modi anbieten.

Nextrap exportiert pro visuellem Modifier ein gleichnamiges, selektorunabhängiges Sass-Mixin. Wiederholte Kombinationen im ThemeJS2-Profil am Element einbinden. Instanzklassen für Ausnahmen reservieren. Basis → Elementstil → Profil → lokale Ausnahme. Werte über CSS-Variablen im externen Sass am Ziel setzen. Nur Abweichungen deklarieren, verschachtelte Selektoren und redundante Resets vermeiden. Im Inspektor Herkunft und Rückfall nach Entfernen des Overrides prüfen. Siehe `docs/modifier-naming.md`.

### § 4.4 Gemeinsame Klassen

Flach unter `classes/`, auf Element begrenzen; Präfix ohne `ntl-`/`nte-`,
z. B. `.hero-box`.

### § 4.5 Usage-Dokumentation

Zu Element-SCSS gleichnamige `.usage.md`, Front Matter nur `description`.
Funktion, Voraussetzungen, Klassen, Modifier, Slots, Optionen, Beispiel.
Markdown/Kramdown bevorzugen; HTML bei zusätzlichem Anwendungsfall.

## § 5 Variant, Color und Font

Drei unabhängig kombinierbare Profile Axes am selben Scope-Element
(meist `body`): `variant-*` für Layout/Element-Pairings, `color-*` für
Color Tokens, `font-*` für Typography. Vollständiger Vertrag: [Framework § 2.2](references/framework/2_Theme.md#-22-themevariants).

## § 6 SCSS-Architektur

Ein öffentliches `theme()` in `theme/index.scss`. Layers:

```scss
@layer reset, schemes, themes, website;
@layer themes {
  @layer tokens, base, typography, elements,
    components, patterns, utilities, variants, colors, fonts, modifiers;
}
```

CSS-Partials: `meta.load-css`; Mixins: `@use`/`@include` über zentrale
Entries. Keine CSS-Imports, zyklischen Imports, separaten Kunden-/Variant-
Entries oder `!important`-Overrides. Niedrige Spezifität.

## § 7 Misc

`theme/misc/<name>/` nur bei begründeter fehlender Element-/Variant-Zuordnung;
Zweck dokumentieren, später zuordnen. Layer `themes.patterns`.

## § 8 Produktprojekte

`docs/_scss/`: `index.scss`, `Customized-Variant.scss`, bei Bedarf
`elements/`, `misc/`. Tokens am gemeinsamen Scope-Element im Layer `website`.
Kein zweiter Theme-Entry. PageBuilder-Sonderregeln nur in markierter Session.

## § 9 Entwicklungsworkflow

AGENTS.md, Sidecars, betroffene APIs und Vergleichsdateien lesen.
Framework/Produkt trennen; Demo- und Kunden-Data-Contracts abgleichen.
Statischen Output, Build/Release-Verträge und beide veröffentlichten
Skills erhalten. Regel nur einmal pflegen.

## § 10 References

Vor Arbeit gemäß Scope laden; Framework-Regeln gelten nicht pauschal für
Produkte.

| Aufgabe | Reference |
| --- | --- |
| Framework-Pflichtindex | [Guide](references/framework/guide.md) |
| Konventionen/Sidecars | [§ 0](references/framework/0_Formulierung_und_Interaktion.md) |
| Architektur/Ziele | [§ 1](references/framework/1_Zielsetzung.md) |
| SCSS/Styles/Variants | [§ 2](references/framework/2_Theme.md) |
| Demos/Layouts/Includes | [§ 3](references/framework/3_Docs.md) |
| Libraries | [§ 4](references/framework/4_Libraries.md) |
| Skill-Veröffentlichung | [§ 5](references/framework/5_Skills.md) |
| PageBuilder-Session | [§ 6](references/framework/6_Pagebuilder-Regeln.md) |
| TS/Build/Release/Debugging | [§ 7](references/framework/7_Repository-Entwicklung.md) |
| Produkt/Overrides | [Produkt-Regeln](references/product/guide.md) |
| Setup/Migration | [Setup](references/setup-and-migration.md) |

Komponenten-Anwendung: zusätzlich [Usage](../themejs2-usage/SKILL.md)
und passende References.

## § 11 Qualitätssicherung

Build, Komponenten, Breakpoints, Layers und Regressionen prüfen.
DOM/berechnete Styles bevorzugen; Screenshot nur nach Freigabe.
API-Änderung → Usage-Dokumentation aktualisieren. Ausgelassene/
fehlgeschlagene Prüfungen nennen.
