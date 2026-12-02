# Ärzte: Seitenvorlagen und Bausteine

Nutze diese Übersicht, um Inhalte aus `docs/content/aerzte/` auszuwählen.
Lade nur benötigte Vorlagen und Usage-Dateien. Die folgenden Links beziehen
sich auf das ThemeJS2-Paket; übernommene Inhalte gehören in die Dokumentwurzel
des Kundenprojekts. Demo-Angaben sind keine bestätigten Kundendaten.

[Seitenvorlagen](#seitenvorlagen) ·
[Inhalte und Tabellen](#einzelne-inhalte-und-tabellen) ·
[Inhaltsbausteine](#inhaltsbausteine) ·
[Frame und Includes](#frame-und-wiederverwendbare-includes)

## Seitenvorlagen

| Vorlage | Enthaltene Inhalte / Verwendung |
| --- | --- |
| [Startseite](index.md) | Hero, Online-Services, Meldungen, Sprechzeiten, Leistungen, Team, FAQ und Kontakt |
| [Leistungen](leistungen.md) | Leistungsabschnitte, Accordions und Kontakt-CTA |
| [Hausarzt: Übersicht](leistungen/hausarzt-uebersicht.md) | Vorsorge, hausärztliche Versorgung, IGeL und Diagnostik; ältere Layoutsyntax |
| [Hausarzt: Diagnostik](leistungen/hausarzt-diagnostik.md) | Herz/Lunge, Ultraschall und Labor; ältere Layoutsyntax |
| [Hausarzt: Vorsorge](leistungen/hausarzt-vorsorge.md) | Vorsorge, IGeL, Familie und DMP; ältere Layoutsyntax |
| [Über uns](ueber-uns.md) | Praxisvorstellung und Mitarbeiterkarten mit Bildplatzhaltern |
| [Praxis](praxis-gallery.md) | Bisher nur Kontakt-CTA; noch keine Galerie |
| [Kontakt & Anfahrt](kontakt-anfahrt.md) | Adress-Include, Anfahrtsbeschreibungen und Formularfelder |
| [Karriere](karriere.md) | Stellenanzeige im Accordion und Bewerbungsfelder |
| [Downloads](downloads.md) | Einstieg für Dokumente und externe Links; eigene Downloads ergänzen |
| [Online-Services](service/index.md) | Linkübersicht der Service-Seiten |
| [Ablauf & Kosten](service/info-privatpraxis.md) | Behandlungsablauf und Kostenbeispiele für eine Privatpraxis |
| [Anmeldung](service/online-anmeldung.md) | Anfragefelder für neue Patienten |
| [Bewertung](service/online-bewertung.md) | Bewertung und Verbesserungsvorschläge |
| [Heilmittelverordnung](service/online-heilmittelverordnung.md) | Anfragefelder für wiederholte Verordnungen |
| [Patienteninformationen](service/online-patienteninformation.md) | App, Dokumente, Notfallhinweise, Sprechzeiten und FAQ |
| [Rezept](service/online-rezept.md) | Anfragefelder für Wiederholungsrezepte |
| [Termin](service/online-termin.md) | Terminanfrage und Auswahl des Termingrunds |
| [Überweisung](service/online-ueberweisung.md) | Fachrichtung und Grund einer Überweisungsanfrage |
| [VCard](service/online-vcard.md) | Kontaktdaten und Nachrichtenfelder; kein VCF-Download |
| [Videosprechstunde](service/online-videosprechstunde.md) | Erklärung und Anfragefelder |
| [Zuweiser](service/online-zuweiser.md) | Rückruf- und Kontaktanfragen anderer Praxen |

Die drei Hausarzt-Vorlagen unter `leistungen/` enthalten noch
`layout="use: …"`; `hausarzt-uebersicht.md` zusätzlich alte Metadaten im
Seiteninhalt. Bei beauftragtem Neuaufbau daraus Inhalte übernehmen und mit
der unten verlinkten aktuellen Baustein-Syntax umsetzen; genau einen
Front-Matter-Block verwenden. Bestehende Kundenseiten nicht allein wegen
dieser Altvorlagen migrieren.

Formularfelder allein ermöglichen keinen Versand. Verwende eine vorhandene
Formularanbindung des Kundenprojekts; ein deaktiviertes Demo-Formular bleibt
ohne konfigurierte Anbindung deaktiviert.

## Einzelne Inhalte und Tabellen

| Gesuchter Inhalt | Quelle |
| --- | --- |
| Leistungs-Karten | [Startseite: Unsere Leistungen](index.md#unsere-leistungen) |
| Meldungen und Sprechstundenzeiten | [Startseite: Aktuelles](index.md#aktuelles), [Sprechstundenzeiten](index.md#sprechstundenzeiten) |
| Teamkarten und Personenplatzhalter | [Über uns: Mitarbeiter](ueber-uns.md#mitarbeiter) |
| FAQ | [Startseite: Häufig gestellte Fragen](index.md#häufig-gestellte-fragen) |
| Stellenangebot | [Karriere: Aktuelle Jobangebote](karriere.md#aktuelle-jobangebote) |
| Kontakt-CTA | [Leistungen: Beratungstermin](leistungen.md#jetzt-beratungstermin-vereinbaren) |
| Adressdaten | [Adress-Include](../../_includes/components/contact/address.html) |
| Öffnungszeiten aus Stammdaten | [Öffnungszeiten-Include](../../_includes/components/site/opening-hours.html), [Demo](../../pages/bausteine/kontakt/kontaktbausteine.md#sprechzeiten) |
| Einfache Markdown-Tabelle | [Tabellen-Beispiel](../../../theme/elements/table/table.usage.md#beispiel) |
| Sprechzeiten-Tabelle | [Style `style-open-hours`](../../../theme/elements/table/_style-open-hours.usage.md#markdown) |
| Lebenslauf / berufliche Stationen | [Style `style-timeline`](../../../theme/elements/table/_style-timeline.usage.md#markdown) |
| Stockfotos und Personenplatzhalter | [Bildvorlagen im Root](../../../bildvorlagen-stockfotos.md); Auswahl und Kundenschutz nach [Bildregeln](../../../skills/themejs2-usage/references/page-specific-rules/references/images.md) |

## Inhaltsbausteine

Die Usage-Dateien beschreiben Syntax, Slots und Modifier. Pro Instanz
höchstens eine `style-*`-Klasse verwenden; den automatischen NTL-/NTE-Default
im Markdown weglassen.

| Baustein | Verwendung / verfügbare Styles |
| --- | --- |
| [`ntl-2col`](../../../theme/elements/ntl-2col/ntl-2col.usage.md) | Zweispalter; vollständige Style-Tabelle in der Referenz, unter anderem CTA, FAQ, Formular, Hero und Testimonial |
| [`ntl-hero`](../../../theme/elements/ntl-hero/ntl-hero.usage.md) | Hero mit Default, Image-Text, Editorial und Campaign; zusätzlich [`style-dommer`](../../../theme/elements/ntl-hero/_style-dommer.usage.md) |
| [`ntl-card-row`](../../../theme/elements/ntl-card-row/ntl-card-row.usage.md) | Kartenreihe; [Default](../../../theme/elements/ntl-card-row/_style-default.usage.md), [Ribbon](../../../theme/elements/ntl-card-row/_style-ribbon.usage.md), [Feature-Liste](../../../theme/elements/ntl-card-row/_style-feature-list.usage.md), [Footer](../../../theme/elements/ntl-card-row/_style-footer.usage.md), [Kennzahlen](../../../theme/elements/ntl-card-row/_style-metrics.usage.md), [Preise](../../../theme/elements/ntl-card-row/_style-pricing.usage.md), [Stories](../../../theme/elements/ntl-card-row/_style-stories.usage.md), [Testimonials](../../../theme/elements/ntl-card-row/_style-testimonial.usage.md), [Timeline](../../../theme/elements/ntl-card-row/_style-timeline.usage.md), [Tool-Galerie](../../../theme/elements/ntl-card-row/_style-tool-gallery.usage.md) |
| [`ntl-columns`](../../../theme/elements/ntl-columns/ntl-columns.usage.md) | Inhaltsaufteilung mit optionaler Seitenspalte |
| [`nte-card`](../../../theme/elements/nte-card/nte-card.usage.md) | Einzelne Karte mit Inhalt und optionalem Footer |
| [`nte-slider`](../../../theme/elements/nte-slider/nte-slider.usage.md) | Slides aus Unterabschnitten, `style-editorial` |
| [`nte-accordion`](../../../theme/elements/nte-accordion/nte-accordion.usage.md) | Aufklappbare Inhalte; Default, FAQ und Process |
| [`nte-accordion-item`](../../../theme/elements/nte-accordion-item/nte-accordion-item.usage.md) | Einzelner Accordion-Eintrag, `style-summary-end` |
| [`nte-input`](../../../theme/elements/nte-input/nte-input.usage.md) | Formularfelder; Formularziel im Kundenprojekt konfigurieren |
| [`nte-consent-blocker`](../../../theme/elements/nte-consent-blocker/nte-consent-blocker.usage.md) | Externe Inhalte nach Zustimmung aus vorhandenem Template laden |
| [`leuffen-announcements`](../../../theme/elements/leuffen-announcements/leuffen-announcements.usage.md) | Meldungen aus der vorhandenen Open-Hours-Anbindung |
| [`table`](../../../theme/elements/table/table.usage.md) | Native Tabellen, Öffnungszeiten und Lebensläufe |
| [`ul`](../../../theme/elements/ul/ul.usage.md) | Native Listen und `style-specialties` |
| [`tj-content-pane`](../../../theme/elements/tj-content-pane/tj-content-pane.usage.md) | Markdown-Renderer im Seitenrahmen; im Content keinen zweiten anlegen |

Visuelle Beispiele: [Hero](../../pages/bausteine/hero/varianten.md),
[Zweispalter](../../pages/bausteine/zweispalter/varianten.md),
[Karten](../../pages/bausteine/karten/vergleich.md) und
[Kontaktbausteine](../../pages/bausteine/kontakt/kontaktbausteine.md).
Weitere Inhaltsklassen sind mit Usage-Dateien unter
[`theme/misc/`](../../../theme/misc/) dokumentiert.

Der [öffentliche Komponenten-Entry](../../../index.ts) bindet zusätzlich
Bibliotheksbausteine ohne eigenes Theme-Element-Verzeichnis ein, darunter
`nte-image`, `ntl-card-grid`, `tj-form`, `nte-burger`, `nte-feedback` und
`nte-parallax-bg`. Für ihre Verwendung den öffentlichen Komponentenvertrag
des jeweiligen Pakets lesen; eine Registrierung allein belegt keine
beliebigen Slots oder Styles.

## Frame und wiederverwendbare Includes

| Baustein | Referenz |
| --- | --- |
| Navbar | [`nte-navbar`](../../../theme/elements/nte-navbar/nte-navbar.usage.md) |
| Navigation | [`nte-nav`](../../../theme/elements/nte-nav/nte-nav.usage.md) |
| Mobiles Menü | [`nte-offcanvas`](../../../theme/elements/nte-offcanvas/nte-offcanvas.usage.md) |
| Seitenkopf | [`#header`](../../../theme/elements/id_header/id_header.usage.md) |
| Footer | [`#footer`](../../../theme/elements/id_footer/id_footer.usage.md) |
| Topbar | [Osman-Frame](../../_layouts/website-osman.html), [Styles](../../../theme/elements/topbar/topbar.scss) |
| Leuffen-Abspann | [Include](../../_includes/components/leuffen-footer.html), [Styles](../../../theme/elements/leuffen-footer/leuffen-footer.scss) |
| Weitere Includes | [Include-Übersicht](../../_includes/__INDEX.md) |
| Website-Frames | [Layout-Übersicht](../../_layouts/__INDEX.md) |

Nutze bei Inhaltsaufträgen den vorhandenen Kunden-Frame. Demo-Angaben wie
`navigation_root: content/aerzte`, `brand_url` und `/content/aerzte/`-Links
beim Übernehmen auf die tatsächlichen Seitenziele des Kundenprojekts
abstimmen. Stammdaten, Leistungsangebote und Bilder nach den
[Seitenregeln](../../../skills/themejs2-usage/references/page-specific-rules/guide.md) behandeln.
