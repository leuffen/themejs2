# § 2 Theme-Verzeichnis

Struktur und Grundregeln: [Development](../../SKILL.md#-3-theme-struktur).
Eine Theme-Basis, ein Public Entry. Element-Styles = Funktion; Variant =
Layout und Pairings; Color = Farbpalette; Font = Typografie;
Misc = begründete Restfälle.

## § 2.1 `theme/elements/`

### § 2.1.1 Aufnahmekriterien

Tag-Verzeichnis (HTML/NTE/NTL), `id_<id>` nur für feste Frame-Bereiche.
Kein BEM. Neuen Eintrag/Style durch konkretes, bisher nicht abgedecktes
Funktions-/Kompositionsbeispiel begründen. Farbvariation → Color.

### § 2.1.2 Struktur eines Elements

- `table/_style-open-hours.scss` → `<table class="style-open-hours">`.
- `_style-default.scss`: Default; NTE/NTL aktivieren ihn automatisch.
  Pro Instanz höchstens eine `style-*`-Klasse.
- `classes/`: gemeinsame, style-unabhängige Klassen; flach, auf Elternelement
  scoped, Präfix ohne Komponentenpräfix (`.hero-box`, `.hero-button-bar`).
  Über `<element>.scss` einbinden. Style-spezifische Regeln im Style belassen.
- Vorhandene Nextrap-Mixins und `--nt-*` nutzen. Direkte Werte nur ohne
  passende Variable/Mixin; Palette aus Color. Responsive: [§ 4.2.2](4_Libraries.md#-422-responsive).
- Jede SCSS-Datei mit gleichnamiger `.usage.md`; Front Matter nur
  `description`. Verwendung, Voraussetzungen, Modifier, Funktionsbeispiel.
  Separat ausgelesen, nicht Teil der Demo-Ausgabe.
  [Beispiel](references/2_Theme/_style-demonstration.usage.md).

### § 2.1.3 Benennung eines Elements

Funktional, kurz, Bindestriche; kein redundanter Elementname:
`table/_style-open-hours.scss` → `style-open-hours`.

### § 2.1.4 Modifier

Im selben Style-Mixin registrieren, über Element-Entry einbinden.
`<style-name>-<modifier>`: `open-hours-vertical`, `open-hours-horizontal`,
`open-hours-dark`. Allgemeiner Name (`dark`) nur dokumentierte Ausnahme.
Modifier am selben Element, keine zweite Style-Klasse.

```html
<table class="style-open-hours open-hours-dark"></table>
```

[SCSS-Beispiel](references/2_Theme/_style-demonstration.scss).

### § 2.1.5 Format der Usage-Beispiele

NTL/Content-Elemente: zuerst Kramdown/Content Pane mit Unterelementen;
Styles und Modifier im jeweils aussagekräftigen Beispiel zeigen.

```markdown
## Unsere Leistungen
{: layout="ntl-card-row" }

### Beratung

Wir klären gemeinsam, welche Optionen infrage kommen.

### Termin

Vereinbaren Sie einen Termin für das Erstgespräch.
```

HTML nur für zusätzlichen Anwendungsfall (Frame-Header, explizite
Tabellenzeilenüberschrift); reine HTML-Layout-Elemente: HTML genügt.
[Content Pane](4_Libraries.md#-421-content-pane).

## § 2.2 `theme/variants/`

`_variant-<name>.scss`, Mixin `variant-<name>`, Markup `variant-<name>`
am Body oder begrenzten Unterelement. Varianten definieren ausschließlich
Layout, Element-Pairings, Abstände, Größen, Form, Ausrichtung, Reihenfolge
und visuelle Positionsänderungen. Die funktionale Element-API, Slots und
der Content-Vertrag bleiben erhalten. Farbpaletten und globale Typografie
gehören nicht in Variants; semantische Farb-/Font-Tokens dürfen für die
Elementgestaltung verwendet, aber nicht mit Profilwerten überschrieben werden.

Zulässig:

| Scope | Regeln |
| --- | --- |
| Variant-Klasse selbst | ausschließlich CSS-Custom-Properties |
| Sibling Pairing | `+` direkt folgend, `~` bei späteren Geschwistern; z. B. `.variant-demonstration .style-cta + #footer` |
| Einzelne Elemente | gezielt gestalten, aus-/einblenden, z. B. Urlaubsmeldung vor Navbar ausblenden und ggf. im Content einsetzen; `show_*` für ganze Frame-Bereiche bleibt gültig |

Selektoren auf Betroffene begrenzen; Default/andere Variants unverändert.

Variant-Selektoren adressieren grundsätzlich Elementtypen,
Element-Styles, dokumentierte Modifier oder strukturelle
Element-Pairings. Sie dürfen niemals von veränderbaren
Inhalten abhängig sein, insbesondere von Überschriften,
daraus generierten IDs oder kundenspezifischen Content-Klassen.
Variants müssen unabhängig vom konkreten Content und
Kundenprojekt wiederverwendbar bleiben. Feste Frame-IDs wie
`#header`, `#navbar` und `#footer` sind zulässig.

Funktionale Styles nach Elements. Vorhandene Nextrap `--nt-*` verwenden;
keine neue Token-Skala. Neue `--theme-*` nur mit Entwicklerfreigabe.
`variant-default` enthält die verallgemeinerte bisherige Müller-Gestaltung;
ohne Variant gilt die gemeinsame Element-Basis. Raven und Dommer bleiben
eigene Profile; Osman, ePraxis und Unify sind getrennte Bestandsprofile.
[Variant-Beispiel](references/2_Theme/_variant-demonstration.scss).

### § 2.2.1 `theme/colors/`

`_color-<name>.scss`, Mixin `color-<name>()`, Klasse `color-<name>`.
Ausschließlich Farbwerte und semantische Farbrollen: Marken-, Status-,
Text-, Link-, Focus-, Border- und Surface-Farben einschließlich
farblicher Zustände. Keine Schrift-, Layout-, Größen-, Positions- oder
Abstandsänderungen. Vorhandene Nextrap-Farb-Tokens bevorzugen; dokumentierte
Komponenten-Farbrollen sind zulässig. Keine eigene Farbskala.
`color-default` ist leer und übernimmt Nextrap-Standardfarben. Profile:
Müller, Raven, Dommer; zusätzlich Osman, ePraxis, Unify (Bestand).
`data-nt-scheme` für Light/Dark bleibt unabhängig.

### § 2.2.2 `theme/fonts/`

`_font-<name>.scss`, Mixin `font-<name>()`, Klasse `font-<name>`.
Ausschließlich Typografie: Body-/Heading-Familien, Schriftgrößen,
Schriftgewichte, Zeilenhöhen, Schriftmetriken und typografische Anpassungen.
Elementbezogene Selektoren nur für reine Typografie und ohne Abhängigkeit
von Content oder einer bestimmten Variant. Keine Farben, Layouts,
Element-Abstände oder Positionen. Schriftdateien einmal zentral laden.
`font-default` ist leer und übernimmt Nextrap-Standardtypografie.
Profile: Müller, Raven, Dommer; zusätzlich Osman, ePraxis, Unify (Bestand).

### § 2.2.3 Kombination und Scope

Je Achse höchstens eine Klasse, alle gewählten Klassen am selben Träger:

```html
<body class="variant-default color-mueller font-dommer">
```

Jede Achse ist optional. Ohne Color/Font bzw. mit deren leeren Defaults
gelten die Standardwerte des Trägers. Ein aktives Profil materialisiert
den Nextrap-Runtime-Tokenbaum am Träger; abgeleitete Tokens reagieren auf
die dort kombinierten Eingaben. Ein begrenzter Unterelement-Scope startet
eine eigene Basis; alle dort gewünschten Profile gemeinsam setzen.
Globale individuelle Tokens ohne aktive Profile am Root, sonst am
gemeinsamen Profilträger im Layer `website` überschreiben.
[Customized Variant](../product/guide.md#-5-customized-variant).

## § 2.3 `theme/index.scss`

### § 2.3.1 Theme-Mixin und Layer

Ein `theme()`, keine separaten Kunden-Entries/-Mixins. SCSS registriert
Styles; TypeScript registriert Web Components. Layer vor CSS-Ausgabe:

```scss
@layer reset, schemes, themes, website;
@layer themes {
  @layer tokens, base, typography, elements, components, patterns, utilities,
    variants, colors, fonts;
}
```

| Layer | Inhalt |
| --- | --- |
| reset | Nextrap Reset |
| schemes | globale Scheme-Selektoren |
| themes.tokens | Defaults, Runtime-Ableitungen |
| themes.base / typography | Basis, Typography |
| themes.elements / components | HTML-Defaults, NTE/NTL |
| themes.patterns | zusätzliche Klassen, Misc |
| themes.utilities | Nextrap Utilities |
| themes.variants | Layout, Form, Pairings |
| themes.colors | Farbprofile |
| themes.fonts | Typografieprofile |
| website | User Base Styles, Customized Variant, Overrides |

Normale Deklarationen: Priorität links → rechts. `!important` kehrt sie um;
kein Override-Konzept. Aufruf-Scope `:where(:root)` o. ä. (Spezifität 0).
`:host` nur Shadow DOM. Layer ≠ Spezifität. Profil-Klassen/Tokens statt
separater Imports. Jedes Profil-Mixin aus seinem Verzeichnis zentral
registrieren; aktive Profilträger im Runtime-Scope berücksichtigen.

### § 2.3.2 Partials mit `meta.load-css` laden

```scss
@use "sass:meta";

@mixin theme() {
  @layer themes.patterns {
    @include meta.load-css("./misc/dommer/custom");
  }
}
```

CSS-ausgebende Partials im passenden Layer laden; Beispiel setzt
`theme/misc/dommer/_custom.scss` voraus. `meta.load-css` exportiert keine
Sass-Members, ruft keine Mixins auf. Mixin-Dateien: `@use` + `@include`,
öffentliche Mixins `@forward`. Zentrale/Element-Entries steuern Laden;
Layer steuern Priorität. Kein CSS-`@import`, keine gegenseitigen Imports.
[Produkt-Layer](../product/guide.md#-6-layer-und-einbindung).

### § 2.3.3 Ein gemeinsamer Export

Root-`index.scss` forwarded ausschließlich `theme()` aus `theme/index.scss`.
Consumer importieren keine individuellen Theme-Dateien (`theme/osman.scss`,
`theme/shared.scss`). Alt-Styles nach Elements/Variants/Colors/Fonts/Misc migrieren,
alte Entries und Consumer-Imports entfernen. Misc-Unterverzeichnisse
ohne eigene Exports. [Libraries](4_Libraries.md); Public API in Usage.

## § 2.4 `theme/misc/`

`misc/<style-name>/` für nicht zuordenbare/neue/vorläufige Sonder-Styles,
z. B. `dommer/`. Nextrap zuerst. CSS-Entries über `theme/index.scss`
in `themes.patterns`; kein direktes Laden in Demo-Entries oder lose
Regeln im zentralen Mixin. Zweck/Ausnahme am Block dokumentieren; bei
erfüllten Kriterien nach Elements/Variants verschieben. Token-, Scope-,
Komponentenverträge bleiben gültig.
