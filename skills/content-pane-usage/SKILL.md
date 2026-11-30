---
name: content-pane-usage
description: >-
  Markdown-Inhalte für @leuffen/themejs2 und tj-content-pane verfassen und
  bearbeiten. Bei Kramdown-Attributen, Abschnittsstrukturen, layout-Attributen
  und text-block-Shortcuts verwenden.
---

# Content Pane verwenden

`tj-content-pane` ordnet das von Jekyll erzeugte HTML anhand der
Überschriften zu Sections. Prüfe den vorhandenen Seitenrahmen; in den
aktuellen ThemeJS2-Vorlagen liegt der Wrapper beispielsweise in
[`website-default.html`](../../docs/_layouts/website-default.html) mit
`pre-parser="text-block"`. Keinen zweiten Wrapper im Seiteninhalt anlegen.

## Bestehende Inhalte bearbeiten

Bei reinen Textänderungen gelten der
[Strukturschutz und die Abschlussprüfung](../edit-site/SKILL.md#bestehende-seiten-struktur-erhalten).
Nur beauftragte Inhalte ändern. Muster für neue Strukturen erlauben keine
Umgestaltung bestehender Seiten.

## Markdown und Layout

Schreibe Attribute direkt unter den zugehörigen Block, ohne Leerzeile.
Das gilt auch für Tabellen, Bilder, Links und horizontale Linien.
Erhalte vorhandenes Jekyll-Front Matter. Ist Content Pane Bestandteil der
Website, behandle Markdown standardmäßig als Content-Pane-Eingabe, sofern
kein anderer Rendering-Pfad dokumentiert ist.

```markdown
## Kontakt
{: layout="div#kontakt.container" }

Hier stehen die vorhandenen Kontaktinformationen.

### Anfahrt

Hier steht die Beschreibung der Anfahrt.
```

Bei jedem `layout`-Attribut zusätzlich
[content-pane-layout](../content-pane-layout/SKILL.md) lesen.
Bevorzuge die aus Überschriften abgeleiteten Ebenen. Setze explizite Indizes
nur für Grenzen, die sich damit nicht ausdrücken lassen.

Verwende native HTML-Tags oder tatsächlich registrierte Theme-Komponenten
aus dem [Bausteinkatalog](../../docs/content/aerzte/__INDEX.md).
Unbekannte Custom-Element-Namen führen bei der Layout-Anwendung zu einem
Fehler. Pro Element höchstens eine `style-*`-Klasse verwenden; den
automatischen `style-default` bei NTE/NTL im neuen Markup weglassen.

## Einzelne Elemente mit Shortcuts

Bei aktiviertem `text-block`-Pre-Parser einzelne Elemente als eigene
vollständige Zeile schreiben:

```markdown
#[nte-input type="email" name="email" label="E-Mail"]

#[div role="status" > Gespeichert]
```

Der Ausdruck beginnt mit dem Tag-Namen. `#id`, `.klasse` und normale
HTML-Attribute können folgen; `>` eröffnet optionalen inneren HTML-Inhalt.
Void-Elemente wie `img` und `input` dürfen keinen inneren Inhalt erhalten.

Shortcuts nicht inline in Überschriften, Links oder Fließtext schreiben
und nicht als Markdown-Links behandeln. Für verschachtelte Strukturen,
die sich nicht mit Markdown, Attributen oder einem einzelnen Shortcut
ausdrücken lassen, gezielt HTML verwenden. Inneren HTML-Inhalt nur aus
vertrauenswürdigen Quellen übernehmen; den Pre-Parser nicht für nicht
vertrauenswürdigen HTML-Inhalt aktivieren.

Fehlerhafte Shortcuts bleiben stehen und können eine Warnung erzeugen;
prüfe die Ausgabe statt jedes `#[...]` als erfolgreich gerendert anzusehen.

## Referenzen

- [Anwendungsbeispiele](references/best-practices.md): Sections, HR-Wrapper,
  Kramdown, Tabellen, Jekyll und Shortcuts.
- [Responsive Content](../trunkjs-responsive/SKILL.md): vorhandene
  Breakpoint-Klassen und `style-{breakpoint}`.
