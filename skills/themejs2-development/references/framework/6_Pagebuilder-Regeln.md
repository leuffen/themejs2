# § 6 Pagebuilder-Regeln

Nur bei ausdrücklicher PageBuilder-Kennzeichnung im System-Prompt/
Session-Kontext vor Arbeit vollständig laden; Dateien/geöffnete Seite
belegen Session-Typ nicht. Höherrangige Vorgaben, Rechte, Scope bleiben.

## § 6.1 Besonderheiten

Kein eigener Theme-Build, npm, vollständige Dependencies; keine Installation,
Vite- oder CLI-Prüfung voraussetzen. Jekyll-Preview verarbeitet
`docs/_scss/`; Style-Änderungen zunächst ausschließlich dort.
Variants: [§ 2.2](2_Theme.md#-22-themevariants), [Produkt §§ 5–6](../product/guide.md#-5-customized-variant).
`theme/` und andere SCSS-Quellen nur Ursachenanalyse; ohne separaten
Build keine Preview-Wirkung. Änderung nur gesondert beauftragt/autorisiert.

## § 6.2 Verzeichnisstruktur und Einbindung

Unter `docs/_scss/`:

| Pfad | Zweck |
| --- | --- |
| index.scss | zentraler Entry; [Produkt § 6](../product/guide.md#-6-layer-und-einbindung) |
| Customized-Variant.scss | individuelle Tokens |
| bugfix-nextstrap/<komponente>-<fehler-slug>.scss | temporärer Nextrap-Fix |
| bugfix-themejs2/<komponente>-<fehler-slug>.scss | temporärer ThemeJS2-Fix |
| features-nextstrap/<feature-slug>.scss | Nextrap-Feature |
| features-themejs2/<feature-slug>.scss | ThemeJS2-Feature |
| misc/<name>.scss | Tests, Experimente, sonstige Styles |

Bugfix-/Feature-Ordner = temporäre Ausnahmen von Produkt § 4.
Dateien zentral einbinden; bloßes Ablegen reicht nicht.
Tests nur für erforderliche Preview-Dauer einbinden.

### § 6.2.1 Bugfixes für Nextrap- und ThemeJS2-Komponenten

Eine Datei pro Komponente/Fehler (sonst Style-Bereich als Name);
alle Patch-Styles darin, Scope auf Fehlerfall begrenzen.
Deutscher Kopfkommentar: Fehlverhalten, Ursache (Vermutung markieren),
Patch-Wirkung, `Fehlerart:` (§ 6.3). ThemeJS2: SCSS-Pfad und Abschnitt
(Selector/Mixin/Block); bei nur nachgewiesenem CSS dessen Pfad/Selector,
SCSS-Zuordnung offen markieren. Nextrap-Quellstelle soweit bekannt.

### § 6.2.2 Neue Features

Eine Datei pro besprochenem/beauftragtem Feature, alle zugehörigen Styles
darin. Deutscher Kopfkommentar: Element/Komposition, Funktion, Aktivierung,
Variants/States, soweit bekannt spätere SCSS-Zielstelle. Transfer in
zuständige Quellen durch KI ermöglichen.

### § 6.2.3 Preview und spätere Übernahme

Vorher/nachher Desktop/Mobile in erreichbarer Preview prüfen.
Screenshot-Freigabe nach [§ 7.1](7_Repository-Entwicklung.md#-71-verbindliche-skills).
Fehlende Prüfungen/offene Befunde nennen; keine ungeprüften Build-/
Darstellungserfolge behaupten. Bewährte Änderungen nur gesondert
beauftragt in Quellen übernehmen. Patch erst entfernen, wenn permanenter
Fix in ausgelieferter Version wirkt.

## § 6.3 Fehlerarten

| Fehlerart | Pflichtangaben |
| --- | --- |
| Element-Pairing-Fehler | Konflikt nur bei Abfolge; beide Elemente/Variants in Reihenfolge, z. B. ntl-hero → ntl-card-row.style-ribbon: unerwünschter Abstand |
| Elementspezifischer Fehler | Element, ggf. Variant/State/Teil; unabhängig von Abfolge |
| Regression | auslösende Änderung, anderes betroffenes Element, beobachtete Auswirkung; unbestätigten Zusammenhang als Vermutung markieren |
