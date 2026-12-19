# Proposal: Versioniertes Migrationsprotokoll für ThemeJS2

| Datum | Benutzername | Kurzbeschreibung |
|---|---|---|
| 2026-12-19 | dermatthes | §§ 1–5: Migrationsprotokoll und verpflichtenden Upgrade-Workflow vorgeschlagen |

## § 1 Ziel

ThemeJS2 soll ein versioniertes, datiertes `MIGRATIONS.md` erhalten, aus dem
Entwickler und Agenten alle notwendigen Änderungen beim Upgrade eines
abhängigen Website-Repositories zuverlässig ableiten können. Das Dokument
beschreibt konkrete Handlungen statt nur Änderungen anzukündigen.

## § 2 Inhalt und Format

Jeder relevante Migrationseintrag enthält Datum, Ausgangs- und Zielversion,
betroffene ThemeJS2-Packages und Dateien in Konsumenten-Repositories,
Breaking Changes, erforderliche manuelle oder automatisierbare Schritte,
Vorher-/Nachher-Beispiele und Hinweise zur Rückwärtskompatibilität.
Ein `CHANGELOG.md` kann daneben allgemeine Änderungen dokumentieren.

Einträge sind nach Version eindeutig zuordenbar und chronologisch
nachvollziehbar. Änderungen ohne notwendige Konsumenten-Anpassung
werden als solche kenntlich gemacht, wenn Verwechslungsgefahr besteht.

## § 3 Verbindliche Agentenpflege

Bei ThemeJS2-Änderungen prüfen Repository-Agenten verpflichtend, ob
bestehende Installationen angepasst werden müssen. Falls ja, aktualisieren
sie `MIGRATIONS.md` im selben Pull Request. Die konkrete Verpflichtung
ist in den maßgeblichen Agenten-/Repository-Regeln zu verankern.
Ein fehlender Migrationseintrag bei einem Breaking Change gilt als
unvollständige Änderung.

## § 4 Updates in abhängigen Repositories

Vor dem Upgrade ermittelt der ausführende Agent die installierte
ThemeJS2-Version und die Zielversion. Er liest alle dazwischenliegenden
Migrationseinträge in Versionsreihenfolge, prüft die tatsächlich
betroffenen Dateien und setzt die beschriebenen Schritte um.
Nicht dokumentierte, mehrdeutige oder manuell zu entscheidende
Schritte werden gemeldet und nicht geraten.

Beispiel: Bei einem Upgrade von 2.3 auf 2.7 sind sämtliche
relevanten Migrationen nach 2.3 bis einschließlich 2.7 anzuwenden.

## § 5 Abnahme und Scope

Ein Agent kann anhand zweier Versionsangaben die erforderlichen
Migrationen identifizieren, die betroffenen Dateien nennen und
Breaking Changes mit konkreten Upgrade-Schritten abarbeiten.
Das Proposal führt noch keine Migration und keine Agentenregel ein;
deren Umsetzung ist ein eigener Schritt. Keine Änderungen an TrunkJS.
