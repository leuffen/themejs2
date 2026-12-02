# Haupt-Startseite: SEO, Welcome und FAQ

Nur tatsächliche Homepage (Root-index.md/Verwendung). SEO-Vorgaben und
Nutzerfragen aus Kontext prüfen. Expliziten Homepage-Titel in ersten
sichtbaren Above-the-Fold-/Hero-Textblock übernehmen; Technik, Heading-Level,
Layout unverändert. Sichtbarer Titel ≠ automatisch Front-Matter-title.
Übrige SEO-Ziele im Bestandstext; keine erfundenen Keywords.

Belegte Zusatzangaben nur in vorhandenen Welcome-/Hero-Text; längere
Q&A in vorhandenes FAQ/Accordion. Ausnahme Structure Lock: relevante
belegte Fragen als vollständige Kopie eines passenden vorhandenen
Accordion-Elements, gleiche Syntax/Parameter. Keine neue FAQ-Section,
Heading-/Layout-Bereiche oder Markeränderung. Ohne Accordion: Bestandstext.

## Hero-Buttons verlinken interne Service-Seiten

Bei jedem Adjust alle Hero-Buttons prüfen: passende interne Service-Route,
keine externen Deeplinks/direkten Formular-/Terminprovider-URLs.
Bestehende Service-Seiten verifizieren; fehlendes Ziel melden, nichts erfinden.
Anzahl/Reihenfolge/Klassen/Layout erhalten, nur Ziel ggf. korrigieren.

## Offene Sprechstunde im oberen Ribbon

Nur bei aktuell belegter zusätzlicher offener Sprechstunde:

- Im vorhandenen oberen `ntl-card-row.style-ribbon` Karte „Notfälle“
  → „Offene Sprechstunde“. Markdown-Tabelle belegter Tage, Zeiten,
  ggf. Anmeldung; nicht aus regulären Zeiten ableiten.
- Karte „Sprechstundenzeiten“ + Include
  `components/site/opening-hours.html` unverändert; getrennte offene Zeiten.
- Relevanten Notfalltext als Q&A in vorhandenes FAQ verschieben, sofern
  nicht bereits vollständig vorhanden. Keine Dopplung; Bereitschaftsdienst/
  lebensbedrohlichen Notfall anhand verifizierter Angaben unterscheiden.
- Ausnahme Structure Lock nur Kartenersatz, Tabelle, Texttransfer.
  Ribbon, andere Cards, FAQ-Syntax, übrige Layouts erhalten.

Ohne Beleg keine Karte/Tabelle/Textverschiebung.

## Bilder einschließlich Hero

[Bildregeln](images.md) auch Hero-BG, Front-Matter, Slots.
Nur ersetzbare Referenzen; Position/Syntax/Slots/Sections/Layout erhalten.
Alt-Text bei Motivwechsel oder sachlichem Fehler korrigieren; keine
erfundene URL/Personenzuordnung.

## Bewerbungsfoto aus der Vorlage beibehalten

„Jetzt bewerben“-Foto samt URL/Motiv auch als Stock geschützt.
Duplikat nur an anderer zulässig ersetzbarer Position beheben; sonst melden.
Vorhandene Hinweise (insb. „Aktuelle Hinweise zum Coronavirus“),
Statement-Komponenten, Liquid, Includes unangetastet; Rechtsregeln bleiben.
