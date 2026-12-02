---
name: themejs2-usage
description: >
  Verbindlicher Usage-Skill für Websites auf Basis von @leuffen/themejs2,
  Nextrap und TrunkJS. Bei der Erstellung, Bearbeitung und Komposition von
  Websites, Markdown-Inhalten, Layouts, Komponenten und deren Styling-Optionen
  verwenden.
---

# ThemeJS2 Usage

## § 1 Grundlagen

ThemeJS2 ist die Basis statisch auslieferbarer Websites mit Jekyll, Markdown,
Kramdown, Nextrap und TrunkJS. Verwende vorhandene Komponenten, Layouts,
Styles, Utilities und CSS-Variablen vor eigenen Implementierungen.

- `variant-*`: übergreifendes Look and Feel.
- `style-*`: funktionale Darstellung eines Elements.
- Modifier: zusätzliche Optionen eines Element-Styles.
- Utilities: elementübergreifende Layout- und Styling-Klassen.
- `--nt-*`: semantische Design Tokens.

Prüfe APIs anhand der tatsächlich eingesetzten Paketversion und der
zugehörigen References.

## § 2 Website-Komposition

### § 2.1 Seitenaufbau

Erstelle Seiten bevorzugt aus semantischem Markdown und vorhandenen
NTL-Layouts. Verwende HTML nur, wenn Markdown, Kramdown-Attribute und
Content-Pane-Shortcuts nicht ausreichen. Wähle vorhandene Seitenlayouts,
Includes und Komponenten. Registriere bereits eingebundene Komponenten
nicht erneut.

### § 2.2 Content Pane

`tj-content-pane` erzeugt aus Überschriften einen Section-Tree.
Das `layout`-Attribut bestimmt das Layout der erzeugten Section.
Verwende bevorzugt implizite Heading-Ebenen, Kramdown-Attribute,
dokumentierte Slots und den vorhandenen Text-Block-Pre-Parser.
Setze Attribute unmittelbar unter den zugehörigen Markdown-Block.

### § 2.3 Hero und Inhaltsbereiche

Beginne neue Haupt- und Landingpages in der Regel mit einem `ntl-hero`.
Wähle anschließend passende Layouts entsprechend der Funktion des Abschnitts.

- `ntl-hero`: Seiteneinstieg und Hero.
- `ntl-2col`: zweispaltiger Content.
- `ntl-columns`: Spaltenlayouts.
- `ntl-card-row`: zusammengehörige Cards als Reihe.
- `ntl-card-grid`: rasterförmige Card-Anordnung.
- `ntl-footer`: Footer-Komposition.

Verwende NTE-Elemente für Inhalte und Interaktionen innerhalb der Layouts.
Beachte dokumentierte Slots, Optionen, Style-Klassen und Modifier.
Schließe neue Seiten bei geeignetem Seitentyp mit einer passenden CTA-Section
und einem tatsächlich verfügbaren Handlungsziel ab. Rechtsseiten sind davon
ausgenommen.

## § 3 Styling

### § 3.1 Base Styles und Utilities

Nutze zuerst die mitgelieferten Nextrap Base Styles, Element Styles,
Typography, Button Styles und Utilities. Verwende insbesondere vorhandene
Klassen für Abstände, Ausrichtung, Display, Flexbox, Größen und Typografie,
statt zusätzliche CSS-Regeln anzulegen.

### § 3.2 Element-Styles

Verwende höchstens eine `style-*`-Klasse pro Element. Lasse
`style-default` bei NTL und NTE weg, wenn der Default automatisch aktiviert
wird. Kombiniere Element-Styles ausschließlich mit dokumentierten Modifiern
und gemeinsamen Unterklassen.

### § 3.3 Responsive Design

Verwende in dieser Reihenfolge:

1. Vorhandene Utilities mit Breakpoint-Präfix.
2. Dokumentierte CSS-Variablen.
3. `style` und `style-{breakpoint}`.
4. Arbitrary Values für seltene Einzelfälle.

Nutze die Responsive-API von TrunkJS. Implementiere keine eigenen
Resize Listener oder Media Queries für bereits abgedecktes Verhalten.

### § 3.4 Variants

Wähle das Look and Feel über eine vorhandene `variant-*`-Klasse.
Beschränke individuelle visuelle Anpassungen auf vorhandene Design Tokens.
Für weitergehende SCSS-Änderungen gilt [Development](../themejs2-development/SKILL.md).

## § 4 Bestehende Websites bearbeiten

Lies Projektkontext, `.shiller.yml`, relevante Kontextdateien,
AGENTS.md und dateispezifische Rules vor der Bearbeitung.

Erhalte bei reinen Inhaltsänderungen die bestehende Struktur, Front Matter,
Layouts, Klassen, Slots, Includes und Metadaten. Schütze Kundendaten,
Kundenbilder, Formulare und Rechtstexte. Erfinde keine Leistungen, Personen,
Eigenschaften oder Linkziele.

Lade die zum Seitentyp passenden Rules und bei redaktionellen Aufgaben
die Content-References einschließlich der Fakten-, SEO- und gegebenenfalls
medizinischen Fachregeln.

## § 5 References

Lade vor der jeweiligen Verwendung die fachlich passende Reference:

| Aufgabe | Reference |
| --- | --- |
| Content Pane | [Markdown und Kramdown](references/content-pane-usage/guide.md), [Layout-Syntax](references/content-pane-layout/guide.md) |
| Responsive | [Responsive Content](references/trunkjs-responsive/guide.md), [API](references/trunkjs-responsive/references/responsive-api.md) |
| Base Styles und Tokens | [Base Styles](references/base-styles.md) |
| Utility-Klassen | [Utility-Klassen](references/utility-classes.md) |
| Native HTML-Element-Klassen | [Element-Klassen](references/element-classes.md) |
| Typography und Buttons | [Typography und Buttons](references/typography-and-buttons.md) |
| NTE-Komponenten | [NTE-Katalog](references/nte-elements.md) |
| NTL-Komponenten, Slots, Optionen, Styles, Modifier | [NTL-Katalog](references/ntl-elements.md) |
| Hero und Website-Komposition | [Hero und Komposition](references/hero-and-composition.md) |
| Website-Layouts, Navigation, Includes, Markdown-Vorlagen | [Website-Dateien](references/edit-site/guide.md) |
| Seitentypen und Bildregeln | [Seitenspezifische Regeln](references/page-specific-rules/guide.md) |
| Redaktion, SEO und Fachprofile | [Website-Content](references/generate-website-content/guide.md) |

Die References konkretisieren diese Regeln. Lade darin verlinkte Details
bei der jeweiligen Aufgabe. Fehlt eine Reference oder ein API-Detail,
prüfe die Originaldokumentation und die zugehörigen `.usage.md`-Dateien.

## § 6 Abschlussprüfung

Prüfe Syntax, Section-Tree, Slot-Zuordnung, Komponentenoptionen, Links,
Bildzuordnungen und responsives Verhalten. Vergleiche bei Änderungen
bestehender Seiten den Ausgangsstand mit dem Ergebnis und entferne
unbeauftragte Strukturänderungen. Benenne nicht durchführbare Prüfungen.
