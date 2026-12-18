# Hero, Card-Header und Privatleistungen: Style Guide und Proposal

| Datum | Benutzername | Kurzbeschreibung |
|---|---|---|
| 2026-12-18 | dermatthes | §§ 1–12: Style Guide, Markdown, mobile Komposition, Styler und Medic-Seitenplan angelegt |
| 2026-12-18 | dermatthes | §§ 1, 2.2, 3, 5, 7.1, 10–12: Implementierungsstand klargestellt; natürliche Headerhöhen ohne Messcontroller und ohne Grid-Umbau festgelegt |
| 2026-12-18 | dermatthes | § 8.1: Labor-Sprunglink mit aktueller Seiten-URL für den Base-URL-Vertrag korrigiert |
| 2026-12-18 | dermatthes | §§ 1, 4, 10–12: sechs Bildübergänge, optionale CSS-Animationen, allgemeine mobile Bild-Ausblendung und Vergleichsseite ergänzt |
| 2026-12-18 | dermatthes | §§ 1, 4.3–4.4, 10–12: Streifen auf feste deckende Maße und Abstandsmotion umgestellt, Schachbrettfelder und CSS-Variablen präzisiert, Tile-Motion zurückgenommen |
| 2026-12-18 | dermatthes | §§ 1, 3, 4.3–4.6, 5.4, 10–12: linke Streifenfläche geschlossen, Tiles quadratisch, Hero-Hintergrund-Fade und vollständige Overlay-Card ergänzt; Demo ohne zusätzliche Abschnittsüberschrift |
| 2026-12-18 | dermatthes | §§ 1, 4.3, 4.6, 5.4, 10–12: Konturen über die volle Hintergrundverlängerung fortgeführt und gemeinsam ausgeblendet; Overlay-Card ohne Bild ermöglicht und Vergleichsbeispiele ergänzt |
| 2026-12-18 | dermatthes | §§ 1, 5.4–5.5, 10–12: Card-Modifier vom Parent entkoppelt, gemeinsame Modifier-Cascade und Highlight-Aufbau beim Sichtbarwerden ergänzt |
| 2026-12-18 | dermatthes | §§ 1, 5.5, 12: Highlight-Start auf vollständige Sichtbarkeit präzisiert; teilweise sichtbare und übergroße Cards lösen nicht aus |

## § 1 Ziel und Umfang

Die drei Vorlagen sollen in ThemeJS2 mit wechselnden Textlängen und
unterschiedlichen Themes funktionieren. Manuell angepasste Headerhöhen,
uneinheitliche Rundungen und zusätzliche Varianten für jeden Anwendungsfall
würden ihre Pflege erschweren. Ziel ist eine kleine gemeinsame Komposition,
die Autoren über Markdown verwenden und im Styler einstellen können.

**Die Umsetzung ergänzt Hero-Übergänge und eine Flowline, ohne neue Element-Tags.**
Card-Header, Preisangebote und Listen erweitern die vorhandenen Bausteine.

| Anwendungsfall | Entscheidung | Status |
|---|---|---|
| Bild-Hero mit dekorativem Übergang | `with-curve`, `with-stripes` oder `with-tiles` mit vorhandener `.hero-box`; Untervarianten nach § 4 | Erweiterte Modifier |
| Hero-Bild hinter Folgeabschnitten | `with-background-fade`; erste Card-Row ohne zusätzliche Überschrift | Bild und Kontur gemeinsam verlängern und ausblenden |
| Vollständige Overlay-Card | `with-image-background`, optional mit vorhandenem Bild-Slot | Header, Content und Footer über dem Overlay; ohne Bild und unabhängig vom Parent [geändert] |
| Hervorgehobene Card | `is-highlighted` direkt an der Card | Aufbau mit Schatten erst bei vollständiger Sichtbarkeit; statischer Fallback [neu] |
| Optionale Hero-Bewegung | `with-reveal` für Aufbau, `with-motion` für Streifen | Reines CSS; Text bleibt ruhig |
| Bild auf schmalen Ansichten ausblenden | `is-image-hidden-mobile` für alle Hero-Styles | Allgemeine Option |
| Icon, Titel und Untertitel im Card-Header | Bestehenden `header`-Slot und `.header` verwenden; Komposition automatisch erkennen | Bestehenden Card-Style ergänzen |
| Headerhöhen mehrerer Cards | Natürliche Höhe je Card; keine automatische Synchronisierung | Angleichung entfällt gemäß Nutzerentscheidung |
| Kompaktes Band mit Icon und Aktion | `ntl-2col.style-flowline` | Neuer Style |
| Labor- und Leistungspakete | `ntl-card-row.style-pricing` | Vorhandenen Style verbessern |
| Alters-/Nummernkarte | Gleicher Card-Header mit `.badge.rounded-circle` | Vorhandene Klassen kombinieren |
| Diagnostik-Aktionen | `.hero-button-bar` | Vorhandene Gruppe wiederverwenden |
| Häkchenliste | `.list.list-status-plain.list-item-tick` | Vorhandene Klassen im Styler anbieten |

Dieses Proposal dokumentiert die freigegebene Umsetzung in
[ThemeJS2-PR #135][implementation-pr]. Der PR enthält inzwischen Styles,
Styler-Anpassungen und die neue Privatleistungen-Seite. Die drei
hochgeladenen Grafiken bleiben Designreferenzen; ihre Leistungsangaben,
Altersregeln und Preise dienen als Beispieldaten.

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
| Card-Row verwendet Flex-Wrap und streckt äußere Cards; Header bleiben unabhängig | Flex-/Zwölfspaltenmodell erhalten und natürliche Headerhöhen zulassen |
| `style-pricing` besitzt eigene große Außenabstände und zweispaltige Desktoplisten | Für kompakte Paketreihen Rhythmus und Listenbreite überarbeiten |
| `style-cta` ist zentriert oder mit Aside gleichmäßig zweispaltig | Die kompakte Flowline als eigenen funktionalen Style ergänzen |
| Button-Bar funktioniert außerhalb des Hero; ihr Styler sucht derzeit nur innerhalb des Hero | Discovery erweitern |
| Der Element-Styler schließt `ul.list` derzeit aus | Vorhandene Listenklassen dort gezielt anbieten |

Quellen: [Hero][hero-default], [Card][card-source], [Row][row-source],
[Pricing][pricing-source], [CTA][cta-source], [Button-Bar][button-bar-source],
[Button-Bar-Styler][button-bar-styler], [Element-Styler][element-styler].

## § 3 Durchgehendes Markdown-Beispiel

Das folgende Beispiel zeigt den ersten Teil der freigegebenen Seite:
Hero mit Bildauslauf, zwei Cards einschließlich einer Overlay-Card und
ein Aktionsband. Die CSS-Kompositionen und ihre Modifier sind im
Implementierungs-PR enthalten.
Sie verwenden die vorhandene Slot- und Layout-Syntax; der Frame stellt
`tj-content-pane` mit Text-Block-Pre-Parser bereit.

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
{: layout="2;ntl-hero.with-curve.with-background-fade.is-compact" }

![](https://cdn.leuffen.de//leu-stock/v2/212/125-58_gfedcba/AdobeStock_437404171.webp)
{: slot="bg" }

---
{: layout="2.5;.hero-box" }

# Check-up & Diagnostik
{: layout="3" .kicker-line data-kicker="Privatleistungen" }

Informationen zu Untersuchungen, Laborpaketen und persönlicher Beratung.

---
{: layout="2;ntl-card-row" section-style="--cols: 6;" }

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
{: .header section-class="with-image-background" }

![](https://cdn.leuffen.de//leu-stock/v2/212/125-58_gfedcba/AdobeStock_437404171.webp)
{: slot="image" }

#[nte-icon.header.bi.bi-heart-pulse aria-hidden="true"]

Informationen zu Untersuchungen und ihrem Ablauf.
{: .header }

---
{: layout="3.5;.hero-button-bar" section-class="xl:is-desktop" }

[<nte-icon class="bi bi-droplet" aria-hidden="true"></nte-icon> Laborpakete]({{ page.url | relative_url }}#laborpakete){: .btn .btn-primary }
[<nte-icon class="bi bi-heart-pulse" aria-hidden="true"></nte-icon> Untersuchungen]({{ '/themes/medic/leistungen/innere-medizin.html' | relative_url }}){: .btn .btn-primary }

---
{: layout="/;" }

## Ihr persönlicher Check-up
{: layout="ntl-2col.style-flowline" }

#[nte-icon.bi.bi-heart-pulse aria-hidden="true"]

Sprechen Sie uns an – wir beraten Sie zu den passenden Untersuchungen.

[Jetzt Termin vereinbaren]({{ '/misc/termin-redirect.html' | relative_url }}){: .btn .btn-primary }
{: .aside }
```

Die expliziten Hero-Indizes gruppieren Bild und Box gemäß der vorhandenen
[Hero-Usage][hero-usage]. Der explizite Row-Steuerblock auf Ebene 2
beendet den Hero und erzeugt keine zusätzliche Abschnittsüberschrift;
die H3 bleiben die Card-Titel.
Bei der Row bezeichnet `--cols: 6` sechs von zwölf Rasterspalten pro Card,
also zwei Cards nebeneinander; `--cols: 4` ergibt drei Cards.

## § 4 Hero mit dekorativem Bildübergang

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

`with-curve`, `with-stripes` und `with-tiles` ergänzen den Default-Hero
mit direkter `.hero-box` und `bg`. Sie funktionieren mit den vorhandenen
Profilen und mit `is-compact`.
Die strukturell andere `style-image-text/.box`-Komposition ist dadurch
nicht automatisch abgedeckt.

Die Familien `with-curve`, `with-stripes`, `with-tiles` und
`with-box-overlay` schließen einander aus. Die dekorativen Übergänge
verwenden auf schmalen Flächen den bestehenden gestapelten Aufbau.
Der Styler zeigt diese Auswahl nur bei vorhandener Box und Bild.
Breite, Padding und Fläche verwenden bestehende Hero-Box-Properties;
es entsteht keine neue Kurven- oder Farbskala.

Zweiter Einsatzfall: Einstiegsbereich einer Karriereseite mit Teamfoto,
Oberbegriff, Titel und kurzem Einführungstext. Inhalt und Bild bleiben im
Markdown; der Hero enthält keine medizinische Sonderlogik.

### § 4.3 Sechs auswählbare Übergänge

| Form | Klassen am Default-Hero | Gestaltung |
|---|---|---|
| Nach außen | `with-curve` | Bestehender auswärts gerundeter Bogen |
| Nach innen | `with-curve is-concave` | Konkaver Bogen am Bildrand |
| Weiche Welle | `with-curve is-wave` | S-förmiger Verlauf mit weicher Kante |
| Schräge Streifen | `with-stripes` | Drei deckende Bänder mit 3 / 6 / 12 px Breite und 10 px Abstand |
| Senkrechte Streifen | `with-stripes is-vertical` | Gleiche feste Maße mit vertikalen Kanten |
| Kacheln | `with-tiles` | Disjunkte quadratische Zellen: 12 × 12, 24 × 24 und 48 × 48 px |

Die vorhandene Markdown-Komposition aus § 3 bleibt gleich. Nur die
Klassen im Hero-Layout wechseln, beispielsweise:

```markdown
---
{: layout="2;ntl-hero.with-stripes.is-vertical.with-reveal.is-compact" }
```

Die Übergänge verwenden eine gemeinsame Textkomposition. Bei allen
Formen zeichnet ein Pseudo die deckende linke Fläche und die Kontur.
Bei Streifen reicht diese Fläche lückenlos bis zur ersten Streifenkante,
einschließlich des schrägen Zwischenraums. Das erste 3-px-Band geht in
die Fläche über; danach folgen 10 px Bild, das 6-px-Band, 10 px Bild
und das 12-px-Band. Formmasken und Clip-Pfade betreffen die Dekoration.
Beim gemeinsamen Hintergrund-Fade nach § 4.6 bleibt der gesamte
Textbereich vollständig deckend. Flächenfarben, Typografie und
Boxabstände verwenden die vorhandenen Tokens.
Es entstehen keine medizinischen Sonderstyles und keine zusätzlichen
Autoren-Wrapper. Osmans bestehende Desktop-Overlay-Dekoration muss die
expliziten Übergänge aussparen, damit sie deren Pseudofläche nicht ersetzt.

Die [Vergleichsseite](../docs/pages/bausteine/hero/uebergaenge.md) zeigt alle
Formen mit demselben Bild sowie die drei Animationsbeispiele und die
mobile Bild-Ausblendung. Innenbogen und bewegte schräge Streifen erhalten
jeweils einen Hintergrund-Fade mit zwei folgenden Cards; eine Card zeigt
das Overlay ohne Bild. Die Privatleistungen-Seite bleibt das medizinische
Anwendungsbeispiel.

Die Streifenbreiten werden horizontal gemessen. `--hero-stripe-width`
setzt die Grundbreite (3 px), `--hero-stripe-gap` die offenen Abstände
(10 px). `--hero-stripe-slant` setzt den horizontalen Versatz der oberen
gegenüber der unteren Bandkante (64 px, begrenzt auf 0–160 px). Diese
Neigungssteuerung verwendet eine Länge über die gesamte Bildhöhe
einschließlich Hintergrundverlängerung; der seitliche Platzbedarf wächst
bei längerem Text nicht mit der Höhe. `is-vertical` setzt den Versatz
auf null.

`--hero-tile-size` setzt Breite und Höhe der kleinsten Zelle (12 px).
Die weiteren Quadrate sind in beiden Achsen 2× und 4× so groß; ihre
vertikalen Perioden betragen 24, 48 und 96 px. Jede getrennte Spalte
wechselt zwischen Fläche und Bild; die mittlere beginnt mit Bild.
Die Maskenwerte sind nur 0 oder 1, und die Spalten überlappen sich nicht.
Unterschiedliche Größen besitzen eigene Zeilengrenzen. Am Hero-Ende
dürfen Randzellen angeschnitten sein; die Inhaltshöhe bleibt natürlich.

### § 4.4 Zurückhaltende CSS-Animationen

| Option | Verhalten | Grenze |
|---|---|---|
| `with-reveal` | Bild baut sich in etwa 0,9 Sekunden von rechts auf; Streifen gleiten in ihre Endposition; das Kachelraster bleibt fest | Für alle sechs Formen, einmal je Animationsinstanz |
| `with-motion` | Abstände pendeln im 16-Sekunden-Zyklus zwischen 0,6× und 1,6×, bei 10 px also 6–16 px | Nur Streifen; Bandbreiten, Deckkraft und Textfläche bleiben fest |
| Beide kombiniert | Initialer Aufbau plus anschließende Randbewegung | Zwei getrennte CSS-Animationsplätze |
| Hover/Fokus innerhalb des Hero | Dauerbewegung pausiert | Einmaliger Aufbau läuft zu Ende |
| Mobile/Tablet oder reduzierte Bewegung | Statische, vollständig sichtbare Darstellung | Keine versteckten Inhalte durch fehlende Animation |

Die Abstandsmotion verändert die offenen Spalten zwischen den Streifen,
ohne deren Breite oder Deckkraft zu verändern. Die Textbox reserviert
von Anfang an den maximalen Rand; ihr Inhalt bewegt sich nicht mit.
Beim Reveal bleibt die linke Pseudokante fest mit der Textfläche verbunden;
nur die rechte Kontur erhält den animierten Versatz. Auch während des
Aufbaus bleibt der Bereich links der ersten Kante vollständig deckend.
Tile-Motion entfällt nach der Nutzerkorrektur vorerst vollständig. Bei
`with-tiles.with-reveal` wird nur das Bild aufgebaut.

Native CSS-Animationstrigger starten den Aufbau beim ersten Eintritt in
den sichtbaren Bereich, sofern der Browser alle dafür verwendeten
Properties unterstützt. Der Fallback startet beim Rendern. Ohne
JavaScript gibt es keinen dauerhaften „bereits gezeigt“-Speicher:
ein neuer Animationszustand, beispielsweise nach Aus-/Einschalten des
Modifiers oder nach einem Wechsel von Mobile zurück zu Desktop, kann
den Aufbau erneut starten. Die Klassen bleiben vollständig CSS-basiert.

Gestalterische Referenzen sind der
[Slice Revealer von Codrops](https://tympanus.net/codrops/2018/02/06/slice-revealer/)
für das versetzte Aufdecken und das
[Grid-Stagger-Beispiel von Motion](https://motion.dev/examples/js-stagger-grid)
als ursprüngliche Kachelreferenz. Nach der Nutzerkorrektur bleibt das
Schachbrett statisch. Es wird keine Animationsbibliothek eingebunden.
Technische Grundlagen:
[CSS-Masken](https://www.w3.org/TR/css-masking-1/),
[typisierte CSS-Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@property),
[Animation Triggers](https://www.w3.org/TR/2026/WD-animation-triggers-1-20261020/)
und [Reduced Motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion).

### § 4.5 Allgemeine Option für den mobilen Bildbereich

`is-image-hidden-mobile` gilt für `style-default`, `style-image-text`,
`style-editorial` und `style-campaign`. In `mode="mobile"` und
`mode="tablet"` entfallen der direkte `bg`-Slot und seine reservierte
Höhe. Text, Box, Formulare und Footer bleiben sichtbar und bestimmen die
Höhe. Auf Desktop erscheint das Bild weiterhin.

```markdown
---
{: layout="2;ntl-hero.with-curve.is-image-hidden-mobile.is-compact" }
```

Die Option lässt sich auch mit `with-box-overlay`, `with-glass` und
`is-overlapping` kombinieren. Die überlappende Image-Text-Box kehrt in
den normalen Textfluss zurück; Campaign verwendet auf Tablet den
vorhandenen kompakten Mobile-Abstand. Bilder im Content und Footer
bleiben unberührt. Ohne `bg` verändert der Modifier nichts.
CSS-Ausblenden ist keine Zusage, dass der Browser die Bilddatei nicht lädt.


### § 4.6 Hintergrund-Fade unter folgenden Cards

`with-background-fade` verlängert auf Desktop das vorhandene Bild und
die gewählte Kontur um `--hero-background-fade-height` (Default `20rem`).
Die konkave Kurve und die Streifen setzen sich über die ursprüngliche
Hero-Unterkante hinweg fort. Bild und Kontur werden erst zusammengezeichnet
und dann gemeinsam bis zur Seitenfläche ausgeblendet; dadurch entsteht
kein Bilddurchschlag unter der deckenden linken Fläche. Hero-Höhe,
Abschnittsabstände und Folgeinhalte bleiben im normalen Flow.

Der vorhandene `root`-Part trägt eine gemeinsame Maske über Hero-Höhe
plus Verlängerung. Sie ist bis zur natürlichen Hero-Unterkante vollständig
deckend und erreicht erst am Ende der Verlängerung null. `mask-clip: no-clip` erhält den gemalten Überlauf;
der Textbereich bleibt vollständig
sichtbar. Die bestehenden Formmasken von Kurven und Kacheln werden
unverändert innerhalb dieser Gruppe gezeichnet.
[CSS Masking §§ 7.5 und 7.10](https://www.w3.org/TR/css-masking-1/#the-mask-clip)
beschreibt Masken-Überlauf und gemeinsame Komposition.

Die folgende Card-Row beginnt mit einem Trennblock auf Ebene 2 statt
einer zusätzlichen Überschrift. Ihre Flächen liegen über dem Bildauslauf.
Der Hero und die folgenden Geschwister erhalten dafür passende isolierte
Zeichenkontexte; `position` der Folgeabschnitte wird nicht verändert.
Ein eigener deckender Abschnittshintergrund verdeckt das Bild weiterhin.

Die Option ist mit jeder seitlichen Form kombinierbar. Streifenabstände
und Reveal bewegen die durchgehende Kontur über ihre gesamte Höhe;
die linke Fläche bleibt geschlossen. Auf Mobile/Tablet entfällt die
Verlängerung; `is-image-hidden-mobile` bleibt wirksam. Ohne Bild hat der
Modifier keine Wirkung. Eine größere Hintergrundhöhe kann den Bildausschnitt
unter `object-fit: cover` verändern.

[Usage und vollständiges Markdown](../theme/elements/ntl-hero/_with-background-fade.usage.md)

## § 5 Card-Header mit Icon und natürlichen Kopfbereichen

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

### § 5.3 Entscheidung zur Headerhöhe

Verbindlicher Stand nach der Nutzerentscheidung vom 18. Dezember 2026:
Jede Card behält ihre natürliche Headerhöhe. Marker, Titel, Kurztext und
Abstände bestimmen den Platzbedarf; bei längeren Texten kann der Content
benachbarter Cards unterschiedlich hoch beginnen. Die automatische
Angleichung je Kartenreihe entfällt.

| Fall | Verbindliches Verhalten |
|---|---|
| Zwei/drei Cards nebeneinander | Jeder Header folgt seinem Inhalt; keine gemeinsame Contentkante zugesichert |
| Vier Cards mit Umbruch | Bestehendes Flex-Wrap und Zwölfspaltenbreiten bleiben erhalten |
| Eine Card pro Zeile | Natürliche Headerhöhe ohne reservierte Leerfläche |
| Fontwechsel, längerer Kurztext, Größenänderung | Normaler CSS-Reflow ohne Messung oder Höhenzuweisung |
| Versteckte oder entfernte Card | Vorhandener Layout-Flow; keine gespeicherten Mindesthöhen |
| Verschachtelte Row | Unabhängige Komposition mit natürlichen Headerhöhen |

Ein durchgängiger Grid-/Subgrid-Aufbau könnte gemeinsame Headertracks
bereitstellen. Dafür müssten das Row-Flexlayout sowie die Kette aus
Card-Host, optionalem Link-Wrapper und Card-Wrapper umgestellt werden.
Min-/Max-Breiten, Umbrüche, zentrierte unvollständige Reihen und leere
Bild-/Footerregionen bräuchten einen neuen Layoutvertrag. Dieser Umbau ist
nach der Nutzerentscheidung nicht Teil des Auftrags.
[Row-Layout][row-css] · [Card-Struktur][card-source]

Die CSS-Komposition für Icon beziehungsweise Badge neben Titel und
Kurztext aus § 5.2 bleibt bestehen. Der
`CardHeaderAlignmentController`, das Mixin `with-aligned-headers()`
und ihre Theme-Einbindung entfallen. Die Headerkoordinierung aus
[Nextrap-PR #263][withdrawn-alignment-pr] gehört nicht mehr zur Umsetzung;
eine neue Equal-Header-API wird nicht benötigt.

### § 5.4 Vollständige Overlay-Card

`with-image-background` legt ein Overlay über die gesamte Card-Fläche.
Ein vorhandener `image`-Slot liegt dahinter; ohne Bild wirkt das Overlay
auf dem normalen Card-Hintergrund. Header, Content und Footer bleiben
darüber im normalen Flex-Flow. Inhalt und Row bestimmen die Card-Höhe;
Mobile verwendet dieselbe Komposition ohne leere Bildzeile.

Der Modifier gilt direkt an jeder `nte-card`, unabhängig vom Parent
und dessen Style. Seine lokale Bildkomposition erhält Vorrang vor den
Row- und Profilvorgaben; die umgebende Reihe behält ihre Rasterbreiten
und Abstände. Er ist alternativ zu `with-image-overlay`,
`with-image-fullsize` und `with-image-bleed`. Das bestehende Image-Overlay
überlagert weiterhin nur Bild und Content. [geändert]

`--overlay-background` steuert Farbe oder Verlauf, standardmäßig mit
72–88 Prozent `--nt-dark`. Alpha im Farbwert bestimmt die Deckkraft;
`--nt-text` steuert Text, Heading, Icon und Links, standardmäßig mit
`--nt-text-on-dark`. Overlay- und Textfarbe bleiben ohne Bild im Styler
verfügbar. Die normale Grundfläche sowie Padding, Gap, Radius, Rahmen
und Shadow bleiben einstellbar. Die Bild-Aspect-Ratio ist hier wirkungslos
und wird ausgeblendet. Bei neuen Farben oder Bildern Lesbarkeit prüfen.

Die Card „Unsere Diagnostik“ in § 3 und auf der Medic-Demoseite zeigt die
Variante. Sie verwendet `section-class="with-image-background"` und
einen Bildabsatz mit `slot="image"`; `.header` am Titel bleibt erhalten.
Auf der Hero-Vergleichsseite verwendet „Farbfläche ohne Bild“ denselben
Modifier ohne Bildabsatz und einen farbigen Verlauf.

[Usage und Markdown](../theme/elements/nte-card/_with-image-background.usage.md)

### § 5.5 Card-eigene Modifier und Highlight-Aufbau

`is-highlighted`, `with-image-background`, die vorhandenen Image- und
Bleed-Modifier sowie `aside` stehen direkt an der Card bereit.
Ein Wechsel zwischen eigenständiger Card, Default-, Pricing-, Stories-
oder anderer Row schaltet sie nicht ab. Die besonderen `is-featured`-
Kompositionen und `--cols` behalten ihren jeweiligen Layoutvertrag. [neu]

Der gemeinsame Layer `themes.modifiers` folgt den Element-, Layout- und
Profilregeln. Dadurch gewinnt die explizite Card-Entscheidung unabhängig
von spezifischeren Parent-Selektoren. `website`- und Inline-Overrides
bleiben darüber. Der zentrale Theme-Entry lädt die Card-Registrierung
einmal; die Styles verwenden vorhandene öffentliche Nextrap-Mixins. [neu]

`is-highlighted` hebt die gesamte Card auf 105 Prozent an und ergänzt
einen dezenten Schatten aus vorhandenen Tokens. Unterstützt der Browser
native CSS-Sichtbarkeitstrigger mit der vollständigen Crossing-Range,
beginnt sie erst bei vollständiger Sichtbarkeit mit normaler Größe
und ohne zusätzlichen Schatten. In etwa 0,45 Sekunden erreicht sie die
Hervorhebung. Inhalt und Link bleiben sichtbar.
`play-once` erhält den Endzustand beim Verlassen und erneuten Eintritt.
Reduced Motion oder fehlende Trigger-Unterstützung liefern eine statische
Hervorhebung ohne vorzeitig gestartete Ersatzanimation. [neu]

Die Aktivierungsgrenzen `entry-crossing 100% exit-crossing 0%` verlangen,
dass die Unterkante bereits innerhalb des sichtbaren Bereichs liegt und
die Oberkante noch nicht hinausgerollt ist. Teilweise sichtbare Cards
bleiben bei normaler Größe ohne zusätzlichen Highlight-Schatten.
Ist die Card höher als der sichtbare Bereich, gibt es keinen passenden
Aktivierungsbereich; sie baut die Hervorhebung nicht auf. [neu]

Der native `view()`-Trigger bezieht sich auf den nächsten Scrollcontainer.
Bei normalen Cards ist das der Dokument-Viewport. Mobile Card-Rows mit
`with-horizontal-flow` bleiben statisch hervorgehoben, weil ihre lokale
Scrollfläche sonst bereits außerhalb des Viewports auslösen würde.
Entfernen und erneutes Setzen der Klasse kann eine neue Animationsinstanz
erzeugen. Es wird kein zusätzlicher Controller und keine neue Abhängigkeit
eingebunden. [neu]

```markdown
## Persönliche Beratung
{: layout="nte-card.is-highlighted.with-image-background" .header
   section-style="--overlay-background: rgb(20 45 70 / 85%);" }

Alle Fragen und nächsten Schritte im Überblick.
```

Dieser eigenständige Baustein benötigt weder Bild noch Card-Row.
Die Vergleichsseite zeigt ihn zusätzlich zur hervorgehobenen Card in
einer Reihe. [neu]

[Card-Modifier](../theme/elements/nte-card/_modifiers.usage.md) ·
[Highlight-Vertrag](../theme/elements/nte-card/_is-highlighted.usage.md)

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

Anpassungen an `style-pricing` im Implementierungs-PR:

- Getönter Header mit ruhiger, zur Card passender Rundung; Titel links,
  Marker in derselben führenden Position wie bei Informationskarten.
  Die rechte Iconposition der Vorlage benötigt keinen Sonderstil.
- Preis deutlich hervorheben; Preis und Leistungslisten schließen an den
  natürlichen Header der jeweiligen Card an. Mehrzeilige Titel dürfen den
  Contentstart verschieben; feste Headerhöhen werden nicht gesetzt.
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
Der Laborlink enthält die URL der aktuellen Seite und zielt auf § 7;
dadurch bleibt er auch mit dem vorhandenen Base-URL-Vertrag auf dieser Seite.
Der zweite Link führt zu einer vorhandenen Detailseite: 

```markdown
---
{: layout="3.5;.hero-button-bar" section-class="xl:is-desktop" }

[<nte-icon class="bi bi-droplet" aria-hidden="true"></nte-icon> Laborpakete]({{ page.url | relative_url }}#laborpakete){: .btn .btn-primary }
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
| Hero-Übergänge | Drei Familien, passende Formuntervarianten, `with-reveal`, bei Streifen `with-motion` | Nur Default mit direkter Box und `bg`; exklusive Familien, keine wirkungslosen Zusatzoptionen |
| Hero-Geometrie | `--hero-stripe-width`, `--hero-stripe-gap`, `--hero-stripe-slant`, `--hero-tile-size` | Nur bei sichtbarem Desktop-Übergang; Neigung bei `is-vertical` ausblenden |
| Hero-Hintergrund-Fade | `with-background-fade`, bei aktivem Desktop-Modifier `--hero-background-fade-height` | Default-Hero mit `bg`; unabhängig von den Form-Gruppen |
| Hero-Bild | `is-image-hidden-mobile` bei vorhandenem `bg` in allen vier Styles | In Mobile/Tablet unwirksame Höhen-, Hintergrund- und Boxbreiten-Regler ausblenden |
| Flowline | `style-flowline`, Fläche, Padding, Gap, Radius, Breakpoint | Keine Spalten-/Sticky-/Breakout-Option ohne Wirkung in dieser Komposition |
| Card-Header-Icon | Vorhandenes `--nte-icon-size` und wirksame Farbe | Nur am tatsächlichen Icon; keine gemeinsame Headerhöhe als Autorenwert |
| Card | Vorhandene Fläche, Rahmen, Radius, Padding und Gap | Headerdarstellung folgt Inhalt und Parent; `style-parent` erhalten |
| Overlay-Card | `with-image-background`, `--overlay-background` und `--nt-text`; exklusive Bildkompositionen | Direkt an jeder Card, mit oder ohne Bild; wirkungslose Bildratio und Image-Bleed ausblenden [geändert] |
| Card-Modifier | `is-highlighted`, Image-/Bleed-Modifier und `aside` | Unabhängig vom Parent; layoutgebundene Featured-Komposition und Spaltenbreite bleiben im jeweiligen Kontext [neu] |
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
[Bestehendes Styler-Proposal, § 7](2026-12-17-umschaltbare-elementstile.md)

## § 11 Umsetzungsschritte und Zuständigkeiten

### § 11.1 Gemeinsame Komponenten beibehalten

| Bestehende Komponente | Verwendung in dieser Umsetzung | Grenze |
|---|---|---|
| NTE `nte-card` | Vorhandene Slots und Parts für die CSS-Headerkomposition verwenden; Link-, Empty- und Bleed-Semantik erhalten | Keine gemeinsame Headerhöhe oder neue Messlogik |
| NTL `ntl-card-row` | Bestehendes Flex-Wrap mit Zwölfspaltenbreiten und natürlichen Card-Headern weiterverwenden | Kein Grid-Umbau für die entfallene Angleichung |

Die Änderung bleibt in den Theme-Styles. Der Autorenvertrag verwendet
weiterhin das Kramdown aus §§ 3 und 5. Für die Headerdarstellung wird
keine zusätzliche Nextrap-Funktion übernommen; die Entscheidung aus
§ 5.3 ersetzt die zuvor vorgesehene Headerkoordinierung.

### § 11.2 ThemeJS2-Dateien im Implementierungs-PR

Die Tabelle beschreibt den freigegebenen Umfang von PR #135 einschließlich
der ausdrücklich späteren Seitenkonsolidierung. Styles, Styler-Anpassungen
und Landingpage sind inzwischen im PR enthalten; die Headerkoordination
wird gemäß § 5.3 zurückgenommen.

| Bereich | Konkrete Dateien | Änderung |
|---|---|---|
| Hero | `theme/elements/ntl-hero/_image-transition.scss`; je SCSS/Usage für `with-curve`, `is-concave`, `is-wave`, `with-stripes`, `is-vertical`, `with-tiles`, `with-reveal`, `with-motion`, `is-image-hidden-mobile`, `with-background-fade`; `ntl-hero.scss`, `ntl-hero.usage.md`, `ntl-hero.styler.ts`, `classes/hero-box.styler.ts` | Gemeinsame Dekoration, sechs Formen, optionale Bewegung, allgemeine Bild-Ausblendung, Hintergrund-Fade und wirksame Controls |
| Hero-Profil | `theme/variants/_variant-osman.scss` | Bestehende Desktop-Overlay-Geometrie nimmt explizite Übergänge aus |
| Hero-Dokumentation | `docs/pages/bausteine/hero/uebergaenge.md`, `docs/index.md`, `skills/themejs2-usage/references/hero-and-composition.md`, `ntl-elements.md` | Vergleichsseite, Markup und wiederverwendbare Verträge |
| Hero-Verifikation | `.github/workflows/deploy-pages-on-pull-request.yml` | DOM-/Geometrie-Probe prüft gemeinsame Kontur- und Bildunterkante, Fade-Maske, Streifenmaße und Motion, Quadratgrößen, Overlay mit/ohne Bild und mobile Bild-Ausblendung; Build und Deploy behalten eindeutigen Artifact-Namen |
| Card | `theme/elements/nte-card/_baseline.scss`; `_header.scss`; `_with-image-background.scss` und Usage; `_style-default.usage.md`; `nte-card.scss`, `nte-card.usage.md`, `nte-card.styler.ts` | Natürlicher Icon-/Badge-Header, Overlay mit optionalem Bild und Card-eigene Modifier einschließlich Viewport-Highlight [geändert] |
| Default-Row | `theme/elements/ntl-card-row/_style-default.scss` und `_style-default.usage.md` | Headerkomposition und Flexlayout erhalten; `aside` als Card-eigene Flächenoption registrieren [geändert] |
| Card-Modifier | `theme/elements/nte-card/_modifiers.scss`, `_is-highlighted.scss` mit Usages; `theme/index.scss`; Development-Skill und Framework § 2 | Gemeinsame späte Registrierung, vorhandene Nextrap-Mixins, nativer Highlight-Aufbau und synchronisierter Layer-Vertrag [neu] |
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
auf einzelnen Seiten.

### § 11.3 Abgewogene Alternativen

| Alternative | Bewertung |
|---|---|
| Nur bestehende Kompositionen unverändert einsetzen | Kleine Arbeit, erreicht Kurvenfläche, kompakte Line und Icon-/Text-Header jedoch nicht |
| Für jede Vorlage eigene Card-/Hero-/CTA-Varianten anlegen | Mehr Auswahl und Pflege; dieselben Slots und Flächen würden mehrfach definiert |
| Neue `ntl-flowline`- oder Spezial-Card-Komponenten bauen | Für den gezeigten Content-Vertrag unnötig; vorhandene Slots genügen |
| Hero-Übergänge und Flowline plus gezielte Bestandsverbesserung | Empfohlen; alle Hero-Formen verwenden dieselbe Komposition und kombinierbare Modifier |

## § 12 Prüfung, Grenzen und Entscheidungsstand

### § 12.1 Abnahmekriterien für die Umsetzung

| Prüfung | Erwartung |
|---|---|
| 320, 390, 768 und 1440 CSS-Pixel; zusätzlich direkt vor/nach den tatsächlichen Breakpoints | Kein Seitenoverflow, Text und Fokusrahmen sichtbar, CTA auf schmalen Flächen unter dem Text |
| Zwei/drei Cards, vier Cards mit Umbruch, eine Card | Natürliche Headerhöhen; unveränderte Flexbreiten und Umbrüche; keine reservierte Leerhöhe oder synchronisierten Contentstarts |
| Ein-/dreizeilige Titel, ein-/zweizeilige Einleitung, fehlender Kurztext, große Icons | Header wächst aus Inhalt; Marker bleibt proportional und ohne Verzerrung |
| Font-/Profilwechsel, verspätetes Laden der Icon-/Textfonts | CSS-Reflow passt die natürlichen Größen an; keine abgeschnittenen Inhalte |
| Cards mit Link, Footer, Bild, leeren Slots und verschachtelten Reihen | Bestehende Klick-, Bleed- und Slot-Verträge bleiben erhalten |
| Pricing mit zwei bisherigen und drei neuen Paketen | Preis, Liste und Footer bleiben lesbar; keine doppelten Marker oder Spacing-Sprünge |
| Flowline mit/ohne Icon und Aktion, langem Buttonlabel und 200 % Textvergrößerung | Text bleibt vollständig, Aktion bricht um beziehungsweise steht darunter |
| Medic-Defaults, weiteres Color-/Font-Profil und Dark Scheme | Gleiche Struktur bei passenden Flächen-/Textrollen; kein festes Creme/Navy im Element-Style |
| Jede angebotene Styler-Option | Sichtbare Ziel-Property ändert sich; Export reproduziert die Änderung; Reset stellt Ausgangszustand her |
| Neue Seite und spätere Entfernung von Behandlungen | Genau eine zusätzliche Leistungs-Landingpage, korrekte Navigation und keine internen toten Links |
| Hero-Vergleich | Sechs Formen; links durchgehend deckende Streifenfläche, 6/12-px-Bänder und 10-px-Spalten; binäre quadratische Zellen mit 1×/2×/4×-Seitenlängen |
| Hintergrund-Fade | Bild und Kontur bis zur gemeinsamen Unterkante verlängert und gemeinsam ausgeblendet; kein Bruch bei konkaver Kurve oder Streifen; Textbereich vollständig deckend; Cards im normalen Flow darüber; Mobile ohne Verlängerung |
| Overlay-Card | Mit/ohne Bild bei Parent-Wechseln wirksam; Header, Content und Footer über dem Overlay im normalen Flow; explizite Text-Bleeds bleiben nutzbar; kein Avatarrest oder heller Pricing-Header [geändert] |
| Card-Highlight | Eigenständig und in Rows gleich wirksam; nativer Trigger wartet außerhalb und bei teilweiser Sichtbarkeit; Start erst vollständig sichtbar, kein Start bei übergroßer Card; Reduced Motion, fehlende Unterstützung und mobile Horizontal-Reihen bleiben statisch; Entfernen der Klasse stellt den vorherigen Zustand wieder her [neu] |
| Animation | Aufbau und Dauerbewegung getrennt; Reduced Motion liefert statische Enddarstellung; Hover/Fokus pausiert Dauerbewegung |
| Mobile Bild-Ausblendung | Alle vier Styles einschließlich Overlay/Glass/Overlap ohne Bildreserve; Desktop stellt das Bild wieder her |

### § 12.2 Prüfung dieses Proposals

Geprüft wurden Quellen, Slots, Klassen, öffentliche Parts, Styles,
Styler-Discovery und der Medic-Seitenbestand. Die Markdown-Beispiele
wurden gegen den vorhandenen Content-Pane- und Slot-Vertrag abgeglichen.
Hero, Flowline, CSS-Card-Header und Privatleistungen-Seite sind in PR #135
implementiert. Der bereinigte Stand ohne Headerkoordinierung wurde in CI und in der
Vorschau geprüft. Die neuen Übergänge und die Bild-Ausblendoption werden
mit dem erweiterten vorhandenen Probe am aktuellen PR-Head geprüft.
Die jüngste Revision entkoppelt die Darstellungsmodifier der Card von
ihrem Parent und ergänzt den Highlight-Aufbau erst bei vollständiger
Sichtbarkeit.
Die Vergleichsseite zeigt eine eigenständige Card sowie die Kombination
mit Overlay innerhalb einer Reihe. [geändert]

Beim Gegenlesen wurden das Header-Routing über `.header`, die Grenzen
der verschachtelten Button-Gruppe und die getrennte Behandlung von
Kassen-Check-up und Privatleistungen geprüft. Die zuvor vorgesehene
Headerkoordinierung wird gemäß § 5.3 nicht übernommen.

Quellstand der ursprünglichen Bestandsanalyse: ThemeJS2
`5d8c691a686ade358813a9b0af60c8a52ca2b755`, Nextrap
`9b1bbd695a0d033ab0eb114314f203fedb9659a9`.
Die eingebundenen Skills-Submodule entsprachen bei diesem Abgleich den
Remote-Ständen. Diese Revision baut auf ThemeJS2-PR #135 am Commit
`57de1c25b5d001bc1d3ffdcc1374b37b0ff7cfdc` auf. Dessen Hintergrund-Fade
und bildlose Overlay-Card sind im Workflow 50314838804 erfolgreich geprüft.
Die neuen Card-Modifier und der Sichtbarkeitsaufbau folgen darauf.
Build und betroffene Demos werden am neuen PR-Head geprüft; konkrete
Ergebnisse stehen im PR. [geändert]

**Freigegeben sind die Hero-Übergänge mit optionalen CSS-Animationen
und mobiler Bild-Ausblendung, der Hintergrund-Fade, die vollständige
Overlay-Card, die Flowline, Card-Header mit natürlicher Höhe und eine
zusätzliche Privatleistungen-Seite.**
Die automatische Headerkoordinierung entfällt. Die Konsolidierung von
Behandlungen bleibt eine Empfehlung für den späteren Seitenumbau.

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
