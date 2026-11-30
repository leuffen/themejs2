# Content Pane usage best practices

Use these examples with [content-pane-usage](../SKILL.md) and the
[layout syntax reference](../../content-pane-layout/SKILL.md).

## Heading-owned layout

```markdown
## Unsere Leistungen
{: layout="ntl-2col" section-style="--cols: 6;" }

Ein kurzer Einleitungstext.

### Diagnostik

Fachliche Details.
```

## Headingless layout between outline levels

The introduction remains outside the accordion; the questions are inside it.

```markdown
## Häufige Fragen

Einleitender Absatz.

---
{: layout="nte-accordion[initial-open-index='0'][exclusive]"}

### Wie vereinbare ich einen Termin?

Über die im Projektkontext genannte Kontaktmöglichkeit.

### Was sollte ich mitbringen?

Nur belegte Angaben aufführen.
```

## Temporary wrapper and closing control

The wrapper spans two sibling sections, but not the third.

```markdown
---
{: layout="1;div"}

## Intro

Intro content.

## Features

Feature content.

---
{: layout="/1;"}

## Outside

Content after the temporary wrapper.
```

## Selectors and section attributes

```markdown
## Feature
{: layout="div#primary.container[data-kind=product]" section-class="py-4" section-aria-label="Primary feature"}

Feature content.
```

## Tables and other attributed blocks

```markdown
| Tag | Sprechzeit |
| --- | --- |
| Montag | 08:00–12:00 |
{: .style-open-hours }
```

## Jekyll and website content

```markdown
---
title: Products
layout: website-default
---

## Products
{: layout="div.container"}

Product overview.
```

## Single-element shortcuts

```markdown
#[i class="bi bi-shield-check" aria-hidden="true"]

#[nte-input type="email" name="email" label="E-Mail"]
```

Upstream examples: [TrunkJS content-pane skills](https://github.com/trunkjs/trunkjs-monorepo/tree/main/packages/content-pane/skills).
