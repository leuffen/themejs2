---
name: themejs2-usage
description: >
  Website-Komposition, Markdown, Content-Pflege, NTL-/NTE-Komponenten,
  Layouts, Utilities und Variants mit @leuffen/themejs2, Nextrap und TrunkJS.
---

# ThemeJS2 Usage

## § 1 Grundlagen

Statische Jekyll-Websites mit Kramdown, Nextrap und TrunkJS.
Vorhandene APIs der eingesetzten Paketversion nutzen; keine doppelten
Registrierungen oder Ersatzimplementierungen.

| Konzept | Funktion |
| --- | --- |
| `variant-*` | Layout, Element-Pairings, Form und Größen |
| `color-*` | Farben und Farbzustände |
| `font-*` | Schriftfamilien, Größen, Gewichte, Zeilenhöhen |
| `style-*` | funktionale Element-Komposition |
| Modifier | Style-Option |
| Utility | elementübergreifendes Styling |
| `--nt-*` | Design Token |

## § 2 Website-Komposition

### § 2.1 Seitenaufbau

Semantisches Markdown, vorhandene Layouts und Includes; HTML nur,
wenn Kramdown und Content-Pane-Shortcuts nicht ausreichen.

### § 2.2 Content Pane

`tj-content-pane`: Heading-Tree, `layout`-Selector, Slots,
Text-Block-Pre-Parser. Kramdown-Attribute direkt unter den Block setzen.

### § 2.3 Hero und Inhaltsbereiche

Neue Haupt-/Landingpages: meist Hero zuerst, funktionsbezogene
NTL-Abschnitte, NTE-Inhalte/Interaktionen; CTA mit realem Ziel nur auf
Auftrag/Seitentyp-Ausnahme (keine Rechtsseiten). Layouts: `ntl-hero`, `ntl-2col`, `ntl-columns`,
`ntl-card-row`, `ntl-card-grid`, `ntl-footer`.

## § 3 Styling

### § 3.1 Base Styles und Utilities

Vorhandene Base-, Element-, Typography-, Button- und Utility-Klassen
vor eigenem CSS verwenden.

### § 3.2 Element-Styles

Maximal eine `style-*`-Klasse je Instanz; automatischen Default nicht
explizit setzen. Nur dokumentierte Modifier und gemeinsame Klassen.

### § 3.3 Responsive Design

Reihenfolge: Utilities mit Breakpoint-Präfix → dokumentierte Tokens/
Variablen → `style`/`style-{breakpoint}` → selten Arbitrary Values.
Keine eigenen Media Queries oder Resize Listener bei vorhandener API.

### § 3.4 Variant, Color und Font

Je Profile Axis höchstens eine CSS-Klasse am selben Scope-Element, meist
am Body. Alle drei Axes sind unabhängig kombinierbar und optional:

```html
<body class="variant-default color-mueller font-dommer">
```

`variant-default`: bisherige Müller-Elementgestaltung. Ohne Variant:
gemeinsame Basis. `color-default` und `font-default` sind leer; ohne diese
Klassen gelten ebenfalls die Nextrap Defaults. Weitere Profiles und
Website-Overrides: [Base Styles](references/base-styles.md).
SCSS-Änderungen: [Development](../themejs2-development/SKILL.md).

## § 4 Bestehende Websites bearbeiten

Projektkontext, `.shiller.yml`, Kontextdateien, AGENTS.md und Sidecars lesen.
Bei Content-Änderungen Struktur, Front Matter, Layouts, Klassen, Slots,
Includes, Metadaten, Kundendaten/-bilder, Formulare und Rechtstexte erhalten.
Keine erfundenen Fakten oder Linkziele. Seitentyp- und Content-Regeln laden.

## § 5 References

Je Aufgabe vor Verwendung laden:

| Aufgabe | Reference |
| --- | --- |
| Content Pane | [Markdown](references/content-pane-usage/guide.md), [Layout-Syntax](references/content-pane-layout/guide.md) |
| Responsive | [Guide](references/trunkjs-responsive/guide.md), [API](references/trunkjs-responsive/references/responsive-api.md) |
| Tokens | [Base Styles](references/base-styles.md) |
| Utilities | [Klassen](references/utility-classes.md) |
| Native Elemente | [Klassen](references/element-classes.md) |
| Typography/Buttons | [API](references/typography-and-buttons.md) |
| NTE | [Katalog](references/nte-elements.md) |
| NTL | [Slots, Styles, Modifier, Optionen](references/ntl-elements.md) |
| Hero | [Komposition](references/hero-and-composition.md) |
| Website-Dateien | [Edit Site](references/edit-site/guide.md) |
| Seitentypen/Bilder | [Regeln](references/page-specific-rules/guide.md) |
| Redaktion/SEO/Medizin | [Content-Regeln](references/generate-website-content/guide.md) |

Verlinkte Details bedarfsgerecht laden; fehlende APIs in Originalquellen
und `.usage.md` nachschlagen.

## § 6 Abschlussprüfung

Syntax, Section-Tree, Slots, Optionen, Links, Bilder und Responsive-Verhalten
prüfen. Bestandsseiten mit Ausgangsstand vergleichen; unbeauftragte
Strukturänderungen entfernen. Nicht mögliche Prüfungen nennen.

## Klassen und Lesbarkeit

Entwicklungsziel ist flaches, deklaratives Markup und CSS, dessen Herkunft im Browser-Inspektor nachvollziehbar bleibt. Pro Element ein Grundstil (`style-*`), am Body das Profil (`variant-*`). Zustände und Darstellungswechsel heißen `is-*` (z. B. `is-inverted`, `is-highlighted`), additive Features `with-*` (z. B. `with-frame`). Utilities wie `text-center` bleiben unverändert.

Mobile First ohne Klasse. TrunkJS schaltet z. B. `xl:is-desktop` oder `:md:is-tablet:xl:is-desktop`. `is-mobile` nur als expliziter Platzhalter bei Bedarf. Nur unterstützte Modi anbieten.

Nextrap exportiert pro visuellem Modifier ein gleichnamiges, selektorunabhängiges Sass-Mixin. Wiederholte Kombinationen im ThemeJS2-Profil am Element einbinden. Instanzklassen für Ausnahmen reservieren. Basis → Elementstil → Profil → lokale Ausnahme. Werte über CSS-Variablen im externen Sass am Ziel setzen. Nur Abweichungen deklarieren, verschachtelte Selektoren und redundante Resets vermeiden. Im Inspektor Herkunft und Rückfall nach Entfernen des Overrides prüfen. Siehe `docs/modifier-naming.md`.
