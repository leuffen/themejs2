---
name: edit-themejs2-styles
description: >-
  Verbindliche Coding Conventions und Entwicklungsregeln für leuffen/themejs2.
  Vor jeder Entwicklung, Änderung, Prüfung oder Pflege des ThemeJS2-Repositorys
  laden; für abgeleitete Projekte gelten nur die im Projekt-Skill ausdrücklich
  referenzierten Paragraphen.
---

# Edit ThemeJS2 Styles

## Geltungsbereich

Dieser Skill ist die einzige projektspezifische Quelle der verbindlichen
Regeln für die Entwicklung von ThemeJS2 selbst. Lies vor der Arbeit die
Regelwerke gemäß der Ladebedingungen. Bei einem abgeleiteten Produktprojekt
verwende [Develop ThemeJS2 Based Project](../develop-themejs2-based-project/SKILL.md);
dieser verweist auf die dort anwendbaren Framework-Paragraphen. Interne
Demo-, Release- und Entwicklungsabläufe gelten nicht pauschal für Produkte.

## Regeln nur an einer Stelle pflegen

Pflege jede verbindliche Regel genau einmal im fachlich zuständigen Paragraphen.
Verweise direkt darauf, statt Regeln zu kopieren oder umzuformulieren.
Prüfe bei Proposals im Unterverzeichnis `proposals/` zuerst die bestehenden
Regeln, verlinke sie und beschreibe nur vorgeschlagene Änderungen mit
Paragraphenbezug. Melde widersprüchliche oder redundante Fundstellen und
bereinige sie im beauftragten Umfang; streiche keine ungeklärten Regeln.

## Regelwerke und Skills

| Regelwerk oder Skill | Inhalt | Verpflichtend laden, wenn … |
| --- | --- | --- |
| [§ 0 Formulierung und Interaktion](0_Formulierung_und_Interaktion.md) | Auftragsauslegung, Kommunikation und Sidecars | du am Repository arbeitest |
| [§ 1 Zielsetzung](1_Zielsetzung.md) | Ziele, statischer Output und Wiederverwendung | du am Repository arbeitest |
| [§ 2 Theme-Verzeichnis](2_Theme.md) | Elemente, Styles, Variants und Layer | du Styles, Varianten oder Komponenten bearbeitest |
| [§ 3 Docs-Verzeichnis](3_Docs.md) | Demo, Layouts, Includes und visuelle Prüfung | die Demo betroffen ist |
| [§ 4 Libraries](4_Libraries.md) | Nextrap, TrunkJS und deren APIs | deren Verwendung oder Integration betroffen ist |
| [§ 5 Skills](5_Skills.md) | Ablage, Veröffentlichung und Geltungsbereich | du Skills auswählst oder bearbeitest |
| [§ 6 PageBuilder-Regeln](6_Pagebuilder-Regeln.md) | Sonderregeln für Preview-Sessions | die Sitzung ausdrücklich als PageBuilder-Sitzung gekennzeichnet ist |
| [§ 7 Repository-Entwicklung](7_Repository-Entwicklung.md) | Entwicklungsablauf, Build, Release und Demo-Verträge | du am Repository arbeitest |
| [modify-theme](../../.agents/skills/modify-theme/SKILL.md) | ergänzender lokaler Theming-Workflow; § 2 hat Vorrang | du ein Theme entwickelst oder änderst |
| [Browserless-Debugging](../../.agents/skills/browserless-screenshots-debugging/SKILL.md) | visuelle Prüfung und Frontend-Debugging | visuelle Änderungen oder Darstellungsprobleme betroffen sind |
| [Interner Nextrap-Skill](/opt/workspaces/nextrap-monorepo/.agents/skills/nextrap-skill/SKILL.md) | Komponentenverträge und Prüfungen | du Änderungen am Nextrap-Monorepo vornimmst |

## Referenzen

| Datei | Zweck |
| --- | --- |
| [Style-SCSS-Beispiel](references/2_Theme/_style-demonstration.scss) und [Usage-Beispiel](references/2_Theme/_style-demonstration.usage.md) | Element-Style und Modifier nach § 2.1 |
| [Variant-Beispiel](references/2_Theme/_variant-demonstration.scss) | Token-Profil nach § 2.2 |
| [Website-Default](references/3_Docs/_layouts/website-default.html) | Layout-Vertrag nach § 3 |
| [Content Pane Layout](references/4_Libraries/content-pane-layout/SKILL.md), [Content Pane Usage](references/4_Libraries/content-pane-usage/SKILL.md) und [Markdown-Beispiele](references/4_Libraries/content-pane-usage/references/themejs2-markdown-layouts.md) | Content-Pane-API nach § 4.2.1 |
| [TrunkJS Responsive](references/4_Libraries/trunkjs-responsive/SKILL.md) | Responsive-API nach § 4.2.2 |
| [Develop ThemeJS2 Based Project](../develop-themejs2-based-project/SKILL.md) | Produktentwicklung und individuelle Styles |
