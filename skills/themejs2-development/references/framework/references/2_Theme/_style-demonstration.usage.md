---
description: Öffnungszeiten-Tabelle mit Zeilenüberschriften, Trennlinien und optionalem Dark Modifier.
---

# Öffnungszeiten

`style-open-hours` am table; `open-hours-dark` optional.

## Markdown

```markdown
| Wochentag | Sprechzeit |
| --- | --- |
| Montag | 09:00–17:00 Uhr |
| Dienstag | 09:00–15:00 Uhr |
{: .style-open-hours .open-hours-dark }
```

## HTML mit Zeilenüberschrift

`th scope="row"` richtet den Wochentag am Zeilenanfang aus.

```html
<table class="style-open-hours">
  <tbody>
    <tr>
      <th scope="row">Montag</th>
      <td>09:00–17:00 Uhr</td>
    </tr>
  </tbody>
</table>
```

[SCSS](_style-demonstration.scss)
