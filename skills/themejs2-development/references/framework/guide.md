# Framework-Regelwerke

ThemeJS2-Framework: Pflichtregeln vor Arbeit gemäß Tabelle laden.
Produkt: [Produkt-Regeln](../product/guide.md); keine pauschalen internen
Demo-/Release-/Entwicklungsabläufe.

## Regeln nur an einer Stelle pflegen

Regeln einmal im zuständigen Paragraphen; sonst verlinken. Proposals:
Bestandsregeln prüfen/verlinken, nur vorgeschlagene Änderungen mit
Paragraphenbezug. Konflikte/Redundanzen melden, im Scope bereinigen;
keine ungeklärten Regeln streichen.

## Regelwerke und Skills

| Regelwerk | Pflicht bei |
| --- | --- |
| [§ 0](0_Formulierung_und_Interaktion.md), [§ 1](1_Zielsetzung.md), [§ 7](7_Repository-Entwicklung.md) | Repository-Arbeit |
| [§ 2](2_Theme.md) | Styles/Variants/Komponenten |
| [§ 3](3_Docs.md) | Demo |
| [§ 4](4_Libraries.md) | Library-Usage/Integration |
| [§ 5](5_Skills.md) | Skills |
| [§ 6](6_Pagebuilder-Regeln.md) | ausdrücklich markierte PageBuilder-Session |
| [modify-theme](../../../../.agents/skills/modify-theme/SKILL.md) | Theme-Änderung; § 2 hat Vorrang |
| [Browserless](../../../../.agents/skills/browserless-screenshots-debugging/SKILL.md) | visuelle Änderung/Darstellungsproblem |
| [Nextrap-Skill](/opt/workspaces/nextrap-monorepo/.agents/skills/nextrap-skill/SKILL.md) | Nextrap-Monorepo-Änderung |

## Referenzen

| Zweck | Reference |
| --- | --- |
| Style/Modifier | [SCSS](references/2_Theme/_style-demonstration.scss), [Usage](references/2_Theme/_style-demonstration.usage.md) |
| Variant | [SCSS](references/2_Theme/_variant-demonstration.scss) |
| Frame | [Website-Default](references/3_Docs/_layouts/website-default.html) |
| Content Pane | [Layout](../../../themejs2-usage/references/content-pane-layout/guide.md), [Usage](../../../themejs2-usage/references/content-pane-usage/guide.md), [Beispiele](references/4_Libraries/content-pane-usage/references/themejs2-markdown-layouts.md) |
| Responsive | [Guide](../../../themejs2-usage/references/trunkjs-responsive/guide.md) |
| Produkt | [Guide](../product/guide.md) |
