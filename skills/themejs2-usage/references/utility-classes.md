# Utility-Klassen

Quelle: [Nextrap style-utils](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-styles/style-utils/.ai-usage-info.md).
Bootstrap-ähnliche Syntax, aber kein vollständiges Bootstrap. Wertebereiche
bezeichnen tatsächlich dokumentierte Varianten; nicht ungeprüft erweitern.

| Bereich | Klassen |
| --- | --- |
| Margin | `m-0..5`, `mt/me/mb/ms/mx/my-0..5`; `mt/me/mb/ms-auto` |
| Padding | `p-0..5`, `pt/pe/pb/ps/px/py-0..5` |
| Farben | `bg-*`, `text-*`, `border-*`: primary, accent, secondary, tertiary, success, info, warning, danger, light, dark, white, black |
| Background | `bg-*-subtle`, `bg-*-emphasis` für vorhandene Tokens, `bg-soft-*` für dokumentierte Subtle-Aliase, `bg-gray`, `bg-gray-dark`, `bg-gray-100..900` in 100er-Schritten |
| Text-/Border-Grau | `text-gray-1..9`, `border-gray-1..9`, `text-auto` |
| Schrift | `fs-1..6`, `fw-light/lighter/normal/medium/semibold/bold/bolder`, `fst-italic/normal`, `lh-1/sm/base/lg`, `font-monospace`, `text-reset` |
| Grid | `row`, `col`, `col-auto`, `col-1..12`, `offset-1..12`, `row-cols-1..6`, `g/gx/gy-0..6` |
| Border | `border`, `border-top/end/bottom/start`, `border-0`, `border-{side}-0`, `border-1..5`, `border-opacity-10/25/50/75/100` |
| Radius | `rounded`, `rounded-0..5`, `rounded-{top/end/bottom/start}` und `-0..5`, `rounded-circle`, `rounded-pill` und deren `-0..5` |
| Container | `container`, `container-fluid` |
| Display | `d-none/inline/inline-block/block/flex/inline-flex/grid/inline-grid/table/table-row/table-cell` |
| Flex | `flex-row/column/row-reverse/column-reverse`, `flex-wrap/nowrap/wrap-reverse`, `flex-fill`, `flex-grow-0/1`, `flex-shrink-0/1` |
| Ausrichtung | `justify-content-start/end/center/between/around/evenly`, `align-items-start/end/center/baseline/stretch`, `align-content-start/end/center/between/around/stretch`, `align-self-auto/start/end/center/baseline/stretch` |
| Reihenfolge und Gap | `order-first/0..5/last`, `gap-0..5`, `gap-x/y-1..5` |
| Listen | `list-unstyled`, `list-inline`, `list-checked`, `list-item-removed`, `list-item-unavailable` |
| Größe | `w/h-100/75/50/25/auto`, `vw-100`, `vh-100` |
| Text | `text-start/end/center`, `text-wrap/nowrap/break/truncate`, `text-lowercase/uppercase/capitalize`, `text-decoration-none/underline/line-through` |
| Tabellen | `table`, `table-bordered` |

Kramdown:

```markdown
## Kontakt
{: .text-primary .mb-2 }

Ein Hinweis.
{: .p-3 .bg-primary-subtle }
```

Responsive Klassen mit TrunkJS: [Responsive](trunkjs-responsive/guide.md).
