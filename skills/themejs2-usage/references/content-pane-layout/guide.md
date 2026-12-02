# Content Pane layout

`layout`: Section-Tree positionieren, Section durch Selector hinter `;`
ersetzen; Kinder, ID, Klassen und Attribute übernehmen. `section-*`
ohne Präfix an die erzeugte Section übertragen.

| Syntax | Funktion |
| --- | --- |
| `layout="x"` | i ableiten; Section erzeugen, Selector x anwenden |
| `layout="3;x"` | i=3 explizit |
| `layout="=3;"` | vorhandene Section i=3 erweitern |
| `layout="!;"` | Element ohne Section erhalten |
| `layout="/3;"` | i=3 und tiefere Ebenen schließen; nur HR |
| `layout="/;"` | aktuellen HR-Wrapper schließen; nur HR |

Headings: i=Heading-Level, h1/h2 beide 2. HR ohne i: letzter fixer i+0.5.
Explizites i nur für sonst nicht ausdrückbare Grenzen.
Selector: `layout="div#kontakt.container[data-kind=info]"`.
Legacy: `+i` = `=i`, `-i` = `!i`.

Markdown/Kramdown/Jekyll: [Usage](../content-pane-usage/guide.md),
[Beispiele](../content-pane-usage/references/best-practices.md).
Custom Elements, Slot-Routing, Nested Layouts: TrunkJS
`content-pane-content-elements`-Skill.
