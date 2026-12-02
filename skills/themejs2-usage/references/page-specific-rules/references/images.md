# Bildauswahl und Bestandsschutz

Gilt für Website-Seiten und ihre Bildwerte im Front Matter, etwa
`hero_image`, sowie eingebettete Bildreferenzen. Lies den Projektkontext und
bei fehlenden Bildern oder Stockersatz den
[Bildkatalog im ThemeJS2-Root](../../../../../bildvorlagen-stockfotos.md).

## Ersetzbare Stockbilder erkennen

Klassifiziere jede vorhandene Bildreferenz **vor** der Motivauswahl:

| Merkmal der vorhandenen Referenz | Behandlung |
| --- | --- |
| URL-Pfad enthält das Verzeichnis `/leu-stock/` | Stockfoto oder freigegebener Platzhalter; bei Bedarf austauschbar |
| Dateiname enthält `AdobeStock_`, auch unter einem anderen CDN-Präfix | Stockfoto; bei Bedarf austauschbar |
| Anderer CDN-Präfix, lokales Bild oder keine eindeutige Stock-Kennung | Als Kundenbild behandeln und erhalten |
| Fehlende Bildreferenz an einem vorgesehenen Bildplatz | Passendes Kundenbild oder Katalogmotiv auswählen |

Der CDN-Host allein kennzeichnet kein Stockfoto. Prüfe das Pfadsegment oder
den Dateinamen; erfinde keinen anderen Stock-Pfad.

Vorhandene Kundenbilder nicht ersetzen, entfernen oder durch Platzhalter
überschreiben. Das gilt auch bei unpassend wirkendem Motiv, doppelten Bildern,
fehlender Personenbeschreibung, Kontextwechsel und automatischem Adjust.
Einen unklaren Bildbezug benennen, statt das Bild auszutauschen. Nur ein
ausdrücklicher Auftrag zum konkreten Kundenbild erlaubt eine Änderung.

## Motiv auswählen

1. Behalte ein passendes vorhandenes Bild. Optimiere nur freigegebene
   Stockpositionen oder befülle fehlende Referenzen im beauftragten Umfang.
2. Verwende dafür zuerst ein passendes, belegtes Kundenbild aus dem
   Projektkontext. Fehlt es, wähle ein Motiv aus
   `bildvorlagen-stockfotos.md`.
3. Bewerte Katalogbeschreibung, Dateiname, Fachrichtung, tatsächliche Leistung,
   Bildfunktion und Seitenverhältnis zusammen. Ein Motiv darf keine fremde
   Leistung suggerieren. Bei widersprüchlicher Beschreibung das Motiv prüfen
   oder ein eindeutiges anderes wählen.
4. Übernimm die nachgewiesene URL unverändert. Keine Pfade, IDs, Zuschnitte oder
   Dateinamen ableiten. Fehlt ein passendes Motiv, die Position offen benennen.

Der Katalog ist eine Auswahl, keine Aufforderung, alle Bilder einzubauen.
Bestehende Bildanzahl, Positionen, Sections, Slots und Layouts erhalten.
Neue Bildpositionen nur auf Auftrag oder nach einer ausdrücklich passenden
Seitentyp-Regel ergänzen.

## Personen und Platzhalter

Ein neu ausgewähltes Porträt oder Teamfoto nur einer konkreten Person oder
Praxis zuordnen, wenn der Projektkontext diese Zuordnung belegt. Keine
Stockperson als tatsächlichen Arzt, Mitarbeiter oder Patienten ausgeben;
Alt-Texte dürfen keine Identitäten erfinden.

Fehlt bei einem vorgesehenen Personenbild ein belegtes Porträt, verwende die
im Root-Katalog aufgeführten Platzhalter `default-person-female.webp` oder
`default-person-male.webp`, soweit die Zuordnung aus dem Kontext hervorgeht.
Deren vollständige URLs aus dem Katalog übernehmen. Ist kein passender
Personenplatzhalter bestimmbar, einen geeigneten neutralen Platzhalter wählen
und die fehlende Zuordnung benennen. Ein geschütztes vorhandenes Kundenfoto
wird dadurch nicht zum austauschbaren Bild.

Für neu ausgewählte Testimonial-Bilder passende quadratische Formate
bevorzugen; Team- und Arztprofile behalten ihr passendes Porträtformat.
Identität und Motiv haben Vorrang vor dem Zuschnitt.

## Wiederverwendung und Abschlussprüfung

- Verwende bei vorgeschlagenen oder ausgeführten Bildänderungen dasselbe Bild
  oder Motiv auf einer Seite höchstens einmal, einschließlich Hero-Bild,
  eingebetteter Bilder und Platzhalter. Vermeide weiterhin mehrere Porträts
  derselben Person auf einer Seite. Prüfe alle vorhandenen und geplanten
  Bildpositionen der Seite; andere URLs oder Zuschnitte desselben Bildes
  zählen nicht als anderes Motiv. Wähle bei einer Doppelung ein anderes
  passendes, belegtes Bild oder belasse ein vorhandenes Stockfoto, sofern es
  keine neue Doppelung verursacht. Geschützte vorhandene Kundenbilder nicht
  ungefragt ändern; bereits bestehende, nicht freigegebene Doppelungen melden.
- Für dasselbe Thema auf mehreren Seiten nach Möglichkeit dieselbe passende
  Referenz verwenden. Eine bereits stimmige Zuordnung erhalten; keine Bilder
  allein für Vereinheitlichung oder bei jedem Adjust neu mischen.
- Nur betroffene Seiten ändern. Andere Seiten dürfen zur Zuordnung gelesen
  werden; daraus entsteht kein Auftrag zur websiteweiten Bildbereinigung.
- Im Diff prüfen, dass jede ersetzte bestehende Referenz eine der Stock-Kennungen
  trägt oder ausdrücklich zum Austausch beauftragt war und die Seitenstruktur
  erhalten blieb.
- Füge bei jedem Vorschlag für Bildänderungen und nach deren Umsetzung der
  abschließenden Zusammenfassung eine vollständige Bildübersicht hinzu: Nenne
  für jedes in Betracht gezogene Bild Dateiname, Pfad oder URL, die konkrete
  Zielseite und Position (z. B. Hero oder Abschnittsüberschrift) und den Status
  (vorgeschlagen, eingesetzt, unverändert belassen oder nicht verwendet).
  Führe auch nicht verwendete Bilder mit kurzer Begründung und bewusst
  beibehaltene Stockfotos auf. Unterscheide Vorschläge klar von tatsächlich
  ausgeführten Änderungen; bei der Umsetzung die Zuordnungen am Ergebnis prüfen.

Weitere Seitentyp-References dürfen den Schutz vorhandener Kundenbilder nicht
durch allgemeine Hero-, Team-, Qualitäts- oder Duplikatregeln aufheben.
