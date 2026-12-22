# Zentrale Website-Daten

- Praxisstammdaten, Standorte und Branding: `general.yml`.
- Öffnungszeiten, Urlaubs- und Vertretungsmeldungen: `openhours.yml`.
- Vor Änderungen die zur Datei gehörenden Sidecars vollständig lesen:
  `general.yml.d.json` bzw. `openhours.yml.d.json`. Schlüssel, Datentypen
  und Datenstruktur erhalten.

## general.yml

- pagebuilder_link löschen - ist nur für testzwecke da
- subscription_id: Anpassen an die, die vom Pagebuilder mitgeliefert wird
- site_base_url: Wenn keine Domain angegeben: https://www.unknown-domain.de

## Logo

`general.yml` steuert das Branding von Navbar und Loader über drei
zusammenhängende Felder. Beide verwenden `fragments/logo.html`.

| Feld | Funktion |
| --- | --- |
| `logoimg` | Bild-URL oder relativer Bildpfad; leer oder null = kein Bild. |
| `logoalt` | Titel; bei reinem Bildlogo dessen Alt-Text. |
| `logosub` | Optionale Subline; mit Bild aktiviert sie zusätzlich den Text. |

### Textlogo ohne Bild

- Wenn `logoimg` leer ist, `logoalt` und `logosub` beide befüllen.
- `logoalt` wird groß dargestellt: eine sinnvolle Oberzeile mit möglichst höchstens
  15 Zeichen wählen. Längere Praxisnamen an einer Wortgrenze aufteilen, nicht
  abschneiden. `logosub` nimmt den restlichen Praxisnamen, den Namen der
  behandelnden Person oder die bestätigte Berufsbezeichnung auf.
- Beispiele (`logoalt` / `logosub`): „Neurologische“ / „Gemeinschaftspraxis Wiehl“
  oder „Hausarztpraxis“ / bestätigter Name bzw. Berufsbezeichnung.

### Varianten

| logoimg | logoalt | logosub | Darstellung |
| --- | --- | --- | --- |
| /assets/logo.svg | Musterpraxis | null | Nur Bild mit Alt-Text. |
| /assets/signet.svg | Musterpraxis | Orthopädie | Bild links, Titel und Subline rechts. |
| null | Musterpraxis | Orthopädie | Titel und Subline ohne Bild. |

Leere Felder erzeugen keine leeren Elemente. Ohne Bild und Subline
erscheint nur der Titel. Sind alle Felder leer, entfällt das Branding.
Bei Bild und sichtbarem Titel bleibt das Bild-Alt-Attribut leer, um
doppelte Screenreader-Ausgaben zu vermeiden. Die Bildpfade in den
Beispielen sind Platzhalter; nur vorhandene Bilder oder gültige URLs
eintragen. `standorte.*.name` bleibt unabhängig vom Branding.

## Öffnungszeiten und Meldungen

Maßgeblich ist `@leuffen/announcements/openhours.schema.json`.
In `_data/openhours.yml` steuert `_features` die Meldungstypen `vacation`,
`info` und `popup` (jeweils standardmäßig aktiv). `popup` schaltet nur
eigenständige Pop-ups. Das Urlaubs-Pop-up steuert der Eintrag selbst.

Urlaub erscheint ab `from` (leer = sofort) bis einschließlich `till`
(ohne Enddatum unsichtbar). Das optionale Pop-up startet innerhalb dieses
Zeitraums ab `popup_from`, sonst ab `from`. Ohne Start kein Pop-up.

Nur `appointments: true` aktiviert im Editor die maschinenlesbaren Zeiten
und die Praxisschließung für die interne Terminbuchung. Bei `is_closed`
gelten `closed_from` und `closed_till` unabhängig von der Anzeige.
Alte Schließungen ohne eigene Daten übernehmen den Anzeigezeitraum.
Ausgeblendete Daten beim Speichern erhalten.

`_features.variants` definiert die Kategorien für Mitteilungen. Jeder
Eintrag enthält `value`, `label` und `description`. Standard sind `info`
und `warning`. Die Variante `warning` verwendet nur den Titel. Die
Beschreibung muss zur Platzierung im Template passen. Bestehende Werte
bleiben erhalten. `variants` am Element filtert kommagetrennt, leer
bedeutet alle Varianten.
