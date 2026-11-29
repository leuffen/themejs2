# Content Pane: Markdown und Layout

## Inhalt

- [Kramdown: ein Block und seine Attribute](#kramdown-ein-block-und-seine-attribute)
- [Layout-Index und Section-Grenzen](#layout-index-und-section-grenzen)
- [HTML, Jekyll und Shortcuts](#html-jekyll-und-shortcuts)

Dieser Leitfaden ergänzt die Regeln der mitgelieferten Skills
`content-pane-usage` und `content-pane-layout` mit konkreten ThemeJS2-Beispielen.
Für Markdown, Kramdown und Jekyll gilt: Ist Content Pane Bestandteil der
Website, werden Überschriften zu einer Section-Hierarchie und layout-Attribute
zu Layout-Elementen. Das vorhandene Jekyll-Front-Matter erhalten.

Bei einer normalen Inhaltsanpassung die bestehende Section-Hierarchie, alle
layout-Attribute, IDs, Klassen, Slots und Komponenten unverändert lassen.
Die folgenden Muster für neue Strukturen nur verwenden, wenn ein neuer
Seitenaufbau oder eine Layoutänderung ausdrücklich beauftragt wurde.

## Kramdown: ein Block und seine Attribute

Attribute stets unmittelbar nach dem zugehörigen Block ohne Leerzeile
schreiben. Auch Tabellen, Links, Bilder und horizontale Linien dürfen
Kramdown-Attribute besitzen.

```markdown
## Unsere Leistungen
{: layout="ntl-2col" section-style="--cols: 6;" }

Ein kurzer Einleitungstext.

### Diagnostik

Fachliche Details.
```

Eine Heading mit layout gehört zur gleichen Section. Die Gliederung ergibt
sich aus den Heading-Leveln: h1 und h2 entsprechen dem Layout-Index 2, h3
entspricht 3, h4 entspricht 4 usw. Explizite Indizes nur einsetzen, wenn
die Gliederung das gewünschte Container-Ende nicht beschreiben kann.

## Layout-Index und Section-Grenzen

Die [Layout-Referenz](../../content-pane-layout/SKILL.md) definiert die
Indexnotation und Selector-Syntax. Attribute mit dem Präfix `section-`
werden ohne Präfix auf die erzeugte Section übertragen.

Bei einem Container ohne eigene Überschrift stattdessen eine horizontale
Linie mit Layout verwenden. Das HR erhält ohne expliziten Index die Ebene
der letzten festen Section plus 0,5:

```markdown
## Häufige Fragen

Einleitender Absatz außerhalb des Akkordeons.

---
{: layout="nte-accordion[exclusive]" }

### Wie vereinbare ich einen Termin?

Über die im Projektkontext genannte Kontaktmöglichkeit.

### Was sollte ich mitbringen?

Nur belegte Angaben aufführen.
```

Für Layouts, die mehrere gleichrangige Sections umfassen, einen expliziten
HR-Wrapper mit anschließendem Abschluss einsetzen:

```markdown
---
{: layout="1;div" }

## Einstieg

Einführung.

## Weitere Inhalte

Details.

---
{: layout="/1;" }
```

## HTML, Jekyll und Shortcuts

Standard-Markdown und Kramdown bevorzugen. Rohes HTML nur für verschachtelte
Strukturen verwenden, die sich nicht sinnvoll so abbilden lassen.
Ist der optionale Content-Pane-Pre-Parser text-block im Seitenrahmen aktiviert,
einzelne Elemente als eigenen Zeilen-Shortcut schreiben:

```markdown
#[i class="bi bi-shield-check" aria-hidden="true"]
#[nte-input type="email" name="email" label="E-Mail"]
```

Shortcuts nicht inline in Überschriften, Links oder Fließtext schreiben.
Bei text-block kann ein Element-Selector aus Tag, #ID und .Klassen mit
normalen HTML-Attributen folgen; > eröffnet optionalen HTML-Inhalt.
Für void-Elemente wie img oder input keinen inneren Inhalt angeben.
Den Pre-Parser niemals für nicht vertrauenswürdigen HTML-Inhalt aktivieren.

Referenzen aus TrunkJS: packages/content-pane/skills/content-pane-usage/SKILL.md,
packages/content-pane/skills/content-pane-layout/SKILL.md und
packages/content-pane/skills/content-pane-usage/references/best-practices.md.
