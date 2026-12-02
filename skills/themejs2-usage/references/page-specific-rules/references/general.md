# General: belegte Standortdaten und Metadaten

Nur freigegebene Werte in `_data/general.yml` (ggf. .yaml).
Keys, Typen, Reihenfolge, Kommentare, Einrückung erhalten. Passendes
Schema nutzen; veraltetes Schema ≠ neue Felder; Widerspruch melden.
[Datenvorlage](../../../../../docs/_data/general.yml):

| Feld | Regel |
| --- | --- |
| title | explizit vorgegebener Website-Titel |
| standorte.<id> | Standortdaten; meist default; keine flachen Kopien |
| name | belegter offizieller Standortname |
| name2 | belegter eigenständiger Zusatz; sonst YAML-null `~`, Key behalten |
| desc | Standortbeschreibung; Seiten-Meta-Description in deren description |
| map_url, map_link | belegter Standort |
| termin_url | bestätigter Terminweg; sonst Standard erhalten/Ziel prüfen; kein termin_link oder /termin-Redirect voraussetzen |

Weitere Felder nur belegt; keine Demo-/Branchen-/Ortswert-Ableitungen,
keine erfundenen Routen.
