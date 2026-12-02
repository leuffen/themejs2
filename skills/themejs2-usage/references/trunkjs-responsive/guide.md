# TrunkJS Responsive

`tj-responsive` im Frame wiederverwenden; keine zweite Registrierung
oder Wrapper. Bei Content-Änderungen Klassen, Styles, Breakpoints erhalten.

Reihenfolge: vorhandene Klassen/Utilities → Breakpoint-Präfix →
dokumentierte `--nt-*` → `style`/`style-{breakpoint}` → selten
Arbitrary Values. Keine erfundenen Tokens, eigenen Resize Listener,
`@media`-Regeln oder Nachbau der Component-Responsive-API.

```html
<div class="-md:d-none md-xl:d-block.shadow xl:d-flex"></div>
<div class="width-[100%]:md:width-[50%]"></div>
```

Arbitrary Values: Runtime-CSS, keine Precompilation; nur Escape Hatch,
wiederkehrende Werte als Token/Utility. Vor Nutzung [API](references/responsive-api.md)
lesen; Markdown: [Responsive Content](references/themejs2-responsive-content.md).
