# § 4 Libraries

## § 4.1 Nextrap

Verbindliche Basis: zuerst Workspace `nextrap-monorepo`, sonst
`nextrap/nextrap-monorepo` prüfen. Eigenbau nur bei belegter API-Lücke;
fehlender Zugriff ≠ Lücke, Zugriff klären.

### § 4.1.1 Layouts (`ntl-*`)

[NTL-Katalog](../../../themejs2-usage/references/ntl-elements.md).
`ntl-2col` bevorzugt für Text/Bild und andere Zweispalter, nicht für
jede Komposition. Slots/Modifier/Optionen statt Wrapper-Nachbau.

### § 4.1.2 Elements (`nte-*`)

[NTE-Katalog](../../../themejs2-usage/references/nte-elements.md).
Navigation: navbar/nav/burger/offcanvas. Slots, Parts, States und
Responsive-Vertrag nutzen; Interaktion nicht nachbauen.

### § 4.1.3 Style-Packages

[Base Styles](../../../themejs2-usage/references/base-styles.md):
Tokens, Reset, Element-Styles, Utilities, Typography, Buttons.
Vorhandene Mixins/Variablen; kein paralleles Token-System.
Einbindung/Layers: [§ 2](2_Theme.md).

## § 4.2 TrunkJS

Workspace `trunkjs-monorepo`, sonst `trunkjs/trunkjs-monorepo`:
Content Pane/Responsive.

### § 4.2.1 Content Pane

Markdown/Kramdown für Content/Beispiele, `tj-content-pane` erzeugt
Section-Tree. Slots nach Komponentenvertrag auch in Shadow DOM.
[Usage](../../../themejs2-usage/references/content-pane-usage/guide.md),
[Layout](../../../themejs2-usage/references/content-pane-layout/guide.md),
[Kramdown-Beispiele](references/4_Libraries/content-pane-usage/references/themejs2-markdown-layouts.md).

```markdown
## Leistungen
{: layout=".container" section-class="py-4" }

### Beratung
{: layout="ntl-card-row" }

#### Erstgespräch

Informationen zur Beratung.
```

### § 4.2.2 Responsive

[Guide](../../../themejs2-usage/references/trunkjs-responsive/guide.md),
[API](../../../themejs2-usage/references/trunkjs-responsive/references/responsive-api.md),
[Content](../../../themejs2-usage/references/trunkjs-responsive/references/themejs2-responsive-content.md).
Keine separaten Einmal-Klassen/CSS-Dateien bei vorhandener API.
Wiederverwendbare Theme-Styles nach § 2.

```markdown
Ein kurzer Hinweis.
{: .d-block .xl:d-flex style="--nt-primary: #174d73; width: 100%" style-xl="width: 50%" }
```
