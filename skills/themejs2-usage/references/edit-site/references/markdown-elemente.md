# Markdown mit vorhandenen ThemeJS2-Elementen

Bei reinen Inhaltsänderungen Struktur nach [edit-site](../guide.md) erhalten.
Bildwechsel richten sich nach den
[Bildregeln](../../page-specific-rules/references/images.md).

## Syntax

- Texte, Bilder, Listen und Tabellen in Standard-Markdown schreiben.
- Kramdown-Attribute ohne Leerzeile direkt unter ihren Block setzen.
  `layout` am Heading oder HR steuert eine Content-Pane-Section.
- Für Ebenen und Section-Grenzen
  [Content Pane Layout](../../content-pane-layout/guide.md) lesen.
- `#[...]` nur bei aktivem `text-block` verwenden; jeder Shortcut steht
  allein auf einer vollständigen Zeile, niemals inline.
- Pro Element höchstens eine `style-*`-Klasse wählen; den automatischen
  Default bei NTL/NTE weglassen. Nur dokumentierte Modifier ergänzen.
- IDs, Slots und Klassen nach Komponentenvertrag verwenden. Ein Formular
  oder einen Consent-Blocker nicht durch funktionsloses Markup ersetzen.

## Bausteine auswählen

Der [Ärzte-Katalog](../../../../../docs/content/aerzte/__INDEX.md) verlinkt
Vorlagen, Tabellen, Includes und die aktuelle Usage jedes Bausteins.

| Aufgabe | Vorhandener Baustein |
| --- | --- |
| Text und Bild, Profil, Kontakt | `ntl-2col` |
| Karten und verlinkte Leistungen | `ntl-card-row` |
| Hero | `ntl-hero` oder `ntl-2col.style-hero` |
| FAQ und längere Erläuterungen | `nte-accordion` |
| Externe Inhalte nach Zustimmung | `nte-consent-blocker` |
| Angebundenes Formular | `tj-form` und `nte-input` |

Neue Kompositionen nur im beauftragten Umfang verwenden:

```markdown
## Leistungen
{: layout="ntl-card-row" section-style="--cols: 6;" }

### Beratung

Belegte Beschreibung des Angebots.

### Untersuchung

Belegte Beschreibung des Angebots.
```

Die Überschriften bilden hier die Karten. `--cols` gibt ihre Breite im
Zwölfspaltenraster an, nicht die Anzahl der Karten.

Weitere Beispiele: [Raven-Start](../../../../../docs/themes/raven/raven-start.md),
[Raven-Leistungen](../../../../../docs/themes/raven/raven-leistungen.md),
[Osman-Start](../../../../../docs/themes/osman/osman-start.md) und
[Unify-Services](../../../../../docs/themes/unify/unify-services.md).
