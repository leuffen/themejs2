# @trunkjs/responsive API

## Class syntax

Ranges `[from,to)`; Standard-Breakpoints (px): xs=0, sm=576, md=768,
lg=992, xl=1200, xxl=1400.

| Syntax | Aktiv |
| --- | --- |
| `-md:x` | unter md |
| `md:x`, `md-:x` | ab md |
| `md-xl:x` | md bis unter xl |
| `md:a.b` | a und b ab md |
| `base:md:a:xl:b` | base unter md, a ab md, b ab xl |

## Complete example

```html
<div class="card -md:d-none md-xl:d-block.shadow xl:d-flex"
     style="width:100%;color:black"
     style-md="width:50%"
     style-xl="width:33%;color:red">
  Content
</div>
```

`style-{breakpoint}`: Merge je Property; spätere Breakpoints überschreiben
nur deklarierte Properties.

## Runtime arbitrary values

```html
<div class="width-[100%]:md:width-[50%]:xl:width-[33.333%]"></div>
<p class="md:text-size-[22px]">Content</p>
```

Runtime-CSS ohne Build-Extraktion. `layer` am vorhandenen `tj-responsive`
setzt Cascade-Layer. Leerzeichen als Unterstrich: `width-[calc(100%_-_2rem)]`.
Utilities: Größe, Spacing, Typography, Position, ausgewählte Flex/Grid-Maße,
Border-Größe/Radius, Opacity, Z-Index. `text-size` = `font-size`.
Keine URLs oder beliebigen CSS-Properties.

## Agent rule

[Responsive Guide](../guide.md): Arbitrary Values nur als seltene
Einzelwert-Ausnahme; wiederkehrende Werte als Token/Utility.
