# Native Element-Klassen

Quelle: [Nextrap style-elements](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-styles/style-elements/.ai-usage-info.md).
Base-Klassen und Modifier nach ihrem Vertrag kombinieren; kein Bootstrap
voraussetzen.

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

ThemeJS2-spezifische native Styles und Misc-Patterns:

- `id_footer`: [`style-default`](../../../theme/elements/id_footer/_style-default.usage.md), [id_footer](../../../theme/elements/id_footer/id_footer.usage.md).
- `id_header`: [`style-default`](../../../theme/elements/id_header/_style-default.usage.md), [id_header](../../../theme/elements/id_header/id_header.usage.md).
- `leuffen-announcements`: [`style-banner`](../../../theme/elements/leuffen-announcements/_style-banner.usage.md), [leuffen-announcements](../../../theme/elements/leuffen-announcements/leuffen-announcements.usage.md).
- `table`: [`style-default`](../../../theme/elements/table/_style-default.usage.md), [`style-open-hours`](../../../theme/elements/table/_style-open-hours.usage.md), [`style-timeline`](../../../theme/elements/table/_style-timeline.usage.md), [table](../../../theme/elements/table/table.usage.md).
- `tj-content-pane`: [`style-default`](../../../theme/elements/tj-content-pane/_style-default.usage.md), [tj-content-pane](../../../theme/elements/tj-content-pane/tj-content-pane.usage.md).
- `ul`: [`style-default`](../../../theme/elements/ul/_style-default.usage.md), [`style-specialties`](../../../theme/elements/ul/_style-specialties.usage.md), [ul](../../../theme/elements/ul/ul.usage.md).

## Misc-Patterns

- [content/_badges](../../../theme/misc/content/_badges.usage.md)
- [content/_box-primary](../../../theme/misc/content/_box-primary.usage.md)
- [content/_box-secondary](../../../theme/misc/content/_box-secondary.usage.md)
- [content/_card-grid](../../../theme/misc/content/_card-grid.usage.md)
- [content/_content-footer](../../../theme/misc/content/_content-footer.usage.md)
- [content/_content-stack](../../../theme/misc/content/_content-stack.usage.md)
- [content/_data-kicker](../../../theme/misc/content/_data-kicker.usage.md)
- [content/_focus-list](../../../theme/misc/content/_focus-list.usage.md)
- [content/_grid-container](../../../theme/misc/content/_grid-container.usage.md)
- [content/_icon-grid](../../../theme/misc/content/_icon-grid.usage.md)
- [content/_icon-heading](../../../theme/misc/content/_icon-heading.usage.md)
- [content/_lead-serif](../../../theme/misc/content/_lead-serif.usage.md)
- [content/_profile-quote](../../../theme/misc/content/_profile-quote.usage.md)
- [content/_text-strong](../../../theme/misc/content/_text-strong.usage.md)
- [content/_warning](../../../theme/misc/content/_warning.usage.md)
- [dommer/_content](../../../theme/misc/dommer/_content.usage.md)
- [feature-media/_feature-media](../../../theme/misc/feature-media/_feature-media.usage.md)
- [hero-arrows/_hero-arrows](../../../theme/misc/hero-arrows/_hero-arrows.usage.md)
- [hero-form/_hero-form](../../../theme/misc/hero-form/_hero-form.usage.md)
- [trust/_trust](../../../theme/misc/trust/_trust.usage.md)
- [unify/_site-footer](../../../theme/misc/unify/_site-footer.usage.md)
