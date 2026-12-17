# Native Element-Klassen

Quelle: [Nextrap style-elements](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-styles/style-elements/.ai-usage-info.md).
Base + Modifier nach Vertrag; kein vollständiges Bootstrap.

| Pattern | Klassen |
| --- | --- |
| Rich Content | `prose`, `prose-xl` |
| Tabellen | `table`, `table-striped`, `table-bordered`, `table-hover`, `table-sm` |
| Listen | `list`, `list-unstyled`, `list-inline`, `list-inline-item`, `list-diamond` |
| Statuslisten | `list-status-plain`, `list-status-circle`, `list-item-tick`, `list-item-cross` |
| List Groups | `list-group`, `list-group-flush` |
| Container | `container`, `container-fluid` |
| Metadaten | `badge` |
| Schließen | `close-btn` |

```html
<ul class="list list-status-circle">
  <li class="list-item-tick">Verfügbar</li>
  <li class="list-item-cross">Nicht verfügbar</li>
</ul>
```

## ThemeJS2-Styles

Style-Details: `theme/elements/<tag>/_style-<name>.usage.md`;
Element-Usage verlinkt, jeweilige Sidecar vor Nutzung lesen.

| Element / Usage | Style-Klassen und gemeinsame Klassen |
| --- | --- |
| [id_footer](../../../theme/elements/id_footer/id_footer.usage.md) | `style-default` |
| [id_header](../../../theme/elements/id_header/id_header.usage.md) | `style-default` |
| [leuffen-announcements](../../../theme/elements/leuffen-announcements/leuffen-announcements.usage.md) | `style-banner` |
| [table](../../../theme/elements/table/table.usage.md) | `style-default`, `style-open-hours`, `style-timeline` |
| [tj-content-pane](../../../theme/elements/tj-content-pane/tj-content-pane.usage.md) | `style-default` |
| [ul](../../../theme/elements/ul/ul.usage.md) | `style-default`, `style-specialties` |

## Misc-Patterns

Usage: `theme/misc/<bereich>/_<name>.usage.md`.

- `content/`: `badges`, `box-primary`, `box-secondary`, `card-grid`, `content-footer`, `content-stack`, `data-kicker`, `focus-list`, `grid-container`, `icon-grid`, `icon-heading`, `lead-serif`, `profile-quote`, `text-strong`, `warning`.
- `dommer/`: `content`.
- `feature-media/`: `feature-media`.
- `hero-arrows/`: `hero-arrows`.
- `hero-form/`: `hero-form`.
- `trust/`: `trust`.
- `leuffen/`: `site-footer`.
