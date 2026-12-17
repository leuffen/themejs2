# Gemeinsame Theme-Architektur

ThemeJS2 veröffentlicht genau ein Sass-Mixin `theme()` über `index.scss`.
`theme/index.scss` registriert sämtliche Styles. Der TypeScript-Entry
registriert weiterhin die Web Components; Sass ersetzt keine Komponenten.

## Einbindung

```scss
@use "@leuffen/themejs2" as themejs;

:where(:root) {
  @include themejs.theme();
}
```

Der `:where(...)`-Scope hat Spezifität 0. Drei optionale Klassen am selben
Body wählen unabhängige Profile:

```html
<body class="variant-default color-mueller font-dommer">
```

Jekyll: `body_class: "variant-default color-mueller font-dommer"`.
Der gemeinsame Entry erzeugt den Runtime Token Tree im Root Scope und
an aktiven Profile Scopes. Derived Tokens und Typography reagieren auf
die dort kombinierten Input Tokens.

## Zuständigkeiten

| Ablage | Verantwortung |
| --- | --- |
| `theme/elements/<tag>/_style-*.scss` | Funktionale Komposition einschließlich Parts, Slots, responsiver Regeln und Modifier |
| `theme/elements/id_<id>/_style-*.scss` | Begründete feste Frame-Bereiche, etwa `#header` und `#footer` |
| `theme/variants/_variant-*.scss` | Layout, Element-Pairings, Form, Größen, Ausrichtung, Positionen, Abstände |
| `theme/colors/_color-*.scss` | Ausschließlich Color Values und semantische Color Tokens |
| `theme/fonts/_font-*.scss` | Ausschließlich Font Family, Font Size, Font Weight, Line Height und weitere Typography |
| `theme/misc/<name>/_*.scss` | Verbleibende wiederverwendbare Content-Muster und dokumentierte Ausnahmen |

Style-Dateien exportieren ein `style-<name>()`-Mixin, das den passenden
Element-Selektor registriert. Ein CSS-Entry im Elementverzeichnis bindet
seine Mixins ein. `theme/index.scss` lädt diese Entries und Misc-Partials
mit `meta.load-css` im passenden Layer; reine Mixin-Dateien werden mit
`@use` und `@include` aufgerufen. Der Root-Entry exportiert ausschließlich
`theme()`.

Zu jedem Style gehört eine benachbarte `.usage.md`. Ihr Front Matter
enthält nur `description`. NTL und im Content nutzbare Elemente beginnen
mit Markdown und Kramdown-Attributen für `tj-content-pane`; reine
Frame-Elemente verwenden HTML. Die Sidecars liegen außerhalb der Demo.

## Komposition und visuelle Werte

Pro Element gilt höchstens eine `style-*`-Klasse. Ohne expliziten Style
wählen NTL/NTE automatisch `style-default`. Funktionsunterschiede werden
durch ihren Namen erkennbar, beispielsweise `style-testimonial`,
`style-pricing`, `style-form` oder `style-hero`. Eng verwandte Darstellungen
teilen sich einen Style und dessen dokumentierte Modifier.

```markdown
## Erfahrungen
{: layout="ntl-2col.style-testimonial.testimonial-portrait" }

> Eine verständliche Beratung hat mir sehr geholfen.

Anna Beispiel

![Porträt](/assets/human.svg)
{: .aside }
```

`variant-*` ändert Darstellung und Zusammenspiel der Elemente, einschließlich
visueller Positions-, Reihenfolge- und Größenänderungen; die funktionale API
und der Content-Vertrag bleiben bestehen. Farbpalette und Typografie werden
nur durch `color-*` bzw. `font-*` definiert. Variants nutzen semantische Tokens.
`variant-default` übernimmt Müller; `color-default` und `font-default` sind
leer und verwenden die Nextrap Defaults. Alle drei Profile Axes sind optional.
Es gibt kein paralleles `--theme-*`-Token-System.

## Cascade

Der Entry deklariert vor der ersten CSS- oder Font-Ausgabe:

```scss
@layer reset, schemes, themes, website;
@layer themes {
  @layer tokens, base, typography, elements, components, patterns, utilities,
    variants, colors, fonts;
}
```

| Layer | Inhalt |
| --- | --- |
| `reset` | Nextrap Reset |
| `schemes` | Dokumentweites Light-/Dark-Schema |
| `themes.tokens` | Runtime-Ableitungen und Defaults |
| `themes.base`, `themes.typography` | Grunddarstellung, Fonts und Typografie |
| `themes.elements`, `themes.components` | Native Elemente, feste IDs und Web Components |
| `themes.patterns` | Misc und Content-Muster |
| `themes.utilities` | Nextrap Utilities |
| `themes.variants` | Layoutprofile |
| `themes.colors` | Color Profiles |
| `themes.fonts` | Font Profiles |
| `website` | Website-spezifische Anpassungen |

Der `website`-Layer hat bei normalen Deklarationen Vorrang.
`!important` kehrt die Layer-Reihenfolge um und ist kein Override-Konzept.
Die Basis verwendet semantische `--nt-*`-Variablen; Website-Anpassungen
setzen sie am gemeinsamen Scope-Element; ohne aktive Profiles am Root.

## Migration

Separate Theme-Entries, das alte `shared/` und `all.scss` sind entfernt.
Consumer verwenden den gemeinsamen Root-Entry. Alte Variant-Klassen
werden in drei unabhängige Profile aufgeteilt; `variant-mueller` wird zu
`variant-default color-mueller font-mueller`. Die weiteren Zuordnungen
stehen in [Setup und Migration](../skills/themejs2-development/references/setup-and-migration.md).

`website-default` übernimmt seine optionalen Navbar-Modifier aus
`navbar_classes` und die horizontalen Nav-Modifier aus `nav_classes`.
Ohne Werte bleiben `-default-dark` und `-default-overlay` deaktiviert.
Der Dommer-Scope aktiviert sie ausdrücklich. `show_navbar`, `show_title`
und `show_footer` bleiben für die Sichtbarkeit des Frames zuständig.

Historische Entwicklungsnotizen sind keine Nutzungsanleitung. Verbindlich
für weitere Änderungen sind `skills/themejs2-development/SKILL.md` und `skills/themejs2-development/references/framework/2_Theme.md`.

## Content Flow

`@nextrap/style-shared` definiert `content-flow()`, `section-flow()` und `slot-flow()` als gemeinsamen [Spacing Contract](https://github.com/nextrap/nextrap-monorepo/blob/refactor/content-flow/docs/content-flow.md). Die beiden Flow-Klassen werden einmal über `style-shared()` in `theme/index.scss` registriert. Das Pane besitzt den äußeren Section-Rhythmus; die Layouts besitzen ihre internen Text- und Layout-Gaps. Mobile Standardspalten verwenden den Text-Gap. Markdown-Beispiele benötigen keine manuellen vertikalen Margin-Utilities. Bewusst abweichende Kompositionen (z. B. Ribbon-Overlap oder Pricing) bleiben explizite Varianten.
