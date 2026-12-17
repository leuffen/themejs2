# ThemeJS2 mit einer Variant umschalten

| Datum | Benutzername | Kurzbeschreibung |
|---|---|---|
| 2026-12-17 | dermatthes | §§ 1–8: Proposal angelegt |
| 2026-12-17 | dermatthes | § 7.1, § 8: Bildformat der Reihe und lokale Ausnahmen ergänzt |
| 2026-12-17 | dermatthes | § 4.1: Klassenmigration, verbleibende Styles und Modifier je Element ergänzt |

## § 1 Was ein Wechsel leisten soll

Wer heute Raven auf Dommer umstellt, muss die Startseite nachbearbeiten.
[Raven](../docs/themes/raven/index.md) setzt siebenmal `default-open`, davon fünfmal
mit `surface-white`. [Dommer](../docs/themes/dommer/index.md) bindet den Hero über
`style-dommer` und den Footer über `layout_override.footer: raven`. Ein Wechsel am
Body erreicht diese Entscheidungen nur teilweise. Das Dommer-Mixin ist leer.

**Ziel** ist ein Durchlauf Default → Dommer → Raven → Default auf derselben Seite.
Hero, Karten, Zweispalter und Footer ändern ihre Gestaltung gemeinsam. Texte,
Links, Slots, gewählte Palette, Schrift und bewusste lokale Einstellungen bleiben
erhalten. Ohne lokalen Override gilt die gerade aktive Variant.

Die bisherigen Klassen lassen sich pro Seite weiter pflegen. Das erhält jede
Sonderform, bindet aber jeden Wechsel an Markdown und Includes. Ein Austausch
ganzer Layouts würde auch Inhalte und Slots betreffen. Empfehlung für kompatible
Elemente ist deshalb ein gemeinsamer Default mit Profilvorgaben. Eigene
Kompositionen bleiben dort, wo die Seite andere Inhalte oder Abläufe braucht.

## § 2 Welche Ebene entscheidet

Ergänzung zum [Baukasten, § 1](2026-11-26-gemeinsame-komponentenstile.md)
und zu [Theme, §§ 2.1–2.3](../skills/themejs2-development/references/framework/2_Theme.md).
Die sechs Einträge im [Switcher](../docs/_layouts/20_body.html) reichen aus.

| Ebene | Entscheidung | Beispiel |
|---|---|---|
| Nextrap | Slots, Parts, responsives Verhalten, Flow | Container und Zwölfspaltenraster |
| ThemeJS2 Element | gemeinsame Komposition, einmal je Element | `ntl-2col` erhält automatisch `style-default` |
| `variant-*` | Form, Abstände, Anordnung, Kombination benachbarter Elemente | Hero und anschließendes Band schließen bündig an |
| `color-*`, `font-*`, Scheme | unabhängige Farb- und Schriftrollen | Raven-Layout mit Müller-Palette in Dark |
| Instanz | bewusste Abweichung | `reverse-desktop`, `default-framed`, `--cols: 5` |

**Kaskade.** In [theme/index.scss](../theme/index.scss) folgen Variants auf
Elements. Eine direkte Regel im späteren Layer überstimmt auch spezifischere
Modifier. Deshalb Profilwerte vererben und am Element als Fallback lesen.
Die Instanz setzt die tatsächlich verbrauchte Property. Direkte Profilregeln
auf Parts nur für Pairings ohne konkurrierende Option oder mit explizitem
Ausschluss der Modifier. Kein zweiter Theme-Entry.

Beispiel für den Rahmen im bestehenden Default-Mixin, schematisch gekürzt
(Profilwerte am Scope, Modifier am Host, Ausgabe am Nextrap-Wrapper).

```scss
.variant-raven {
  --nt-standard-surface-border: 0;
}

ntl-2col.style-default {
  --border: var(--nt-standard-surface-border, 0);

  &.default-framed { --border: var(--nt-border-width) solid var(--nt-border); }
  &.default-open   { --border: 0; }
}
```

Der Scope-Wert betrifft auch Cards. Soll nur der Zweispalter offen sein,
die Regel auf dessen Default begrenzen und explizite Modifier aussparen.
Den globalen Wert nicht für diese Ausnahme ändern. Für Hintergrund und Schatten
gilt dieselbe Rangfolge. Ein späteres festes `background` am Part würde die
Einstellung wirkungslos machen.

## § 3 Profile am selben Inhalt

Vorschlag für die [sechs Profile](../theme/variants). Die Breiten stammen aus
dem Bestand. Die Gestaltung in den beiden rechten Spalten ist das Zielbild.

| Variant | Container-Maximum heute | Hero und Band | Zweispalter, Cards und Frame |
|---|---|---|---|
| Default / Müller / Medic | 1120px | breite Glasbox, Band bündig | gerahmte Einzelflächen, kompakter Footer |
| Dommer | Basis | schmalere, seitlich eingerückte Box auf Primärfläche | kompakte Abstände, klare Kontur, Kontaktspalten |
| Raven | 1280px | linksbündige Texte, scharfe Kanten, kontrastierendes Band | offene Textabschnitte, dezente Trenner, mehrspaltiger Footer |
| Osman | 1320px | ruhige Bildfläche, kompakte Box | größere Rundung, getönte Trennung bei Text/Text |
| ePraxis | 1320px | zentrierter Einstieg | große Radien, großzügige Abschnittsabstände |
| Leuffen | 1140px | großzügiger Einstieg mit Platz für Aktionen | größere vertikale Abstände, getrennte Linkgruppen |

Als ersten Vergleich [Müller](../docs/themes/mueller/index.md) verwenden.
Nur `variant-default` durch `variant-raven` ersetzen. Die Box bleibt am Bild,
das Band erhält die Raven-Fläche, normale Textblöcke öffnen sich und der Footer
ordnet vorhandene Gruppen neu. Eine explizit gerahmte Kontaktbox bleibt gerahmt.
Ein Porträt im Aside oder ein Formular entsteht nur durch entsprechenden Content.

## § 4 Klassen anhand der Demos reduzieren

| Bestand in `docs/themes/` | Ziel im Markup | Entscheidung |
|---|---|---|
| Müller `ntl-hero`, Medic `.default-box-overlay` | unverändert | Gemeinsame `.hero-box`. Overlay ist eine lokale Verhaltensoption. |
| Dommer `.style-dommer.dommer-home` mit `.box.-lg:w-100` | `ntl-hero` mit `.hero-box` | Einzug, Breite, Fläche ins Profil. Mobile Breite zentral lösen. |
| Dommer [Leistungen](../docs/themes/dommer/leistungen.md) `.dommer-inner` | neuer Modifier `.default-compact` | Kurzer Unterseiteneinstieg unabhängig vom Profil. Überlappung getrennt prüfen. |
| Osman `.style-image-text` mit `.box` | Standardfall wie Müller | Glas über Profil, `image-text-compact` auf denselben Compact-Modifier abbilden. `image-text-overlap` erst bei identischem Bildausschnitt und Umbruch ablösen. |
| ePraxis `.style-editorial`, Leuffen `.style-campaign` | vorerst behalten | Slider im Footer-Slot mit Überhang bzw. Copy und Formular benötigen eigene Anordnung. |
| Raven `ntl-2col.style-hero` | behalten | Porträt im Aside und Text im Main. Kein automatischer Umbau in einen Hintergrund-Slot. |
| Raven `.surface-white.default-open` | für normale Abschnitte beide weglassen | Offenheit aus Raven. Akzentabschnitte und explizit offene Ausnahmen erhalten. |
| `ntl-2col.style-card` | Kandidat für `.default-featured` | Erst nach Abgleich von Verlauf, Textkontrast, CTA und mobilem Padding zusammenführen. |
| `ntl-2col.style-feature`, `.style-form`, `.style-testimonial` | getrennt prüfen | Nur reine Flächenunterschiede zusammenführen. Formfelder, Medien und Zitat benötigen ihre jeweiligen Regeln. |
| Müller, Medic, Osman, Raven `ntl-card-row.style-ribbon` | ein Band behalten | Trenner, randlose Cards und kompakte Überschriften gemeinsam. `ribbon-dark` als Raven-Vorgabe entfallen lassen, als lokale Option erhalten. |
| `default-content-only` und `ribbon-content-only` | gemeinsames Verhalten für Row-Header und -Footer | Nur Default entfernt zusätzlich Card-Rahmen. Diesen Effekt separat migrieren. |
| `.style-pricing`, `.style-stories`, `.style-timeline` | vorerst behalten | Hervorgehobene Karten und horizontaler Verlauf müssen auch nach Profilwechsel funktionieren. |

Die [Einzelkarte](../theme/elements/nte-card/_style-default.scss) und die
[Default-Reihe](../theme/elements/ntl-card-row/_style-default.scss) setzen
Padding, Gap, Fläche, Rahmen und Radius fast identisch. Einen gemeinsamen
SCSS-Baustein für diese Parameter verwenden. Bildformat, Bleed, gleiche Höhe
und Footer-Ausrichtung bleiben am direkten Row-Kind. `style-parent` erhalten.
Die Reihe selbst bleibt transparent und rahmenlos, solange die Cards den
Rahmen tragen. So entsteht auch außerhalb von `variant-default` kein Doppelrand.

### § 4.1 Klassenübersicht für den Styler [neu]

```text
ENTFÄLLT NACH MIGRATION                      ERSATZ
ntl-hero
  style-dommer dommer-home                  → style-default unter variant-dommer
  style-dommer dommer-inner                 → style-default default-compact unter variant-dommer
  .box.-lg:w-100 (Dommer)                   → .hero-box
  style-image-text + .box (Osman Standard)  → style-default + .hero-box unter variant-osman
.topbar
  :has(… ntl-hero.style-dommer:first-child) → Pairing mit style-default unter variant-dommer

NUR AUS DEM DEMO-MARKUP ENTFERNEN           KLASSE BLEIBT VERFÜGBAR
ntl-2col
  surface-white default-open (Raven)        → Profilvorgabe für normale Abschnitte
  surface-white default-open (Kontakt)      → default-framed
ntl-card-row
  ribbon-dark (Raven)                       → Profilvorgabe für style-ribbon

NUR EINE SCHREIBWEISE IM STYLER             NEXTRAP-ALIASE BLEIBEN KOMPATIBEL
ntl-2col
  with-reverse                              → reverse
  with-desktop-reverse desktop-reverse      → reverse-desktop
  with-mobile-reverse mobile-reverse        → reverse-mobile
  with-breakout-start / with-breakout-end   → breakout-start / breakout-end
  with-justify                              → with-justify-center
nte-card
  img-fullsize / img-overlay                → with-image-fullsize / with-image-overlay

ERST NACH VERGLEICH ABLÖSEN                 BIS DAHIN BEHALTEN
ntl-hero
  image-text-glass                          → Glas über Profil und .hero-box
  image-text-overlap + image-text-compact   → Überlappung prüfen, dann default-compact
  style-image-text                          → erst nach Migration aller drei Modifier
ntl-2col
  style-card                                → default-featured, falls CTA und Verlauf gleichwertig
ntl-card-row
  align-buttons                             → erst nach Prüfung der Button-Ausrichtung

ZIELAUSWAHL                                 MODIFIER (+ neu, / Alternativen, — keine eigenen)
body
  variant-default / variant-dommer / variant-raven / variant-osman / variant-epraxis / variant-leuffen

ntl-hero
  style-default                             default-box-overlay  +default-compact
  style-image-text                          image-text-glass  image-text-overlap
    nur mit image-text-overlap              image-text-compact
  style-editorial                           —
  style-campaign                            —
.hero-button-bar
  ohne style-*                              desktop (z. B. xl:desktop)

ntl-2col
  alle Styles · Reihenfolge                 reverse / reverse-desktop / reverse-mobile
  alle Styles · Ausbruch                    breakout-start / breakout-end
  alle Styles · Ausrichtung                 with-justify-top / with-justify-center / with-justify-bottom
  alle Styles · Position                    with-main-sticky-top
  style-default                             default-open / default-framed / default-featured / default-primary
    zusätzlich bei Auto-Bild                default-text-first
  style-card                                —
  style-cta                                 —
  style-faq                                 —
  style-feature                             surface-secondary
  style-feature-grid                        —
  style-form                                —
  style-hero                                —
  style-logo-cloud                          —
  style-saas-hero                           —
  style-step                                —
  style-subpage-lead                        —
  style-subscribe                           —
  style-testimonial                         testimonial-portrait
  style-video                               —

ntl-card-row
  alle Styles                               with-horizontal-flow
  außer style-footer                        footer-separators
  style-default                             default-content-only  default-separated  default-featured
  style-ribbon                              ribbon-dark  ribbon-content-only  ribbon-overlap
  style-footer                              — (Inhaltsband, Trenner bereits aktiv)
  style-feature-list                        —
  style-metrics                             metrics-dark
  style-pricing                             —
  style-stories                             —
  style-testimonial                         testimonial-dark  testimonial-list
  style-timeline                            —
  style-tool-gallery                        —
  Bildformat Default / Ribbon               --card-image-aspect-ratio (Variable, § 7.1)

nte-card
  style-default                             — (Einzelkarte)
  style-parent                              — (automatisch, kein Umschalter)
  beide · Bild                              with-image-fullsize  with-image-overlay
  beide · Randlos                           with-image-bleed  with-header-bleed  with-content-bleed  with-footer-bleed
  direkt in ntl-card-row                    highlight
  direkt in style-default der Row           aside
  direkt in style-pricing / style-stories    is-featured

ntl-card-grid
  style-default                             —
ntl-columns
  style-default                             —
ntl-image-gallery
  alle Styles                               with-zoom  with-motion  with-grayscale  with-lightbox
  style-default                             —
  style-masonry                             —
  style-bento                               —
  style-justified                           —

#header
  style-default                             —
nte-navbar
  alle Styles                               with-shadow  with-shadow-on-scroll  with-transparent-at-top  with-overlay-at-top
  style-default                             default-sticky  default-border  default-dark  default-overlay
  style-business                            —
nte-nav
  style-default                             nav-horizontal / nav-vertical  default-dark  default-compact
nte-offcanvas
  style-default                             default-full-width
#footer
  style-default                             +default-compact (Profil sonst automatisch)
  +style-raven                              — (lokal fixiert)
.leuffen-footer
  style-light                               —
  style-dark                                —

nte-accordion
  style-default                             details-end  marker-plus  marker-start
  style-faq                                 details-end (Plus und Start bereits aktiv)
  style-process                             details-end  marker-plus  marker-start
nte-accordion-item
  style-summary-end                         —
nte-consent-blocker
  style-default                             —
nte-input
  style-default                             hoverlabel
nte-download
  style-default                             —
  style-card                                —
  style-preview                             —
  style-featured                            —
nte-downloads
  style-default                             —
  style-cards                               —
  style-preview                             —
  style-featured                            —
nte-slider
  style-editorial                           —
leuffen-announcements
  style-default                             —
  style-banner                              —
  style-single-line                         —
  style-full-output-box                     —
tj-content-pane
  style-default                             —
table
  style-default                             —
  style-open-hours                          open-hours-compact  open-hours-dividers
  style-timeline                            timeline-horizontal
ul
  style-default                             —
  style-specialties                         specialties-horizontal
```

## § 5 Drei konkrete Fehlerbilder

### § 5.1 Hero im mobilen Flow

[Default](../theme/elements/ntl-hero/_style-default.scss) setzt bei direkter
`.hero-box` mobil bereits Flex und einen statischen Hintergrund. Im
[Nextrap-Mixin](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-layout/ntl-hero/src/scss/_default-style.scss)
bleiben Viewport-Höhe, Wrapper-Offset und wachsender, zentrierter Content
relevant. [Die Box](../theme/elements/ntl-hero/classes/_hero-box.scss) behält
Glas, Blur und Schatten. Das erklärt mögliche Restflächen. Ein zweites
Hintergrundbild ist im untersuchten Default nicht belegt.

| Zustand | Bild | Wrapper und Box |
|---|---|---|
| Desktop oder mobil mit `default-box-overlay` | füllt den Root | Box darf den Root bei langen Texten vergrößern |
| Mobil ohne Overlay, direkte Box | nur im ersten Bereich, natürliche Höhe bzw. definierter Ausschnitt | Root und Content autohoch, kein Flex-Wachstum, kein Top-Offset, Box deckend im Container |
| Ohne Bild | kein leerer Bildbereich | Text startet am normalen Innenabstand |

Den mobilen Flow aus `_style-image-text.scss` mit Default teilen. Auf
`[mode="mobile"]:not(.default-box-overlay)` mit direkter Box begrenzen.
Bildabsatz ohne Margin, Bild als Block, Wrapper ohne Resthöhe. Auf der Box
Bild/Verlauf und Blur zurücksetzen. Nur das Box-Padding erzeugt den Innenrand.
Den Abstand zum nächsten Abschnitt regelt der Flow bzw. das Hero/Band-Pairing.
Für Tablet den tatsächlich aktiven Modus prüfen. Kein globaler Reset für
Editorial oder Campaign. Vor Umsetzung am gerenderten DOM Slot, direkte
Elternschaft, berechnete Höhe und Hintergrund von Root, Wrapper und Box prüfen.

### § 5.2 Mobile Kartenreihe

[Nextrap `ntl-card-row.scss`](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-layout/ntl-card-row/src/components/ntl-card-row/ntl-card-row.scss)
setzt am zentrierten `#container` zuerst `width: var(--container-width)`,
mobil dann `width: 100%`. Dadurch verliert die
[Theme-Vorgabe](../theme/elements/ntl-card-row/_style-default.scss)
`--container-width: var(--nt-container-width)` ihre Wirkung.

Vorschlag für Nextrap in einem eigenen Folgeschritt. Mobile Sonderbreite am
Container entfernen, verfügbare Breite mit `max-width: 100%` begrenzen.
Die gestapelten Kinder bleiben 100 % ihres Containers breit. Ein vollflächiges
Band färbt den Host. Bewusste Vollbreite über `--container-width: 100%`.
Bei horizontalem Flow bleiben Scrollen und Snap im begrenzten Container.
Vor Freigabe bestehende Vollbreiten-Nutzer und verschachtelte Reihen prüfen.
Eine zusätzliche `.container` um jede Reihe würde doppelte Gutter riskieren.

### § 5.3 Kontakt und Anfahrt

| Beispiel | Aktuelle Ursache bzw. Vorgabe | Ziel |
|---|---|---|
| [Müller](../docs/themes/mueller/kontakt.md) | `default-framed` erzwingt Rahmen und erhöhte Fläche | als Referenz behalten |
| [Raven](../docs/themes/raven/kontakt.md) und Startseite | `default-open` setzt `--border: 0` und Padding auf null | für Kontakt `surface-white.default-open` durch `default-framed` ersetzen |
| [Osman](../docs/themes/osman/index.md) und [allgemeiner Kontakt](../docs/misc/kontakt-anfahrt.md) | ohne Modifier hängt der Rahmen vom Profil ab, Fallback ist 0 | für die Kontaktgruppe explizit `default-framed` setzen |

Beispiel für Raven nach der Migration. Ausrichtung und Spalten bleiben lokal.

```markdown
## Kontakt & Anfahrt
{: .kicker-line layout="ntl-2col.with-justify-top.default-framed" data-kicker="Musterzentrum für Orthopädie" section-style="--cols: 5;" }
```

Ein Rahmen auf `::part(wrapper)` umfasst Text und Karte. Karte, Consent-Blocker
und geladener iframe dürfen keinen zweiten Außenrahmen hinzufügen.
`default-open`, `default-framed`, `default-featured` und `default-primary`
als Alternativen anbieten. Der leere Wert folgt dem Profil. Keine Selektoren
auf Überschrift, Seiten-ID oder Standort.

## § 6 Ein Footer mit wechselbarer Gestaltung

Alle drei [Includes](../docs/_includes/layout/footer) setzen heute
`#footer.style-default`. [Raven](../docs/_includes/layout/footer/raven.html)
ergänzt einen Style-Block, Inline-Farben und `style-xl`. Medic ordnet Adresse
und Navigation per Utilities an. Leuffen bringt CTA, Linkspalten und Social Links
mit eigenem [SCSS](../theme/misc/leuffen/_site-footer.scss) mit. Der
[Raven-Entwurf](../docs/design-templates/raven/webseiten-entwurf-raven/dr-tim-raven-webseite.html)
trennt die oberen Gruppen von einer Abschlussleiste.

1. [Layout](../docs/_layouts/default.html) behält `none`, `null` und die
   bisherigen Include-Namen als kompatible Eingänge. Gemeinsamen Footer einmal
   ausgeben. Die Includes liefern Standort, Navigation, optionale Kontakt-,
   CTA- und Social-Gruppen sowie die Abschlussleiste. Leere Gruppen entfallen.
   Bestehende Klassen, IDs, ARIA-Bezüge, Linkfilter und Demo-Root erhalten.
2. In [id_footer.scss](../theme/elements/id_footer/id_footer.scss)
   `_style-default.scss` und neu `_style-raven.scss` laden. Gemeinsame
   Containerbreite, Umbruch und Linkzustände einmal definieren. Raven erhält
   mobil gestapelte Gruppen, bei `xl:desktop` für drei Gruppen das bisherige
   Raster `1.2fr .8fr .8fr` und eine abgesetzte Abschlussleiste.
   Bei weniger Gruppen freie Spalten zusammenfallen lassen. Leuffens
   umfangreiche Navigation als eigene Struktur erhalten.
3. Das Raven-Mixin einmal für die gemeinsame Selektorliste
   `.variant-raven #footer.style-default, #footer.style-raven` ausgeben.
   Das Basis-Mixin liefert gemeinsame Regeln für beide Styles. Die übrigen Profile adressieren ausschließlich den Default. So folgt
   `style-default` dem Body und `style-raven` fixiert die lokale Ausnahme.
   Für den kompakten Footer unter Raven bei Bedarf `default-compact` am
   Footer zulassen und im Raven-Selector ausschließen. Immer nur ein Style.
4. Dommer nutzt heute Raven-Inhalte. Den mehrspaltigen Aufbau im Dommer-Profil
   mit demselben Mixin wählen. Der Switcher wechselt nur die Anordnung
   vorhandener Gruppen. Jekyll kann nach dem Build keine Links nachladen.
   `ntl-card-row.style-footer` ist ein Inhaltsband und bleibt separat.

Erst nach Vergleich die eingebetteten Regeln, `style-xl` und widersprechende
Layout-Utilities ablösen. Kundendaten bleiben in Liquid. Das Pairing der
letzten CTA mit dem Footer aus `_variant-default.scss` auch mit `tj-form`
prüfen. Abstand nur einmal setzen.

## § 7 Element-Styler nach tatsächlicher Wirkung

[Loader](../docs/_src/leuffen-tjs2.ts) und
[DiscoverElement](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-elements/nte-theme-switcher/src/components/nte-element-styler/nte-element-styler.ts)
weiterverwenden. Der statische Abgleich der SCSS-Imports mit den Style-Keys
ergibt 5/5 Hero, 15/15 Zweispalter, 10/10 Row, 1/1 Card und 2/2 Navbar.
Das prüft die Namen. Ob eine Option wirkt, entscheidet die aktive CSS-Regel.

| Definition in `theme/elements/` | Direkt anbieten | Bedingung oder Änderung |
|---|---|---|
| [Hero](../theme/elements/ntl-hero/ntl-hero.styler.ts) | Overlay, Höhe, Breite, Bildfläche | `--bg-color` färbt den Bildbereich. Min/Max im mobilen Flow ausblenden. Campaign setzt die Wrapperbreite selbst, Dommer überschreibt Root-Höhen. |
| [Box](../theme/elements/ntl-hero/classes/hero-box.styler.ts) | Fläche, Text, Rahmen, Radius, Schatten, Padding, Breite | `--nt-space-4/6` sind Clamp-Grenzen. Lokale Properties direkt an der Box konsumieren. `.box` nur bei passendem Parent erkennen. |
| [Button-Bar](../theme/elements/hero-button-bar/hero-button-bar.styler.ts) | Anordnung, Gap, Button- und Icon-Optionen getrennt | `desktop` und responsive Aktivierung unterscheiden. Beim Reset das ursprüngliche Breakpoint-Präfix erhalten. |
| [2col](../theme/elements/ntl-2col/ntl-2col.styler.ts) | Richtung, `--cols`, Gap, Padding, Rahmen, Radius, Fläche | `--main-sticky-top` nur mit Sticky, Bildreihenfolge nur mit Auto-Bild. `reverse-desktop` vertauscht Seiten ohne mobilen Tausch. |
| [Row](../theme/elements/ntl-card-row/ntl-card-row.styler.ts) | Spalten, Gutter, Containerbreite, `--container-background`, `--container-border`, `--container-border-radius` | `--visible-cols-mobile`, `--horizontal-flow-gap`, `--horizontal-flow-snap` nur mit horizontalem Flow. `--gutter-x` wirkt beim normalen mobilen Stapel nicht zwischen Cards. |
| [Card](../theme/elements/nte-card/nte-card.styler.ts) | `--background-color`, `--border`, `--border-radius`, Padding, Gap | Bildformat und Overlay nur mit Medium bzw. Overlay. `aside` nur unter Default, `is-featured` nur Pricing/Stories. `highlight` nur mit nachgewiesener Wirkung. |
| [Navbar](../theme/elements/nte-navbar/nte-navbar.styler.ts) | Brand-Höhe, Hintergrund, Schatten | `--nte-navbar-shadow` nur bei aktivem Schatten, Scroll-Schwelle nur für Scroll-Verhalten. Hintergrund oben separat prüfen. |
| Footer, neu unter `id_footer/` | Profil folgen, Raven fixieren, Fläche, Text, obere Linie, Gruppenabstand | Nur `#footer` erfassen. Keine Slot-Footer oder Karten-Footer. |

**Property an der sichtbaren Fläche verbrauchen.** Das
[2col-Mixin](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-layout/ntl-2col/src/scss/_default-style.scss)
setzt `--background`, übergibt aber separat `$wrapper-bg-color` an ein
[Mixin mit direkter Deklaration](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-layout/ntl-2col/src/scss/_with-wrapper-bg-color.scss).
Für ThemeJS2 den Wrapper über genau einen Fallback ansteuerbar machen.
Bestehende Verläufe als Fallback erhalten. Bei Cards liest der Wrapper
`--background-color` und `--border`. Für Schatten zuerst eine lokale
Property an den Wrapper binden. Keine unwirksamen Felder vorab freischalten.

Beispiel für **vorgeschlagene** lokale Properties. Der Styler bearbeitet die
Box selbst. Die deckende Basis gilt unter dem Bild. Nur im Overlay darf der
Fallback durch Glas mit geprüftem Kontrast ersetzt werden.

```scss
ntl-hero.style-default > .hero-box {
  background: var(--hero-box-background, var(--nt-surface-raised));
  color: var(--hero-box-color, var(--nt-text));
  border: var(--hero-box-border, 0);
  box-shadow: var(--hero-box-shadow, none);
  padding: var(--hero-box-padding, var(--nt-spacing-component));
  border-radius: var(--hero-box-radius, var(--nt-border-radius));
  inline-size: min(100%, var(--hero-box-width, 100%));
}
```

**Discovery.** Gemeinsame Optionen nur bei Wirkung in allen angebotenen
Styles. Andere über den aktiven Style, Modifier, Modus und Parent filtern.
Nach Klassen- oder Profilwechsel Optionen neu ermitteln. Die bisherige
Zusammenführung von globalen und Style-Arrays allein bildet gegenseitige
Ausschlüsse nicht ab. Falls nötig in Nextrap eine Einzelauswahl für
Modifier-Gruppen ergänzen. Unbekannte Autorenklassen erhalten.

**Export und Reset.** Nur explizite Änderungen in den CSS-Block mit Selector
übernehmen. Klassen separat als `class="…"` ausgeben. Keine berechneten
Profilwerte oder internen Zustände festschreiben. Reset entfernt die Vorschau
und stellt die ursprünglichen Instanzwerte wieder her. „Profil übernehmen“
entfernt gezielt einen lokalen Override. Das sind bei bestehenden Seiten
zwei verschiedene Aktionen.

### § 7.1 Bildformat einmal für die Kartenreihe setzen

Im Row-Styler unter **Kartenbilder → Seitenverhältnis** „Automatisch“,
`1 / 1`, `4 / 3`, `3 / 2`, `16 / 9` und ein freies positives Verhältnis
anbieten. Die Vorschau aktualisiert alle direkten Bildkarten, auch später
erzeugte Cards. Im Card-Styler bedeutet „Von Reihe übernehmen“, den lokalen
Wert zu entfernen.

Beispiel für den vorgeschlagenen Export. Eine Zeile im Markdown reicht für
alle Bilder der Reihe.

```markdown
## Unsere Leistungen
{: layout="ntl-card-row" section-style="--card-image-aspect-ratio: 4 / 3;" }
```

Das [Nextrap-Mixin](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-elements/nte-card/src/scss/_default-style.scss)
setzt `--image-aspect-ratio` auf jeder Card neu. Dieselbe Property am Parent
allein erreicht die Bilder daher nicht. Das vorhandene `--aspect-ratio` kann
vererbt werden, wirkt aber auch auf verschachtelte Elemente. Default und
Ribbon setzen mobil zudem fest `--image-aspect-ratio: 1`.

Eine auf die Reihe begrenzte Property in den bestehenden Mixins auf die
Card-Property abbilden. Die bisherige mobile Zuweisung dabei ersetzen.
`initial` unterbricht die Vererbung an der nächsten Reihe.

```scss
ntl-card-row:is(.style-default, .style-ribbon) {
  --card-image-aspect-ratio: initial;

  > nte-card {
    --image-aspect-ratio: var(--card-image-aspect-ratio, var(--aspect-ratio, 16 / 9));
  }

  &[mode="mobile"] > nte-card {
    --image-aspect-ratio: var(--card-image-aspect-ratio, 1);
  }
}
```

Ein explizites `--image-aspect-ratio` an der Card gewinnt per Instanz-Style
oder im Layer `website`. Danach gilt die Row-Vorgabe in allen Modi. Ohne
Row-Wert bleibt der bisherige responsive Default erhalten. Der Styler
exportiert nur den gesetzten Row-Wert und tatsächliche Card-Ausnahmen.

Mit Default und Ribbon beginnen. Das Feld nur bei wirksamen Bildregionen
anzeigen. Bei [Stories](../theme/elements/ntl-card-row/_style-stories.scss)
setzen Regeln direkt am Image-Part `16 / 9` bzw. `auto`. Dort erst nach
Anbindung des Parts anbieten. Bei gemischten Reihen kenntlich machen, welche
Bilder folgen. Dasselbe Prinzip für gemeinsame Card-Rahmen, Flächen, Radien
und Schatten prüfen. Den Rahmen der Reihe separat benennen.

## § 8 Migration und Abnahme

1. **Nextrap separat** mit einer einfachen und einer horizontalen Row prüfen.
   Containerkorrektur dort vornehmen. Für Hero reichen zunächst vorhandene
   Parts. 2col und Card nur dann zentral erweitern, wenn mehrere Themes
   dieselbe zusätzliche Property benötigen.
2. **ThemeJS2** zuerst an Müller und Medic umstellen. Hero-Flow, gemeinsame
   Card-Basis und Kontaktflächen prüfen. Danach Dommer und Osman mit denselben
   Slots migrieren. Alte Namen vorübergehend als Alias auf gemeinsame Mixins
   führen. Neue Auswahl nur unter dem Zielnamen anbieten.
3. **Frame und Styler** mit Raven und Dommer umstellen. Klassen, SCSS,
   `.usage.md` und `.styler.ts` zusammen ändern. Vor dem Entfernen von Aliasen
   Demos, Vorlagen und bestehende Nutzer prüfen. Keine pauschale Löschung
   anhand der Häufigkeit auf Startseiten.

| Prüfung für die Umsetzung | Abnahmekriterium |
|---|---|
| Alle sechs Variants, zusätzlich ohne Variant | Rückwechsel reproduziert den Ausgangszustand. Keine Änderungen an Slots, Links, Color oder Font. |
| Light und Dark über `data-nt-scheme`, dazu `color-nord-dark` und gemischte Profile | Fläche, Text, Link, Hover, Fokus und Rahmen zusammen prüfen. Semantische Paare wie `--nt-primary` und `--nt-text-on-primary` verwenden. Keine feste weiße Fläche oder festes Raven-Schwarz. |
| 360, 768, 1440 px und direkt beidseits des konfigurierten Breakpoints | Müller stapelt ohne Bild hinter der Box und ohne Leerhöhe. Medic behält Overlay. Lange Texte und mehrzeilige Buttons bleiben sichtbar. |
| Eine und mehrere Cards, Band, Timeline, verschachtelte Row | Linke und rechte Containerkante weichen höchstens 1 CSS-Pixel vom Referenzcontainer ab. Nur die horizontale Row scrollt intern. |
| Bildformat der Reihe | Drei Bildkarten, eine Textkarte und eine verschachtelte Reihe. Row auf 4:3, zweite Card auf 1:1 setzen. Mobil und Desktop zeigen 4:3, 1:1, 4:3. Textkarte und innere Reihe bleiben unverändert. Erst Card zurücksetzen → 4:3, dann Row → 16:9 am Desktop und 1:1 mobil bei Standardwerten. |
| Kontakt in Müller, Raven, Osman und allgemeiner Demo | Genau ein sichtbarer Außenrahmen, gleiche Fläche vor und nach Consent. Offene Nachbarabschnitte bleiben offen. |
| Footer mit einer, zwei und drei Gruppen, langen Links und deaktiviertem Footer | Kein leeres Raster, keine doppelte Navigation, keine verlorenen Kontaktlinks. `style-raven` bleibt beim Profilwechsel fixiert. |
| Jede sichtbare Styler-Option | Wert ändern und berechnete Ziel-Property am betroffenen Part oder Kind vergleichen. Export anwenden, Profil wechseln, Reset prüfen. Keine Änderung an Geschwistern. |

Stand der Analyse ist ThemeJS2 `7cd1dde` und der über GitHub gelesene
Nextrap-Quellstand. Die installierte Paketversion und die gerenderten Seiten
sind bei der Umsetzung abzugleichen. Dieser PR enthält ausschließlich das Konzept.
