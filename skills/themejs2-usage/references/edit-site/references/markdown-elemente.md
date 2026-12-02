# Markdown mit vorhandenen ThemeJS2-Elementen

## Syntax

[Edit Site](../guide.md): Strukturschutz; [Bilder](../../page-specific-rules/references/images.md).
[Content Pane Usage](../../content-pane-usage/guide.md) und
[Layout](../../content-pane-layout/guide.md): Standard-Markdown, Attribute
direkt unter Block, Heading/HR-Layout, Shortcuts, eine Style-Klasse,
automatischer Default, dokumentierte Modifier/IDs/Slots.
Formular/Consent nicht durch funktionsloses Markup ersetzen.

## Bausteine auswählen

[Ärzte-Katalog](../../../../../docs/content/aerzte/__INDEX.md): Vorlagen,
Tabellen, Includes, Usage.

| Aufgabe | Baustein |
| --- | --- |
| Text/Bild, Profil, Kontakt | ntl-2col |
| Cards, Leistungslinks | ntl-card-row |
| Hero | ntl-hero, ntl-2col.style-hero |
| FAQ | nte-accordion |
| externe Inhalte nach Consent | nte-consent-blocker |
| angebundenes Formular | tj-form, nte-input |

Neue Komposition nur auf Auftrag:

```markdown
## Leistungen
{: layout="ntl-card-row" section-style="--cols: 6;" }

### Beratung

Belegtes Angebot.

### Untersuchung

Belegtes Angebot.
```

Headings → Cards; `--cols` = Breite im 12er-Raster, nicht Card-Anzahl.
[Raven-Start](../../../../../docs/themes/raven/raven-start.md),
[Raven-Leistungen](../../../../../docs/themes/raven/raven-leistungen.md),
[Osman](../../../../../docs/themes/osman/osman-start.md),
[Unify](../../../../../docs/themes/unify/unify-services.md).
