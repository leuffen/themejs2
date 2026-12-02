# Content Pane usage best practices

[Usage](../guide.md), [Layout-Syntax](../../content-pane-layout/guide.md).

## Heading-owned layout

```markdown
## Unsere Leistungen
{: layout="ntl-2col" section-style="--cols: 6;" }

Einleitung.

### Diagnostik

Details.
```

## Headingless layout between outline levels

Einleitung außerhalb des Accordions; HR-Level letzter fixer i+0.5.

```markdown
## Häufige Fragen

Einleitung.

---
{: layout="nte-accordion[initial-open-index='0'][exclusive]"}

### Wie vereinbare ich einen Termin?

Belegte Kontaktmöglichkeit.

### Was sollte ich mitbringen?

Belegte Angaben.
```

## Temporary wrapper and closing control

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

Content after the wrapper.
```

Closing-HR wird nicht gerendert.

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

## Demo Viewer

```ts
import '@trunkjs/content-pane';
import { defineDemo } from '@trunkjs/demo-viewer';
import markdown from './example.md?raw';

export default defineDemo({
  title: 'Content Pane example',
  description: 'Heading-derived layout rendered from Markdown',
  markdown,
  wrapper_html: '<tj-content-pane>{{content}}</tj-content-pane>',
});
```

Ohne Wrapper kein Section-Tree/keine Layout-Transformation.
[Upstream](https://github.com/trunkjs/trunkjs-monorepo/tree/main/content-pane/skills).
