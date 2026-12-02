# Content Pane verwenden

`tj-content-pane` erzeugt aus Jekyll-/Demo-/CMS-HTML den Heading-basierten
Section-Tree (Markdown als Input, sofern kein anderer Renderer definiert).
Vorhandenen Frame prüfen: z. B. [website-default.html](../../../../docs/_layouts/website-default.html),
`pre-parser="text-block"`. Kein zweiter Wrapper.

## Bestehende Inhalte bearbeiten

[Strukturschutz](../edit-site/guide.md#bestehende-seiten-struktur-erhalten):
Heading-Marker, Trenner, Section-Grenzen, Kramdown-Attribute und Position,
Shortcuts, Tags, Selectors, Klassen und Attribute exakt erhalten.
Nur beauftragten sichtbaren Text ändern. Neue/duplizierte Blöcke nur auf
Auftrag mit intakter Syntax; Diff prüfen.

## Markdown und Layout

Attribute ohne Leerzeile direkt nach Block (auch Tabellen, Bilder, Links, HR).
Jekyll Front Matter erhalten. Bei `layout` [Syntax](../content-pane-layout/guide.md)
laden; i bevorzugt ableiten. Nur native Tags/registrierte Custom Elements
aus [Bausteinkatalog](../../../../docs/content/aerzte/__INDEX.md); unbekannte
Custom Elements erzeugen Fehler. Maximal ein `style-*`, automatischen
Default weglassen.

```markdown
## Kontakt
{: layout="div#kontakt.container" }

Kontaktinformationen.

### Anfahrt

Anfahrtsbeschreibung.
```

## Einzelne Elemente mit Shortcuts

```markdown
#[nte-input type="email" name="email" label="E-Mail"]

#[img.hero src="/hero.jpg" alt="Hero image"]

#[div role="status" > <strong>Gespeichert</strong>]
```

Bei `pre-parser="text-block"`: ganze eigene Zeile, Tag, optional `#id`,
`.klasse`, HTML-Attribute; `>` leitet inneres HTML ein. Void-Elemente
ohne Inhalt, Custom Elements gepaart. Nicht inline oder als Link behandeln.
Verschachtelung bei Bedarf per HTML. Nur vertrauenswürdiges HTML parsen.
Fehlerhafte Shortcuts bleiben stehen (Warnung möglich); Ausgabe prüfen.
Andere Consumer können den Parser per `pre-parser` ersetzen/deaktivieren;
öffentliche Exports: `TextBlockPreParser`, `ContentPanePreParser`.

## Referenzen

- [Beispiele](references/best-practices.md): Sections, HR, Kramdown, Tabellen,
  Jekyll, Shortcuts.
- [Responsive](../trunkjs-responsive/guide.md).
- [Demo Viewer / Markdown-Layouts](../../../themejs2-development/references/framework/references/4_Libraries/content-pane-usage/references/themejs2-markdown-layouts.md).
