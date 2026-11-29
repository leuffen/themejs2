# Bildauswahl und Bestandsschutz

Gilt für Markdown-Website-Seiten und ihre Bildwerte im Front Matter, etwa
`hero_image`, sowie eingebettete Bildreferenzen. Lies den Projektkontext und
bei fehlenden Bildern oder Stockersatz den
[Bildkatalog im ThemeJS2-Root](../../../bildvorlagen-stockfotos.md).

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

- Bei neuen oder austauschbaren Bildpositionen doppelte echte Motive und
  mehrere Porträts derselben Person auf einer Seite vermeiden. Platzhalter
  dürfen sich wiederholen. Vorhandene Kundenbilder dafür nicht austauschen.
- Für dasselbe Thema auf mehreren Seiten nach Möglichkeit dieselbe passende
  Referenz verwenden. Eine bereits stimmige Zuordnung erhalten; keine Bilder
  allein für Vereinheitlichung oder bei jedem Adjust neu mischen.
- Nur betroffene Seiten ändern. Andere Seiten dürfen zur Zuordnung gelesen
  werden; daraus entsteht kein Auftrag zur websiteweiten Bildbereinigung.
- Im Diff prüfen, dass jede ersetzte bestehende Referenz eine der Stock-Kennungen
  trägt oder ausdrücklich zum Austausch beauftragt war und die Seitenstruktur
  erhalten blieb.

Weitere Seitentyp-References dürfen den Schutz vorhandener Kundenbilder nicht
durch allgemeine Hero-, Team-, Qualitäts- oder Duplikatregeln aufheben.
