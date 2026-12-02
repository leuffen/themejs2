# General: belegte Standortdaten und Metadaten

Bearbeite nur freigegebene Werte der vorhandenen `_data/general.yml`
(beziehungsweise einer vorhandenen `.yaml`-Fassung). Erhalte Keys,
Datentypen, Reihenfolge, Kommentare und Einrückung. Nutze das zugehörige
Schema, soweit es zur installierten Datenstruktur passt. Bei Widersprüchen
keine neuen Felder aus einer veralteten Schemafassung ableiten, sondern
den Unterschied melden.

Die [aktuelle Datenvorlage](../../../../../docs/_data/general.yml) unterscheidet
Website-Werte und Standortdaten:

- `title`: den ausdrücklich vorgegebenen Website-Titel übernehmen.
- Standortdaten unter `standorte.<id>` bearbeiten; normalerweise ist
  `standorte.default` der aktive Standort. Keine flachen Kopien anlegen.
- `name`: belegter offizieller Name des Standorts.
- `name2`: nur ein eigenständiger belegter Zusatzname; bei fehlendem
  Zusatz oder Dopplung YAML-null `~`, keinen bestehenden Key entfernen.
- `desc`: vorhandene Standortbeschreibung passend zum Kontext pflegen.
  Die Meta-Description einer Seite steht in deren `description`.
- `map_url` und `map_link`: nur für den belegten Standort anpassen.
- `termin_url`: bestätigten Terminweg verwenden. Ohne abweichende Vorgabe
  den vorhandenen Standard erhalten und sein tatsächliches Seitenziel
  prüfen. Kein `termin_link`-Feld oder einen `/termin`-Redirect voraussetzen;
  keine neuen Routen erfinden.

Weitere Felder nur nach belegtem Kontext bearbeiten. Fehlende Angaben
nicht aus Demodaten, Branchenwerten oder Ortsnamen ableiten.
