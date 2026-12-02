# TrunkJS Responsive: Klassen und Styles im Markdown

[API](responsive-api.md): Syntax, Breakpoints, Runtime Values.
[Guide](../guide.md): Priorität, vorhandene Registrierung, Strukturschutz.

## Klassen an Breakpoints koppeln

Kramdown direkt unter Block:

```markdown
- Erstes Leistungsmerkmal
- Zweites Leistungsmerkmal
{: .d-block .xl:d-flex }
```

Auch projektspezifische Klassen sind kombinierbar:
`d-block:md:d-flex:xl:d-none`, `md:d-block.shadow`.

```html
<div class="card -md:d-none md-xl:d-block.shadow xl:d-flex"
     style="width:100%;color:black"
     style-md="width:50%"
     style-xl="width:33%;color:red">
  Inhalt
</div>
```

## Runtime Arbitrary Values nur als Ausnahme

`width-[100%]:md:width-[50%]`, `md:text-size-[22px]`.
Keine eigene Komponentenanpassung, wenn deren `mode`-API ausreicht.
