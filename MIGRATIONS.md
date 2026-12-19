# ThemeJS2 migrations

Dieses Protokoll dokumentiert erforderliche Änderungen in Repositories, die
`@leuffen/themejs2` verwenden. Allgemeine Änderungen ohne Auswirkungen auf
Konsumenten gehören nicht in dieses Protokoll.

## Upgrade-Workflow

1. Installierte Version ermitteln, z. B. mit
   `npm ls @leuffen/themejs2 --depth=0`. Zielversion festlegen.
2. `MIGRATIONS.md` der **Zielversion** lesen, bevor Abhängigkeiten aktualisiert
   werden. Alle Migrationen mit Zielversion im Intervall
   `(installierte Version, Zielversion]` auswählen und in aufsteigender
   SemVer-Reihenfolge anwenden. Mehrere Einträge zur selben Version in der
   angegebenen Reihenfolge bearbeiten.
3. Pro Eintrag betroffene Dateien, verwendete APIs und lokale Overrides
   prüfen. Nur zutreffende Schritte ausführen; kundenspezifische Anpassungen
   erhalten. Kopierte Layouts, Includes und andere Vorlagen werden durch
   ein npm-Update nicht automatisch aktualisiert.
4. Abhängigkeit aktualisieren, notwendige Build-Artefakte gemäß Projektregeln
   regenerieren und betroffene Seiten/Build prüfen.
5. Nicht dokumentierte, mehrdeutige oder manuell zu entscheidende
   Migrationen melden; keine Änderungen raten. Ausgangs- und Zielversion,
   ausgeführte Schritte und ausgelassene Prüfungen im Upgrade-PR nennen.

Beispiel (fiktive Versionen): Von 2.3.0 auf 2.7.0 werden alle dokumentierten
Migrationen ab 2.3.1 bis einschließlich 2.7.0 berücksichtigt. Einträge bis
einschließlich 2.3.0 und nach 2.7.0 entfallen.

## Eintragsformat

Neue Einträge unter der jeweiligen Zielversion ergänzen; neuere Versionen
stehen oben. Noch nicht veröffentlichte Änderungen unter
`Unreleased` sammeln. Beim Release durch den zuständigen Entwickler mit
der tatsächlichen Zielversion versehen; keine zukünftige Versionsnummer
oder ein Veröffentlichungsdatum erfinden.

Pro Migration verwenden:

- Datum: ISO-Date der Einführung (YYYY-MM-DD).
- Von: betroffene Ausgangsversion(en) bzw. Versionsbereich.
- Nach: tatsächliche Zielversion oder `Unreleased`.
- Packages: ThemeJS2 und ggf. betroffene TrunkJS-/Nextrap-Packages.
- Breaking Change: ja/nein; konkrete Auswirkung.
- Betroffene Konsumenten-Dateien: relative Pfade, Selektoren oder API-Aufrufe.
- Schritte: ausführbare, geordnete Anpassungen; manuelle Schritte markieren.
- Vorher/Nachher: minimales, direkt übertragbares Beispiel.
- Kompatibilität: Auswirkungen auf alte Markups, Varianten und Overrides.
- Prüfung: relevanter Build und betroffene Funktion.

## Unreleased

### 2026-12-19 — Migrationsprotokoll eingeführt

- Von: bisheriger ThemeJS2-Stand ohne zentrales Protokoll.
- Nach: Unreleased.
- Packages: `@leuffen/themejs2`.
- Breaking Change: nein.
- Betroffene Konsumenten-Dateien: keine.
- Schritte: keine Anpassungen; bei künftigen Upgrades den obigen Workflow
  verwenden.
- Vorher/Nachher: kein Markup- oder API-Wechsel.
- Kompatibilität: unverändert.
- Prüfung: Dokumentations-Links und npm-Paketumfang prüfen.

## Migrationen vor Einführung des Protokolls

Historische Anpassungen sind im
[Setup-/Migrationsguide](skills/themejs2-development/references/setup-and-migration.md)
und in den [Modifier-Regeln](docs/modifier-naming.md) dokumentiert.
Diesen Angaben sind keine verifizierten Release-Grenzen zugeordnet;
bei Upgrades aus älteren Beständen die tatsächlich verwendeten
Profile, Klassen, Sass-Entries, Layouts und Includes abgleichen.
