# Content Pane: Markdown und Layout

Gemeinsame Beispiele und Syntax:
[Usage-Guide](../../../../../../../themejs2-usage/references/content-pane-usage/guide.md),
[Layout-Index](../../../../../../../themejs2-usage/references/content-pane-layout/guide.md),
[Best Practices](../../../../../../../themejs2-usage/references/content-pane-usage/references/best-practices.md).
Strukturschutz nach Usage-Guide; Alt-Syntax `+i/-i` nicht neu verwenden.

## Kramdown: ein Block und seine Attribute

```markdown
## Unsere Leistungen
{: layout="ntl-2col" section-style="--cols: 6;" }

Einleitung.

### Diagnostik

Details.
```

## Layout-Index und Section-Grenzen

Selector: `layout="nte-card#kontakt.highlighted[data-kind=info]"`;
`section-class`/`section-style` gehen an erzeugte Section.
Headinglose HR-Container und explizite Indizes: Best Practices.

## HTML, Jekyll und Shortcuts

```markdown
#[i class="bi bi-shield-check" aria-hidden="true"]
#[nte-input type="email" name="email" label="E-Mail"]
```

`text-block` nur für vertrauenswürdigen Content. Vollständige Zeile;
Raw-HTML nur bei komplexer Verschachtelung. Jekyll Front Matter erhalten.
