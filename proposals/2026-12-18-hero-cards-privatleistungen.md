# Hero, Card-Header und Privatleistungen: Style Guide und Proposal

| Datum | Benutzername | Kurzbeschreibung |
|---|---|---|
| 2026-12-18 | dermatthes | §§ 1–12: Style Guide, Markdown, mobile Komposition, Styler und Medic-Seitenplan angelegt |
| 2026-12-18 | dermatthes | §§ 1, 2.2, 3, 5, 7.1, 10–12: Implementierungsstand klargestellt; natürliche Headerhöhen ohne Messcontroller und ohne Grid-Umbau festgelegt |

## § 1 Ziel und Umfang

Die drei Vorlagen sollen in ThemeJS2 mit wechselnden Textlängen und
unterschiedlichen Themes funktionieren. Manuell angepasste Headerhöhen,
uneinheitliche Rundungen und zusätzliche Varianten für jeden Anwendungsfall
würden ihre Pflege erschweren. Ziel ist eine kleine gemeinsame Komposition,
die Autoren über Markdown verwenden und im Styler einstellen können.

**Die Umsetzung ergänzt zwei auswählbare Darstellungen und keine Element-Tags.**
Card-Header, Preisangebote und Listen erweitern die vorhandenen Bausteine. [geändert]

| Anwendungsfall | Entscheidung | Status |
|---|---|---|
| Geschwungener Bild-Hero | `ntl-hero.with-curve` mit vorhandener `.hero-box` | Neuer Modifier |
| Icon, Titel und Untertitel im Card-Header | Bestehenden `header`-Slot und `.header` verwenden; Komposition automatisch erkennen | Bestehenden Card-Style ergänzen |
| Headerhöhen mehrerer Cards | Natürliche Höhe je Card; keine automatische Synchronisierung | Angleichung entfällt gemäß Nutzerentscheidung [geändert] |
| Kompaktes Band mit Icon und Aktion | `ntl-2col.style-flowline` | Neuer Style |
| Labor- und Leistungspakete | `ntl-card-row.style-pricing` | Vorhandenen Style verbessern |
| Alters-/Nummernkarte | Gleicher Card-Header mit `.badge.rounded-circle` | Vorhandene Klassen kombinieren |
| Diagnostik-Aktionen | `.hero-button-bar` | Vorhandene Gruppe wiederverwenden |
| Häkchenliste | `.list.list-status-plain.list-item-tick` | Vorhandene Klassen im Styler anbieten |

Dieses Proposal dokumentiert die freigegebene Umsetzung in
[ThemeJS2-PR #135][implementation-pr]. Der PR enthält inzwischen Styles,
Styler-Anpassungen und die neue Privatleistungen-Seite. Die drei
hochgeladenen Grafiken bleiben Designreferenzen; ihre Leistungsangaben,
Altersregeln und Preise dienen als Beispieldaten. [geändert]

## § 2 Gestaltung und vorhandene Basis

### § 2.1 Gemeinsame Gestaltung

| Bereich | Vorgabe |
|---|---|
| Flächen | Eine ruhige Grundfläche, darüber klar abgegrenzte Cards; Tönung hauptsächlich für Header, Hinweise und Aktionsbänder |
| Farbe | Vorhandene Rollen wie `--nt-surface-raised`, `--nt-surface-muted`, `--nt-primary-subtle`, `--nt-text`, `--nt-header` und `--nt-primary` verwenden |
| Schrift | Heading-/Body-Rollen des aktiven Font-Profils übernehmen; für die Serifendarstellung eignet sich das vorhandene `font-editorial` |
| Außenradius | Card und Aktionsband am vorhandenen `--nt-radius` ausrichten |
| Innenradius | Bei einer um `d` eingerückten Fläche aus dem Außenradius ableiten: `max(0px, R - d)`; dabei denselben geometrischen Bezug verwenden |
| Rahmen | Ein Außenrahmen je Card; innere Tönung braucht keinen zusätzlichen Rahmen |
| Innenabstand | `--nt-spacing-component` am Card-Wrapper; `--gap` trennt Header, Inhalt und Footer |
| Textabstand | `--nt-spacing-text`; Icon/Text dürfen einen kleineren Abstand aus der vorhandenen Skala nutzen |
| Kartenabstand | `--nt-spacing-layout` über die Row-Gutter |
| Abschnittsabstand | Einmal über den Content Flow mit `--nt-spacing-section`; nicht zusätzlich an jeder Row und Card |
| Icons | Quadratisch, feste sinnvolle Größe innerhalb des Layouts, keine Verzerrung auf Texthöhe |
| Buttons | Aktive Button-Tokens übernehmen, lange Labels umbrechen lassen; mobil volle Breite in Aktionsbändern |

Die getönte Headerfläche darf den Text nicht gegenüber Preis, Liste und Footer
versetzen. Ihr Innenabstand ist mit dem Card-Padding abzustimmen. Die Rundung
des Bildentwurfs wird damit geometrisch vereinheitlicht, statt unabhängig
gewählte Radien ineinanderzusetzen.

Medic ist derzeit ein Demo-Bundle mit
`variant-default color-default font-default`, kein eigenes
`variant-medic`. Die neuen Kompositionen bleiben mit den vorhandenen
Variant-, Color- und Font-Profilen kombinierbar. Ein Wechsel zu Creme/Navy
oder zu einer Serifenschrift ist eine separate Profilentscheidung; diese
Vorlagen begründen keinen globalen Farbwechsel aller Medic-Seiten.
[Config][theme-config] · [Profile und Tokens][base-styles]

### § 2.2 Relevante Bestandsgrenzen

| Bestand | Konsequenz für diesen Entwurf |
|---|---|
| Default-Hero mit direkter `.hero-box` stapelt das Bild in Mobile/Tablet bereits vor die Box | Vorhandenen mobilen Flow weiterverwenden |
| Card hat `header`, `image`, Content und `footer` | Icon, Titel und Kurztext gemeinsam in den Header; kein Icon im Bild-Slot |
| Card-Row verwendet Flex-Wrap und streckt äußere Cards; Header bleiben unabhängig | Flex-/Zwölfspaltenmodell erhalten und natürliche Headerhöhen zulassen [geändert] |
| `style-pricing` besitzt eigene große Außenabstände und zweispaltige Desktoplisten | Für kompakte Paketreihen Rhythmus und Listenbreite überarbeiten |
| `style-cta` ist zentriert oder mit Aside gleichmäßig zweispaltig | Die kompakte Flowline als eigenen funktionalen Style ergänzen |
| Button-Bar funktioniert außerhalb des Hero; ihr Styler sucht derzeit nur innerhalb des Hero | Discovery erweitern |
| Der Element-Styler schließt `ul.list` derzeit aus | Vorhandene Listenklassen dort gezielt anbieten |

Quellen: [Hero][hero-default], [Card][card-source], [Row][row-source],
[Pricing][pricing-source], [CTA][cta-source], [Button-Bar][button-bar-source],
[Button-Bar-Styler][button-bar-styler], [Element-Styler][element-styler].

## § 3 Durchgehendes Markdown-Beispiel

Das folgende Beispiel zeigt den ersten Teil der freigegebenen Seite:
Hero, zwei Cards und ein Aktionsband. `with-curve`, `style-flowline` und die
CSS-Komposition des Card-Headers sind im Implementierungs-PR enthalten.
Sie verwenden die vorhandene Slot- und Layout-Syntax; der Frame stellt
`tj-content-pane` mit Text-Block-Pre-Parser bereit. [geändert]

Als Hintergrund dient ein vorhandenes Medic-Bild. Das Stethoskop-/EKG-Foto
der Vorlage liegt nicht als separates Asset vor; die endgültige Bildauswahl
bleibt offen. Der Screenshot wird nicht als Hintergrund samt eingebautem Text
übernommen.

```markdown
---
demo_navigation_root: themes/medic
ptags: [nav]
order: 60
short_title: Privatleistungen
title: Privatleistungen
description: Informationen zu individuellen Untersuchungen und Laborpaketen.
layout_override:
  header: none
---

---
{: layout="2;ntl-hero.with-curve.is-compact" }

![](https://cdn.leuffen.de//leu-stock/v2/212/125-58_gfedcba/AdobeStock_437404171.webp)
{: slot="bg" }

---
{: layout="2.5;.hero-box" }

# Check-up & Diagnostik
{: layout="3" .kicker-line data-kicker="Privatleistungen" }

Informationen zu Untersuchungen, Laborpaketen und persönlicher Beratung.

## Vorsorge und Diagnostik
{: layout="ntl-card-row" section-style="--cols: 6;" }

### Gesundheits-Check-up
{: .header }

#[nte-icon.header.bi.bi-clipboard2-check aria-hidden="true"]

Persönliche Vorsorge und Beratung.
{: .header }

- Individuelle Untersuchung und Beratung
- Labor-Check mit ausgewählten Werten
- Besprechung der Ergebnisse
{: .list .list-status-plain .list-item-tick }

### Unsere Diagnostik
{: .header }

#[nte-icon.header.bi.bi-heart-pulse aria-hidden="true"]

Informationen zu Untersuchungen und ihrem Ablauf.
{: .header }

- Labordiagnostik
- EKG
- Ultraschall

## Ihr persönlicher Check-up
{: layout="ntl-2col.style-flowline" }

#[nte-icon.bi.bi-heart-pulse aria-hidden="true"]

Sprechen Sie uns an – wir beraten Sie zu den passenden Untersuchungen.

[Jetzt Termin vereinbaren]({{ '/misc/termin-redirect.html' | relative_url }}){: .btn .btn-primary }
{: .aside }
```

Die expliziten Hero-Indizes gruppieren Bild und Box gemäß der vorhandenen
[Hero-Usage][hero-usage]. Danach leiten normale H2/H3 die Section-Ebenen ab.
Bei der Row bezeichnet `--cols: 6` sechs von zwölf Rasterspalten pro Card,
also zwei Cards nebeneinander; `--cols: 4` ergibt drei Cards.

## § 4 Hero mit geschwungenem Übergang

### § 4.1 Komposition und mobile Darstellung

| Zustand | Bild | Textfläche und Kurve |
|---|---|---|
| Desktop | Hintergrund füllt den Hero; Motiv/Fokuspunkt auf der freien Bildseite | Text links in der direkten `.hero-box`; breite dekorative Kurve trennt Fläche und Bild |
| Mobile/Tablet | Eigenständiger Bildbereich oberhalb des Textes | Box darunter in normalem Flow; vertikaler Bogen entfällt |
| Langer Text | Bild darf weiter als Hintergrund dienen | Hero wächst mit dem Inhalt; kein Abschneiden |
| Ohne Bild | Kein leerer Bildbereich | Normale Textbox; keine bedeutungslose Kurve |

Die Kurve liegt auf einer dekorativen Fläche hinter dem Text. Eine Maske
oder ein Clip darf ausschließlich die Dekoration betreffen, niemals
Überschrift, Links oder Fokusrahmen. Die Textfläche reicht bis zur linken
Hero-Kante; ihre Inhalte folgen derselben Containerkante wie die Seite.
Der Bogen darf in die Bildhälfte ragen, aber nicht die Textbreite reduzieren.

`data-kicker` und `.kicker-line` bleiben der vorhandene Oberbegriff über
dem Heading. Die jetzige Linie sitzt seitlich am Kicker; im Kurven-Hero kann
die Dekoration als kurze Linie darunter erscheinen. Dafür ist keine
weitere Autorenklasse nötig. [Kicker][kicker-source]

### § 4.2 API und Wiederverwendung

`with-curve` ergänzt zunächst den Default-Hero mit direkter `.hero-box`
und `bg`. Er funktioniert mit allen Profilen und mit `is-compact`.
Die strukturell andere `style-image-text/.box`-Komposition ist dadurch
nicht automatisch abgedeckt.

Für die erste Fassung schließen `with-curve` und `with-box-overlay`
einander aus: Der Kurvenentwurf legt das Stapeln auf schmalen Flächen fest.
Der Styler zeigt diese Auswahl nur bei vorhandener Box und Bild.
Breite, Padding und Fläche verwenden bestehende Hero-Box-Properties;
es entsteht keine neue Kurven- oder Farbskala.

Zweiter Einsatzfall: Einstiegsbereich einer Karriereseite mit Teamfoto,
Oberbegriff, Titel und kurzem Einführungstext. Inhalt und Bild bleiben im
Markdown; der Hero enthält keine medizinische Sonderlogik.

## § 5 Card-Header mit Icon und natürlichen Kopfbereichen [geändert]

### § 5.1 Autorenvertrag

| Inhalt | Markdown-Zuordnung | Darstellung |
|---|---|---|
| Ein Titel | Heading mit `.header` | Rechts neben dem Marker |
| Optional ein Icon | Eigene Shortcut-Zeile mit `nte-icon.header` | Links über den gemeinsamen Titel-/Kurztextbereich |
| Alternativ ein Zahlenmarker | Absatz mit `.badge.rounded-circle.header` | Gleiche Markerposition, echter Text |
| Optional ein Kurztext | Ein Absatz mit `.header`, ein bis zwei Sätze | Direkt unter dem Titel |
| Liste, Preis, Details, Buttons | Normaler Card-Inhalt | Unter dem vollständigen Header |
| Abschließende Aktion | Vorhandener `footer`-Vertrag | Am unteren Kartenrand |

**Ein Header verwendet durchgehend die automatische Klasse `.header`.**
Die derzeitige Row kann ein explizites `slot="header"` aus einer noch
nicht umgewandelten Child-Section in ihren eigenen Header verschieben.
Die Beispiele vermeiden diesen Konflikt. Explizite Slots und automatische
`.header`-Zuordnung werden innerhalb eines Headers nicht gemischt.
[Row-Callback][row-source] · [Card-Slotrouting][card-source]

Die Card erkennt den führenden Marker am tatsächlich zugewiesenen
`nte-icon[slot="header"]` beziehungsweise `.badge[slot="header"]`.
Ohne Marker bleibt der bisherige normale Header erhalten. Es entsteht
weder ein neuer Slot noch ein weiterer `style-*`.

### § 5.2 Layout und Responsive-Verhalten

Der vorhandene `::part(header)` wird bei einem Marker zum zweispaltigen
Grid: Marker links, Heading und Kurztext rechts. Der bestehende Slot
delegiert sein Layout an die zugewiesenen Elemente; zusätzliche
Autoren-Wrapper sind dafür nicht erforderlich.
[Card-Shadow-CSS][card-css] · [HTML-Rendering von Slots][html-slots]

Der Marker überspannt Titel und Kurztext. Er bleibt quadratisch,
während beide Texte mehrzeilig werden dürfen.
Ein fehlender Kurztext erzeugt weder eine leere Textzeile noch deren Gap.
Der Badge-Absatz zählt als Marker und wird bei der Erkennung des
Kurztext-Absatzes ausgeschlossen. Weiterer Fließtext gehört in den
Content-Bereich.

**Mobil bleibt das Icon links.** Die kleinere Größe über
`--nte-icon-size` lässt dem Text ausreichend Breite; die Reihe stapelt
die Cards. Ein genereller Wechsel des Icons über den Titel würde die
Kopfbereiche unnötig verlängern. Bei langen Wörtern erhalten die
Markdown-Titel gezielte `&shy;`-Trennstellen. Bei 320 CSS-Pixeln und
vergrößerter Schrift muss der Text vollständig sichtbar bleiben.

### § 5.3 Entscheidung zur Headerhöhe [geändert]

Verbindlicher Stand nach der Nutzerentscheidung vom 18. Dezember 2026:
Jede Card behält ihre natürliche Headerhöhe. Marker, Titel, Kurztext und
Abstände bestimmen den Platzbedarf; bei längeren Texten kann der Content
benachbarter Cards unterschiedlich hoch beginnen. Die automatische
Angleichung je Kartenreihe entfällt. [geändert]

| Fall | Verbindliches Verhalten |
|---|---|
| Zwei/drei Cards nebeneinander | Jeder Header folgt seinem Inhalt; keine gemeinsame Contentkante zugesichert [geändert] |
| Vier Cards mit Umbruch | Bestehendes Flex-Wrap und Zwölfspaltenbreiten bleiben erhalten [geändert] |
| Eine Card pro Zeile | Natürliche Headerhöhe ohne reservierte Leerfläche [geändert] |
| Fontwechsel, längerer Kurztext, Größenänderung | Normaler CSS-Reflow ohne Messung oder Höhenzuweisung [geändert] |
| Versteckte oder entfernte Card | Vorhandener Layout-Flow; keine gespeicherten Mindesthöhen [geändert] |
| Verschachtelte Row | Unabhängige Komposition mit natürlichen Headerhöhen [geändert] |

Ein durchgängiger Grid-/Subgrid-Aufbau könnte gemeinsame Headertracks
bereitstellen. Dafür müssten das Row-Flexlayout sowie die Kette aus
Card-Host, optionalem Link-Wrapper und Card-Wrapper umgestellt werden.
Min-/Max-Breiten, Umbrüche, zentrierte unvollständige Reihen und leere
Bild-/Footerregionen bräuchten einen neuen Layoutvertrag. Dieser Umbau ist
nach der Nutzerentscheidung nicht Teil des Auftrags.
[Row-Layout][row-css] · [Card-Struktur][card-source] [geändert]

Die CSS-Komposition für Icon beziehungsweise Badge neben Titel und
Kurztext aus § 5.2 bleibt bestehen. Der
`CardHeaderAlignmentController`, das Mixin `with-aligned-headers()`
und ihre Theme-Einbindung entfallen. Die Headerkoordinierung aus
[Nextrap-PR #263][withdrawn-alignment-pr] gehört nicht mehr zur Umsetzung;
eine neue Equal-Header-API wird nicht benötigt. [geändert]

## § 6 Flowline für Beratung und Stellenanzeigen

`ntl-2col.style-flowline` besitzt eine eigene kompakte Komposition.
Der vorhandene `style-cta` bleibt für größere zentrierte Einladungen und
Formularflächen zuständig. Beide Styles werden nicht auf einer Instanz
kombiniert.

| Teil | Inhalt und Anordnung |
|---|---|
| `main` | Optional ein direktes Icon und Heading, dazu ein kurzer Absatz |
| `aside` | Ein Aktionsabsatz mit Link/Button |
| Desktop | Main flexibel, Aktion rechts mit ausreichend Platz für ihr Label |
| Mobile/Tablet | Aktion unter Main und über die verfügbare Breite; Icon bleibt links |
| Ohne Icon | Iconspalte entfällt |
| Ohne Aktion | Text nutzt die Breite; keine leere Aktionsspalte |

Ein normales Heading bleibt bei `ntl-2col` in Main; es erhält hier keine
`.header`-Klasse. Der äußere Header liegt außerhalb des Wrappers und
wäre für das Band die falsche Region.
[2col-Slotrouting][two-col-source]

Die Main-Region ordnet Icon und Text wie im Card-Header an. Die Flowline
verwendet `--inner-padding`, `--gap`, `--border-radius`,
`--background` und die bestehenden Text-/Farbrollen. Der neue Style muss
diese Properties an seinen tatsächlichen sichtbaren Parts konsumieren.

Ein kurzer Kostenhinweis kann ohne Icon oder mit Info-Icon dieselbe
Komposition verwenden; Heading und Aktion sind dabei optional. Für Hinweise innerhalb
eines Preisrasters bleibt auch der bestehende Row-Footer geeignet.

Zweiter Einsatzfall, als unabhängige Alternative zum Beratungsband:

```markdown
## Gemeinsam Medizin gestalten
{: layout="ntl-2col.style-flowline" }

#[nte-icon.bi.bi-people aria-hidden="true"]

Lernen Sie unser Team und die offenen Stellen kennen.

[Offene Stellen ansehen]({{ '/misc/karriere.html' | relative_url }}){: .btn .btn-primary }
{: .aside }
```

Unterschiedliche Flächen entstehen über Profile oder eine lokale
`--background`-Vorgabe: `var(--nt-surface-muted)` für ein ruhiges Band,
`var(--nt-primary-subtle)` für eine farbige Einladung. Die Vorgabe steht
bei Bedarf in `section-style`. Es gibt keine zusätzlichen Styles für
grüne, blaue oder medizinische Bänder.

## § 7 Pakete und kompakte Informationskarten

### § 7.1 Laborpakete

Die folgende Row ergänzt den Seitenablauf aus § 3. Der Preis bleibt als
H4 mit `layout="!;"` direkt im Card-Inhalt. Der neue Header verwendet
dieselbe `.header`-Zuordnung wie die Informationskarten.

```markdown
## Laborpakete
{: #laborpakete layout="ntl-card-row.style-pricing" section-style="--cols: 4;" }

### Müdigkeitspaket
{: .header }

#[nte-icon.header.bi.bi-battery-half aria-hidden="true"]

#### 100 €
{: layout="!;" }

- Großes Blutbild
- TSH und Ferritin
- Vitamin D
- Vitamin B12 und Folsäure

### Energie-Check
{: .header }

#[nte-icon.header.bi.bi-lightning-charge aria-hidden="true"]

#### 72 €
{: layout="!;" }

- Großes Blutbild
- Ferritin und TSH
- Vitamin B12
- Folsäure

### Vitamin-Check
{: .header }

#[nte-icon.header.bi.bi-capsule aria-hidden="true"]

#### 62 €
{: layout="!;" }

- Vitamin D
- Vitamin B12
- Folsäure

## Welches Laborprofil ist sinnvoll?
{: layout="ntl-2col.style-flowline" }

Wir beraten Sie zur Auswahl und besprechen die Ergebnisse mit Ihnen.

[Beratungstermin vereinbaren]({{ '/misc/termin-redirect.html' | relative_url }}){: .btn .btn-primary }
{: .aside }
```

Anpassungen an `style-pricing` im Implementierungs-PR: [geändert]

- Getönter Header mit ruhiger, zur Card passender Rundung; Titel links,
  Marker in derselben führenden Position wie bei Informationskarten.
  Die rechte Iconposition der Vorlage benötigt keinen Sonderstil.
- Preis deutlich hervorheben; Preis und Leistungslisten schließen an den
  natürlichen Header der jeweiligen Card an. Mehrzeilige Titel dürfen den
  Contentstart verschieben; feste Headerhöhen werden nicht gesetzt. [geändert]
- Für die kompakten Pakete Listen einspaltig halten. Die heutige allein am
  Desktop-Modus aktivierte Zweispaltigkeit passt nicht zu schmalen
  Drittel-Cards.
- Wrapper-Padding und Regions-Gap aus der gemeinsamen Card-Baseline
  übernehmen. Große startseitenspezifische Außenabstände aus dem
  Pricing-Style entfernen; der Content Flow trägt den Section-Abstand.
- Die vorhandenen Row-Controls für Kartenfläche, Rahmen, Radius und Schatten
  auch hier wirksam anbinden. Gemeinsame Werte einmal an der Row setzen.
- `is-featured`, `pricing-label` und vorhandene Footer-Aktionen erhalten;
  bestehende Paketbeispiele beim Umbau ausdrücklich mitprüfen.

Die Beispiele brauchen weder `style-labor` noch `style-package`.
Der bereits vorhandene [Pricing-Vertrag][pricing-usage] bleibt die Basis.

### § 7.2 Alters-, Nummern- und Ablaufkarten

Dieser Ausschnitt ersetzt einen Card-Block innerhalb einer vorhandenen
Row. Der Marker bleibt echter Text; kein Zahleninhalt im Icon-Element.

```markdown
### Beratung
{: .header }

1
{: .badge .rounded-circle .header aria-hidden="true" }

Ziele und Fragen klären
{: .header }

Gemeinsam besprechen wir den nächsten Schritt.
```

`.badge` liefert die Textmarkierung und `.rounded-circle` die Rundung.
Die gemeinsame Header-Komposition ergänzt quadratische Größe und
Zentrierung. Dieselbe Form eignet sich für Schritte 1–4, kurze Kategorien
oder die Alterskarten aus der Vorlage. Auf der Privatleistungen-Seite
stehen neutrale Ablaufkarten. Alters-/HZV-Ansprüche gehören in einen
separat bezeichneten Check-up-Kontext und werden nicht als Bedingungen
privater Pakete dargestellt. Dafür entsteht keine dritte Card-Familie.
[Badge][badge-source] · [Radius-Utilities][border-utils]

## § 8 Diagnostik-Gruppen und Häkchenlisten

### § 8.1 Vorhandene Button-Gruppe einsetzen

`.hero-button-bar` ist trotz ihres Namens bereits außerhalb eines
Hero verwendbar. Jeder Absatz bildet eine Gruppe. Mobil sind die Buttons
untereinander und vollbreit; `xl:is-desktop` verteilt sie nebeneinander
mit gemeinsamem Höhenbedarf. Eine weitere Button-Group ist unnötig.
[Button-Bar-Vertrag][button-bar-usage]

Dieser Ausschnitt ersetzt den normalen Inhalt der Diagnostik-Card aus § 3.
Der Laborlink zielt auf § 7, der zweite Link auf eine vorhandene Detailseite:

```markdown
---
{: layout="3.5;.hero-button-bar" section-class="xl:is-desktop" }

[<nte-icon class="bi bi-droplet" aria-hidden="true"></nte-icon> Laborpakete](#laborpakete){: .btn .btn-primary }
[<nte-icon class="bi bi-heart-pulse" aria-hidden="true"></nte-icon> Untersuchungen]({{ '/themes/medic/leistungen/innere-medizin.html' | relative_url }}){: .btn .btn-primary }

---
{: layout="/;" }
```

Bei fünf Verfahren in einer halben Seitenbreite sind zwei kurze
Buttonzeilen meist brauchbarer als fünf erzwungene schmale Spalten.
Die Absatzgruppierung bleibt eine Inhaltsentscheidung. Verfahren ohne
Linkziel erscheinen als normale Liste; sie erhalten keine funktionslosen
Buttons.

Die kleinen Icon-Tags innerhalb eines Links sind bewusster HTML-Anteil:
Ein `#[…]`-Shortcut funktioniert nur als eigene Zeile. Dafür werden keine
zusätzlichen Layout-Wrapper benötigt.

### § 8.2 Tick-Style wiederverwenden

```markdown
- Individuelle Untersuchung und Beratung
- Labor-Check mit ausgewählten Werten
- Besprechung der Ergebnisse
{: .list .list-status-plain .list-item-tick }
```

Für die schlichten Haken der Vorlage passt diese Kombination. Für Haken
mit Kreis gibt es bereits `.list-checked` beziehungsweise
`.list-status-circle`. Größe und Farbe folgen den vorhandenen
Listen-Properties. `style-pricing` besitzt heute zusätzlich eigene
Markerregeln; diese beim Umbau mit dem vorhandenen Listenvertrag
vereinheitlichen, damit nicht zwei Marker gleichzeitig entstehen.
[Listen-Mixins][list-source]

## § 9 Eine neue Privatleistungen-Seite, gezielte Bereinigung

Geplanter neuer Seitenpfad:
`docs/themes/medic/leistungen/privatleistungen.md`.

| Reihenfolge | Inhalt | Baustein |
|---|---|---|
| 1 | Einstieg in Privatleistungen und Diagnostik | Kurven-Hero |
| 2 | Gesundheits-Check-up und Diagnostik nebeneinander | Default-Row mit Icon-Headern |
| 3 | Persönliche Beratung / Termin | Flowline |
| 4 | Kurze Informationen zu Ablauf oder Zielgruppen | Bestehende Cards, optional Zahlenmarker |
| 5 | Drei Laborpakete | Pricing-Row |
| 6 | Kostenhinweis und Beratungseinladung | Row-Footer oder Flowline; danach derselbe CTA-Typ |

Die Seite zeigt einen zusammenhängenden Angebotsablauf. Ausführliche
Leistungsbeschreibungen werden verlinkt, statt auf der Landingpage
erneut vollständig abgedruckt. Eine zusätzliche zentrale Style-Gallery
ist für diesen Auftrag nicht erforderlich.

| Vorhandene Datei unter `docs/themes/medic/` | Vorschlag | Grund |
|---|---|---|
| [leistungen.md](../docs/themes/medic/leistungen.md) | Behalten, später Privatleistungen verlinken | Manuell gepflegte Übersicht; Mengenangabe „Fünf Beispiele“ neutralisieren |
| [leistungen/behandlungen.md](../docs/themes/medic/leistungen/behandlungen.md) | Kandidat zum Zusammenführen und anschließenden Entfernen | Mischt internistische Übersicht mit bereits vorhandenen Zahnmedizin-Abschnitten; Bilder und Testimonial wiederholen sich |
| [leistungen/zahnmedizin.md](../docs/themes/medic/leistungen/zahnmedizin.md) | Behalten | Ausführliche dentale Inhalte und mehrspaltiger Aufbau |
| [leistungen/innere-medizin.md](../docs/themes/medic/leistungen/innere-medizin.md) | Behalten | Eigener Fall mit wechselnden Bild-/Textabschnitten und Accordions |
| [leistungen/augenheilkunde.md](../docs/themes/medic/leistungen/augenheilkunde.md) | Behalten; später Header-Komposition anwenden | Bereits zwei Icon-Cards; guter Bestandsfall für Titel und Untertitel |
| [leistungen/orthopaedie.md](../docs/themes/medic/leistungen/orthopaedie.md) | Behalten | Editorial-Aufbau mit Prozess- und Timeline-Inhalten |

Vor dem späteren Entfernen von `behandlungen.md` die wenigen eigenständigen
Inhalte und den gerahmten Zweispalter als Demonstrationsfall erhalten.
Danach verweisende Links und Navigation aktualisieren; keine pauschale
Löschung allein aufgrund gleicher Komponenten.

Die aktuelle Navigation nutzt `demo_navigation_root`, `ptags`,
`short_title` und `order`. Die neue Seite erbt das Medic-Profil;
`layout_override.header: none` verhindert einen zusätzlichen Page-Header
über dem eigenen Hero. Die Leistungsübersicht erhält zunächst einen zusätzlichen Eintrag.
Der Behandlungen-Eintrag entfällt erst gemeinsam mit der späteren
Lösch-/Navigationsentscheidung, damit Übersicht und Untermenü übereinstimmen.
Ältere References nennen teils andere Front-Matter-Felder; für diese Seite
gelten die aktuellen Docs-Regeln und die vorhandenen Templates.
[Docs-Regeln][docs-rules] · [Leistungsübersicht][medic-overview]

## § 10 Element-Styler

| Ziel | Anbieten beziehungsweise ergänzen | Begrenzung |
|---|---|---|
| Hero | `with-curve`, vorhandene Box-/Bildoptionen | Nur Default mit direkter Box und `bg`; Overlay-Ausschluss sichtbar machen |
| Flowline | `style-flowline`, Fläche, Padding, Gap, Radius, Breakpoint | Keine Spalten-/Sticky-/Breakout-Option ohne Wirkung in dieser Komposition |
| Card-Header-Icon | Vorhandenes `--nte-icon-size` und wirksame Farbe | Nur am tatsächlichen Icon; keine gemeinsame Headerhöhe als Autorenwert |
| Card | Vorhandene Fläche, Rahmen, Radius, Padding und Gap | Headerdarstellung folgt Inhalt und Parent; `style-parent` erhalten |
| Card-Row | Gemeinsame Kartenwerte; Pricing mit aufnehmen | Row-Fläche und Card-Flächen getrennt benennen |
| Tick-Liste | Plain, Kreis, Tick/Cross und tatsächliche Marker-Properties | Vorhandene Klassen exportieren, keinen neuen Tick-Style erfinden |
| Diagnostik-Gruppe | Bestehende Button-Bar, Buttons und Icons auch außerhalb des Hero entdecken | Scoped auf die echte `.hero-button-bar`; fremde Buttons nicht übernehmen |

Nur Properties anbieten, die in der ausgewählten Komposition tatsächlich
konsumiert werden. Insbesondere gibt es derzeit keine öffentliche
`--header-background`-Property an der Card; ein solches Feld darf nicht
ohne implementierte Bindung erscheinen.

Der Export behält den vorhandenen Vertrag: nur explizite Änderungen als
CSS-Block mit Selector, Klassen separat als `class="…"`. Berechnete
Profilwerte und interne Zustände werden nicht exportiert. Reset stellt
die ursprünglichen Instanzwerte wieder her.
[Card-Styler][card-styler] · [Row-Styler][row-styler] ·
[Bestehendes Styler-Proposal, § 7](2026-12-17-umschaltbare-elementstile.md) [geändert]

## § 11 Umsetzungsschritte und Zuständigkeiten

### § 11.1 Gemeinsame Komponenten beibehalten [geändert]

| Bestehende Komponente | Verwendung in dieser Umsetzung | Grenze |
|---|---|---|
| NTE `nte-card` | Vorhandene Slots und Parts für die CSS-Headerkomposition verwenden; Link-, Empty- und Bleed-Semantik erhalten | Keine gemeinsame Headerhöhe oder neue Messlogik [geändert] |
| NTL `ntl-card-row` | Bestehendes Flex-Wrap mit Zwölfspaltenbreiten und natürlichen Card-Headern weiterverwenden | Kein Grid-Umbau für die entfallene Angleichung [geändert] |

Die Änderung bleibt in den Theme-Styles. Der Autorenvertrag verwendet
weiterhin das Kramdown aus §§ 3 und 5. Für die Headerdarstellung wird
keine zusätzliche Nextrap-Funktion übernommen; die Entscheidung aus
§ 5.3 ersetzt die zuvor vorgesehene Headerkoordinierung. [geändert]

### § 11.2 ThemeJS2-Dateien im Implementierungs-PR [geändert]

Die Tabelle beschreibt den freigegebenen Umfang von PR #135 einschließlich
der ausdrücklich späteren Seitenkonsolidierung. Styles, Styler-Anpassungen
und Landingpage sind inzwischen im PR enthalten; die Headerkoordination
wird gemäß § 5.3 zurückgenommen. [geändert]

| Bereich | Konkrete Dateien | Änderung |
|---|---|---|
| Hero | `theme/elements/ntl-hero/_with-curve.scss` und `_with-curve.usage.md`; `ntl-hero.scss`; `ntl-hero.styler.ts` | Modifier, Vertrag, Einbindung und wirksame Optionen |
| Card | `theme/elements/nte-card/_baseline.scss`; `_header.scss`; `_style-default.usage.md`; `nte-card.styler.ts` | Header-Grid für Icon/Badge mit natürlicher Höhe, gemeinsame Icongrößen und Slot-Beispiele [geändert] |
| Default-Row | `theme/elements/ntl-card-row/_style-default.scss` und `_style-default.usage.md` | Headerkomposition mit natürlichen Höhen anbinden; Flexlayout erhalten [geändert] |
| Pricing | `theme/elements/ntl-card-row/_style-pricing.scss` und `_style-pricing.usage.md`; `ntl-card-row.styler.ts` | Gemeinsame Header-/Card-Basis, einspaltige Paketlisten und Row-Controls |
| Flowline | `theme/elements/ntl-2col/_style-flowline.scss` und `_style-flowline.usage.md`; `ntl-2col.scss`; `ntl-2col.styler.ts` | Komposition, Mobile-Stack, Registrierung und Optionen |
| Listen | `theme/elements/element-options.styler.ts` | Vorhandene Listenklassen statt pauschalem Ausschluss anbieten |
| Diagnoseaktionen | `theme/elements/hero-button-bar/hero-button-bar.styler.ts` | Discovery außerhalb des Hero ermöglichen |
| Landingpage | `docs/themes/medic/leistungen/privatleistungen.md`; `docs/themes/medic/leistungen.md` | Eine neue Seite und Übersichtseintrag |
| Spätere Konsolidierung | `docs/themes/medic/leistungen/behandlungen.md` und betroffene Verweise | Erst nach inhaltlicher Übernahme und Linkprüfung entfernen |

Vorhandene Entries laden die Ergänzungen; neue globale Profile,
Frame-Includes oder neue Custom Elements werden nicht benötigt.
Die Headerdarstellung verwendet vorhandene Nextrap-Slots und Parts.
Sie benötigt weder eine neue Nextrap-API noch Messlogik im Theme oder
auf einzelnen Seiten. [geändert]

### § 11.3 Abgewogene Alternativen

| Alternative | Bewertung |
|---|---|
| Nur bestehende Kompositionen unverändert einsetzen | Kleine Arbeit, erreicht Kurvenfläche, kompakte Line und Icon-/Text-Header jedoch nicht [geändert] |
| Für jede Vorlage eigene Card-/Hero-/CTA-Varianten anlegen | Mehr Auswahl und Pflege; dieselben Slots und Flächen würden mehrfach definiert |
| Neue `ntl-flowline`- oder Spezial-Card-Komponenten bauen | Für den gezeigten Content-Vertrag unnötig; vorhandene Slots genügen |
| Zwei neue Darstellungen plus gezielte Bestandsverbesserung | Empfohlen; Autoren wählen nur Kurven-Hero und Flowline zusätzlich |

## § 12 Prüfung, Grenzen und Entscheidungsstand

### § 12.1 Abnahmekriterien für die Umsetzung [geändert]

| Prüfung | Erwartung |
|---|---|
| 320, 390, 768 und 1440 CSS-Pixel; zusätzlich direkt vor/nach den tatsächlichen Breakpoints | Kein Seitenoverflow, Text und Fokusrahmen sichtbar, CTA auf schmalen Flächen unter dem Text |
| Zwei/drei Cards, vier Cards mit Umbruch, eine Card | Natürliche Headerhöhen; unveränderte Flexbreiten und Umbrüche; keine reservierte Leerhöhe oder synchronisierten Contentstarts [geändert] |
| Ein-/dreizeilige Titel, ein-/zweizeilige Einleitung, fehlender Kurztext, große Icons | Header wächst aus Inhalt; Marker bleibt proportional und ohne Verzerrung |
| Font-/Profilwechsel, verspätetes Laden der Icon-/Textfonts | CSS-Reflow passt die natürlichen Größen an; keine abgeschnittenen Inhalte [geändert] |
| Cards mit Link, Footer, Bild, leeren Slots und verschachtelten Reihen | Bestehende Klick-, Bleed- und Slot-Verträge bleiben erhalten |
| Pricing mit zwei bisherigen und drei neuen Paketen | Preis, Liste und Footer bleiben lesbar; keine doppelten Marker oder Spacing-Sprünge |
| Flowline mit/ohne Icon und Aktion, langem Buttonlabel und 200 % Textvergrößerung | Text bleibt vollständig, Aktion bricht um beziehungsweise steht darunter |
| Medic-Defaults, weiteres Color-/Font-Profil und Dark Scheme | Gleiche Struktur bei passenden Flächen-/Textrollen; kein festes Creme/Navy im Element-Style |
| Jede angebotene Styler-Option | Sichtbare Ziel-Property ändert sich; Export reproduziert die Änderung; Reset stellt Ausgangszustand her |
| Neue Seite und spätere Entfernung von Behandlungen | Genau eine zusätzliche Landingpage, korrekte Navigation und keine internen toten Links |

### § 12.2 Prüfung dieses Proposals

Geprüft wurden Quellen, Slots, Klassen, öffentliche Parts, Styles,
Styler-Discovery und der Medic-Seitenbestand. Die Markdown-Beispiele
wurden gegen den vorhandenen Content-Pane- und Slot-Vertrag abgeglichen.
Hero, Flowline, CSS-Card-Header und Privatleistungen-Seite sind in PR #135
implementiert. Die endgültige Build- und Browserabnahme wird am bereinigten
PR-Stand ohne Headerkoordinierung dokumentiert. [geändert]

Beim Gegenlesen wurden das Header-Routing über `.header`, die Grenzen
der verschachtelten Button-Gruppe und die getrennte Behandlung von
Kassen-Check-up und Privatleistungen geprüft. Die zuvor vorgesehene
Headerkoordinierung wird gemäß § 5.3 nicht übernommen. [geändert]

Quellstand der ursprünglichen Bestandsanalyse: ThemeJS2
`5d8c691a686ade358813a9b0af60c8a52ca2b755`, Nextrap
`9b1bbd695a0d033ab0eb114314f203fedb9659a9`.
Die eingebundenen Skills-Submodule entsprachen bei diesem Abgleich den
Remote-Ständen. Diese Revision berücksichtigt die Implementierung in
ThemeJS2-PR #135 am Commit `e1bcde5c4886f3dea3f524156cbab4b2ae578c3c`
und die anschließende Nutzerentscheidung gegen die Headerkoordinierung.
Paketstand, Build und betroffene Demos sind am bereinigten PR-Head zu prüfen. [geändert]

**Freigegeben sind zwei neue Darstellungen, die CSS-Komposition des
Card-Headers mit natürlicher Höhe und eine zusätzliche Privatleistungen-Seite.**
Die automatische Headerkoordinierung entfällt. Die Konsolidierung von
Behandlungen bleibt eine Empfehlung für den späteren Seitenumbau. [geändert]

[theme-config]: ../docs/_config.yml
[base-styles]: ../skills/themejs2-usage/references/base-styles.md
[hero-default]: ../theme/elements/ntl-hero/_style-default.scss
[hero-usage]: ../theme/elements/ntl-hero/_style-default.usage.md
[kicker-source]: ../theme/misc/content/_data-kicker.scss
[card-source]: https://github.com/nextrap/nextrap-monorepo/blob/9b1bbd695a0d033ab0eb114314f203fedb9659a9/nextrap-elements/nte-card/src/components/nte-card/nte-card.ts
[card-css]: https://github.com/nextrap/nextrap-monorepo/blob/9b1bbd695a0d033ab0eb114314f203fedb9659a9/nextrap-elements/nte-card/src/components/nte-card/nte-card.scss
[card-baseline]: https://github.com/nextrap/nextrap-monorepo/blob/9b1bbd695a0d033ab0eb114314f203fedb9659a9/nextrap-elements/nte-card/src/scss/_default-style.scss
[row-source]: https://github.com/nextrap/nextrap-monorepo/blob/9b1bbd695a0d033ab0eb114314f203fedb9659a9/nextrap-layout/ntl-card-row/src/components/ntl-card-row/ntl-card-row.ts
[row-css]: https://github.com/nextrap/nextrap-monorepo/blob/9b1bbd695a0d033ab0eb114314f203fedb9659a9/nextrap-layout/ntl-card-row/src/components/ntl-card-row/ntl-card-row.scss
[two-col-source]: https://github.com/nextrap/nextrap-monorepo/blob/9b1bbd695a0d033ab0eb114314f203fedb9659a9/nextrap-layout/ntl-2col/src/components/ntl-2col/ntl-2col.ts
[pricing-source]: ../theme/elements/ntl-card-row/_style-pricing.scss
[pricing-usage]: ../theme/elements/ntl-card-row/_style-pricing.usage.md
[cta-source]: ../theme/elements/ntl-2col/_style-cta.scss
[button-bar-source]: ../theme/elements/hero-button-bar/hero-button-bar.scss
[button-bar-usage]: ../theme/elements/hero-button-bar/hero-button-bar.usage.md
[button-bar-styler]: ../theme/elements/hero-button-bar/hero-button-bar.styler.ts
[element-styler]: ../theme/elements/element-options.styler.ts
[card-styler]: ../theme/elements/nte-card/nte-card.styler.ts
[row-styler]: ../theme/elements/ntl-card-row/ntl-card-row.styler.ts
[list-source]: https://github.com/nextrap/nextrap-monorepo/blob/9b1bbd695a0d033ab0eb114314f203fedb9659a9/nextrap-styles/style-elements/src/_list.scss
[badge-source]: https://github.com/nextrap/nextrap-monorepo/blob/9b1bbd695a0d033ab0eb114314f203fedb9659a9/nextrap-styles/style-elements/src/_badge.scss
[border-utils]: https://github.com/nextrap/nextrap-monorepo/blob/9b1bbd695a0d033ab0eb114314f203fedb9659a9/nextrap-styles/style-utils/src/mixins/_borders.scss
[docs-rules]: ../docs/_AGENTS.md
[medic-overview]: ../docs/themes/medic/leistungen.md
[html-slots]: https://html.spec.whatwg.org/multipage/rendering.html#hidden-elements
[implementation-pr]: https://github.com/leuffen/themejs2/pull/135
[withdrawn-alignment-pr]: https://github.com/nextrap/nextrap-monorepo/pull/263
