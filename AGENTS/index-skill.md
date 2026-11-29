---
name: "themejs2-dev-skill"
description: "Einstieg in die verbindlichen Regeln und Skills für die Entwicklung am ThemeJS2-Repository."
---

# Entwicklung am ThemeJS2-Repository

Verwende diesen Skill, wenn du aktiv am ThemeJS2-Repository entwickelst.
Lies und beachte vor Beginn der Arbeit alle nachfolgenden Regelwerke und Skills,
deren Ladebedingungen auf den Auftrag zutreffen.

## Regeln nur an einer Stelle pflegen

Jede verbindliche Regel soll möglichst genau einmal im fachlich zuständigen
Paragrafen stehen. Verweise an anderen Stellen direkt auf diesen Paragrafen,
statt die Regel zu kopieren oder sinngleich neu zu formulieren.

**Beim Anlegen und Ändern von Proposals unter `AGENTS/proposals/` hat
Redundanzvermeidung Vorrang.** Prüfe vorab die betroffenen Regelwerke.
Verlinke bestehende Regeln und beschreibe im Proposal nur die vorgeschlagenen
Ergänzungen oder Änderungen. Nenne dabei den betroffenen Paragrafen.

Melde entdeckte Dopplungen und widersprüchliche Fassungen dem User mit den
konkreten Fundstellen, auch wenn du sie direkt behebst. Ersetze redundante
Fassungen möglichst durch Verweise auf den maßgeblichen Paragrafen, soweit
der Auftrag das abdeckt. Ist unklar, welche Fassung gelten soll, oder liegt
die Bereinigung außerhalb des Auftrags, melde den offenen Punkt, statt
stillschweigend Regeln zu streichen.

## Regelwerke und Skills

| Regelwerk oder Skill | Inhalt | Verpflichtend laden, wenn … |
| --- | --- | --- |
| [§ 0 Formulierung und Interaktion](0_Formulierung_und_Interaktion.md) | Auftragsauslegung, Kommunikation und dateispezifische Regeln | du am Repository arbeitest. |
| [§ 1 Zielsetzung](1_Zielsetzung.md) | Ziele und Grundsätze von ThemeJS2 | du am Repository arbeitest. |
| [§ 2 Theme-Verzeichnis](2_Theme.md) | Theme-Struktur, Element-Styles und Variants | du Themes, Komponenten-Styles oder Variants entwickelst oder änderst. |
| [§ 3 Docs-Verzeichnis](3_Docs.md) | Demo-Seiten, Layouts, Includes und visuelle Prüfung | deine Arbeit die Demo unter `docs/` betrifft. |
| [§ 4 Libraries](4_Libraries.md) | Integration von Nextrap und TrunkJS | deine Arbeit Nextrap, TrunkJS oder deren Integration betrifft. |
| [§ 5 Skills](5_Skills.md) | Abgrenzung zwischen Entwicklungs-Skills und ausgelieferten Nutzungs-Skills | du Skills auswählst, bearbeitest oder veröffentlichst. |
| [§ 6 PageBuilder-Regeln](6_Pagebuilder-Regeln.md) | Arbeitsablauf und Preview im PageBuilder | die Anwendung oder der Systemkontext die Sitzung ausdrücklich als PageBuilder-Sitzung kennzeichnet. § 6 ersetzt dann Vorgaben, die eine vollständige Entwicklungsumgebung voraussetzen. |
| [§ 7 Repository-Entwicklung](7_Repository-Entwicklung.md) | Entwicklungsablauf, Build und Release sowie Verträge für Demo und Kundenvorlage | du am Repository arbeitest. |
| [`modify-theme`](../.agents/skills/modify-theme/SKILL.md) | Arbeitsablauf für die Theme-Entwicklung | du ein Theme entwickelst oder änderst. |
| [Browserless-Debugging](../.agents/skills/browserless-screenshots-debugging/SKILL.md) | Visuelle Prüfung und Frontend-Debugging mit Chrome DevTools | du visuelle Änderungen prüfst oder Layout- bzw. Darstellungsprobleme untersuchst. |
| [Interner Nextrap-Skill](/opt/workspaces/nextrap-monorepo/.agents/skills/nextrap-skill/SKILL.md) | Nextrap-Komponentenverträge und Prüfungen | du Änderungen am Nextrap-Monorepo vornimmst. |
