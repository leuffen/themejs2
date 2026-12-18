# Theme File Contract

Lies diese Reference vor dem Erstellen oder Bearbeiten von Theme-SCSS. Sie definiert Repository-Invarianten; Design-spezifische Entscheidungen bleiben im Theme-Workflow.

## Theme-Struktur

Verbindliche Struktur und Zuständigkeiten:
[Development § 2](../../../../skills/themejs2-development/references/framework/2_Theme.md).

```text
theme/index.scss
theme/elements/<element>/
theme/variants/_variant-<name>.scss
theme/colors/_color-<name>.scss
theme/fonts/_font-<name>.scss
theme/misc/<name>/
```

- Genau ein öffentliches `theme()`-Mixin; interne Profil-Mixins zentral registrieren.
- Variant, Color und Font unabhängig am selben Scope-Element wählen; keine getrennten
  Kunden-Entries oder übergreifenden Profil-Overrides.
- Component-, Variant- und Content-Flow-Deklarationen in zuständigen Partials.
- Scope und Runtime-Ableitungen nach Development § 2.2.3; Farb- und Font-Defaults
  bleiben leer.

## Content Flow und Section-Rhythmus

- Nutze den [Pane-Style](../../../../theme/elements/tj-content-pane/_style-default.scss)
  mit `@nextrap/style-flow`. `section-flow()` steuert den äußeren Rhythmus,
  `content-flow()` den Inhalt. Keine zweite globale Abstandsregel.
- Default-Section-Abstände dürfen im Demo- oder Seiten-Markup keine `py-*`, `my-*`, `mt-*` oder vergleichbare Utility erfordern. Utilities bleiben ausdrücklich abweichenden Einzelinstanzen vorbehalten.
- Verschachtelte Layouts erhalten durch den globalen Content Flow keinen weiteren Section-Abstand. Eigene Hero-, Ribbon- oder vergleichbare Kompositionen dürfen im Theme gezielt vom Default-Rhythmus abweichen.
- Der Content Flow steuert den Abstand zwischen Inhaltsbereichen. Component-Styles steuern interne Parts, Slot-Gaps und variant-spezifisches Padding, aber keine Außenabstände zu unabhängigen Layout-Geschwistern.

## Variants, Selector und Classes

- Lege je Style File nur eine Class, einen Modifier oder ein Child Pairing ab; der Dateiname muss den Selector erkennen lassen.
- Lege jedes `style-*`, `with-*` und jeden einfachen Modifier wie `is-reversed` in einer eigenen Datei ab.
- Folge [Klassen und Sass-Mixins](../../../../docs/modifier-naming.md).
  Höchstens ein `style-*` je Element. Den automatischen Default im Markup
  weglassen. `variant-*`, `color-*` und `font-*` am gemeinsamen Scope setzen.
- `with-*`-Modifier müssen mit `style-default` kombinierbar bleiben.
- Setze visuelle Default-Deklarationen niemals auf einen bloßen NTL-Selector; verwende `.style-default`.
- Klassifiziere eine Class, bevor du sie ergänzt:
  - Component Structure, Part, Slot, State, Modifier oder gebundenes Child Pairing an `ntl-*`/`nte-*` → `elements/**`;
  - wiederverwendbare semantische Darstellung im Light DOM, z. B. ein Listenmuster wie `hero-specialties` → `theme/elements/<element>/classes/`;
  - Utility-ähnliches Verhalten → vorhandene Utility verwenden oder gemeinsame Utility-Änderung vorschlagen; nicht in einer Element-Datei definieren.
- Reine Theme-Klassen in `theme/elements/<element>/classes/` beschreiben das Content-Muster selbst statt einer Komponenten-Variante und sollen mit Standard-Markdown wie `ul`/`li`, Überschriften, Absätzen, Links oder Bildern funktionieren.
- Verwende keine kunden-, personen-, seiten- oder Demo-spezifischen Namen.
- Überschreibe keine bloßen `p`, `a`, Überschriften, Listen, Bilder, `.btn` oder andere Utilities. Ein Kramdown-Child mit allgemeiner Class darf über ein Theme-gebundenes Parent/Child Pairing oder eine wiederverwendbare semantische Class gestylt werden.
- Nutze vorhandene Utilities oder `--nt-*`-Variablen für Farbe und bewusst lokale Spacing-Ausnahmen auf Markup-Ebene; bette keine einmaligen Designwerte ein.
- Füge Autoren-Content niemals über CSS `content` ein.
- Ergänze bei einer Default-Komponente kein `padding-top`, außer es wird ausdrücklich verlangt.

Lies [element-child-structure.md](element-child-structure.md) für Entry Files, Parent/Child Placement und Mode-Reihenfolge.

## Vor dem Styling prüfen

- Lies `.ai-usage-info.md`, Beispiele, Public Mixins, Parts, Slots und States der relevanten Komponente, bevor du ihre Theme-Styles änderst.
- Würde die Verbesserung eines Shared Mixins mehr als fünf Zeilen Theme-CSS ersetzen, halte an und schlage die allgemeine Mixin-Änderung vor, bevor du einen Workaround schreibst.
- Umgehe keine fehlenden Shadow-DOM-Parts oder Slots; fordere die gemeinsame API-Änderung über den Komponentenplan-Workflow an.

## Responsive-Vertrag

- Ergänze keine Media Queries.
- Bevorzuge Lösungen ohne breakpoint-spezifische Zusatzklassen.
- Braucht eine eigene Theme-Klasse im Light DOM dennoch ein responsives Verhalten, aktiviere es über die vorhandene responsive Klassenlogik im Markup, z. B. `hero-specialties xl:is-desktop`. Die Baseline bleibt in der semantischen Theme-Klasse; die responsive Klasse schaltet nur den zusätzlichen Zustand.
- NTL-Komponenten stellen `mode="mobile|tablet|desktop"` bereit; setze Mode Rules auf die Komponente, der dieses Attribut gehört.
- Verwende die responsive Klassenlogik nicht, um die interne Breakpoint-Logik von `ntl-*`-Elementen nachzubauen oder zu überschreiben.
- Children erhalten `mode` nicht automatisch. Adressiere das Child in einer Card Row ausgehend von `ntl-card-row[mode="..."]`, nicht über `nte-card[mode="..."]`.
- Ordne Deklarationen als allgemein, Mobile, Tablet, Desktop an und lasse ungenutzte Modes weg.
- Prüfe `--breakpoint` und unterstützte Modi im jeweiligen Package.
- Verwende `--nt-container-width` für den Content Container statt eines eigenen Width Systems.

## Bilder und Icons

- Halte die Bildauswahl im Content; verwende [placeholder-images.md](placeholder-images.md), wenn kein Bild geliefert wurde.
- Verwende zuerst die Image API der Komponente. Nutze andernfalls `object-fit: cover` und bei Bedarf `aspect-ratio`.
- Ersetze fehlende Logos oder Icons aus der Referenz durch neutrale Platzhalter, sofern der User keine Assets liefert.
- Bootstrap Icons dürfen nicht spezifizierte Custom Icons ersetzen. Bilde ein eigenes Icon Set nur auf ausdrücklichen Auftrag nach.

## Visuelle Prüfung

- Beachte [Development § 7.1](../../../../skills/themejs2-development/references/framework/7_Repository-Entwicklung.md) für Browserless und Screenshot-Freigaben.
- Prüfe sowohl die gerenderte Seite als auch ihre Autoren-/HTML-Struktur, bevor du entscheidest, dass CSS allein genügt.
- Vergleiche Hierarchie, Rhythmus, Palette, Typography, Flächen, responsive Komposition und Robustheit bei veränderten Textlängen, Bildern und Elementanzahlen.
- Ignoriere Navbar, Footer und Tools, die nur zur Developer Preview gehören.
- Prüfe das Ergebnis nach der Implementierung. Bleibt eine wesentliche Abweichung von der Referenz, beschreibe sie und frage, ob sie akzeptiert oder der Scope erweitert werden soll.
