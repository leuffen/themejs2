# NTL-Layouts

Verwende die bereits registrierten Layouts. Slots, Parts und Variablen
stammen aus Nextrap, die hier verlinkten Style- und Modifier-Klassen aus
ThemeJS2. Die jeweilige Usage-Datei ist der konkrete Vertrag; upstream
Beispiele nicht ungeprüft in ThemeJS2 übernehmen.

| Layout | Optionen und Zusammenbau |
| --- | --- |
| [ntl-hero](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-layout/ntl-hero/.ai-usage-info.md) | Slots `bg`, `top-title`, `title`, Default, `footer`; Variablen `--bg-color`, `--container-width`, `--min-height`, `--max-height`, `--top-offset`, `--breakpoint`. |
| [ntl-2col](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-layout/ntl-2col/.ai-usage-info.md) | `header`, `top`, Main, `aside`, `bottom`, `footer`; direkte Bildabsätze automatisch Aside, `.keep` verhindert dies. `--cols` = Main-Anteil von 12, `--gap`, `--breakpoint`, `--inner-padding`. |
| [ntl-card-row](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-layout/ntl-card-row/.ai-usage-info.md) | Direkte Sections werden Cards; Header/Footer-Slots; `--cols` = Breite je Card im 12er-Raster, ggf. Card-Override; `--gutter-x/y` mit Einheit, `--breakpoint`, `--min-width`, `--max-width`. Mobile stapelt; horizontale Folge nur bei dokumentiertem Modifier. |
| [ntl-card-grid](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-layout/ntl-card-grid/README.md) | Explizite Cards; `--cols` = Anzahl Grid-Spalten, `--cols-tablet`, `--cols-mobile`; `with-min-width` mit `--min-width` und optional `--max-width`, sofern im verwendeten Style verfügbar. |
| [ntl-columns](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-layout/ntl-columns/.ai-usage-info.md) | Center als Default, Slots `start`, `end`; `.aside` für Auto-End; `--start-cols`, `--center-cols`, `--end-cols`, `--breakpoint`; dokumentierte Klassen `desktop`, `mobile`, `reverse`, `preserve-empty`. |
| [ntl-footer](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-layout/ntl-footer/README.md) | Footer-Komposition; tatsächliches Website-Layout und Paketquellen prüfen. Keine nicht dokumentierten Optionen annehmen. |

Bei `ntl-card-row` und `ntl-card-grid` hat `--cols` unterschiedliche
Bedeutung. Prüfe Default und responsive Zustände je Komponente.

## ThemeJS2-Styles und Unterklassen

Wichtige dokumentierte Modifier und Content-Klassen:

- Hero `style-image-text`: `.box`, `image-text-glass`, `image-text-overlap`, `image-text-compact`.
- Hero `style-campaign`: `.hero-copy`, `.trust-list`, `.hero-form`.
- Card Row `style-ribbon`: `ribbon-dark`, `ribbon-content-only`, `ribbon-overlap` (außerhalb Mobile; nur bei passendem vorherigem Abschnitt).
- 2col `style-testimonial`: `.testimonial-quote`, `.testimonial-person`, `.testimonial-role`; `testimonial-portrait`, `reverse-desktop`.

Die folgenden verlinkten Sidecars beschreiben sämtliche jeweiligen Style-Optionen und Beispiele. Pro Instanz höchstens eine `style-*`-Klasse.

### ntl-2col

- [`style-card`](../../../theme/elements/ntl-2col/_style-card.usage.md)
- [`style-cta`](../../../theme/elements/ntl-2col/_style-cta.usage.md)
- [`style-default`](../../../theme/elements/ntl-2col/_style-default.usage.md)
- [`style-faq`](../../../theme/elements/ntl-2col/_style-faq.usage.md)
- [`style-feature-grid`](../../../theme/elements/ntl-2col/_style-feature-grid.usage.md)
- [`style-feature`](../../../theme/elements/ntl-2col/_style-feature.usage.md)
- [`style-form`](../../../theme/elements/ntl-2col/_style-form.usage.md)
- [`style-hero`](../../../theme/elements/ntl-2col/_style-hero.usage.md)
- [`style-logo-cloud`](../../../theme/elements/ntl-2col/_style-logo-cloud.usage.md)
- [`style-saas-hero`](../../../theme/elements/ntl-2col/_style-saas-hero.usage.md)
- [`style-step`](../../../theme/elements/ntl-2col/_style-step.usage.md)
- [`style-subpage-lead`](../../../theme/elements/ntl-2col/_style-subpage-lead.usage.md)
- [`style-subscribe`](../../../theme/elements/ntl-2col/_style-subscribe.usage.md)
- [`style-testimonial`](../../../theme/elements/ntl-2col/_style-testimonial.usage.md)
- [`style-video`](../../../theme/elements/ntl-2col/_style-video.usage.md)
- [ntl-2col](../../../theme/elements/ntl-2col/ntl-2col.usage.md)

### ntl-card-row

- [`style-default`](../../../theme/elements/ntl-card-row/_style-default.usage.md)
- [`style-feature-list`](../../../theme/elements/ntl-card-row/_style-feature-list.usage.md)
- [`style-footer`](../../../theme/elements/ntl-card-row/_style-footer.usage.md)
- [`style-metrics`](../../../theme/elements/ntl-card-row/_style-metrics.usage.md)
- [`style-pricing`](../../../theme/elements/ntl-card-row/_style-pricing.usage.md)
- [`style-ribbon`](../../../theme/elements/ntl-card-row/_style-ribbon.usage.md)
- [`style-stories`](../../../theme/elements/ntl-card-row/_style-stories.usage.md)
- [`style-testimonial`](../../../theme/elements/ntl-card-row/_style-testimonial.usage.md)
- [`style-timeline`](../../../theme/elements/ntl-card-row/_style-timeline.usage.md)
- [`style-tool-gallery`](../../../theme/elements/ntl-card-row/_style-tool-gallery.usage.md)
- [ntl-card-row](../../../theme/elements/ntl-card-row/ntl-card-row.usage.md)

### ntl-columns

- [`style-default`](../../../theme/elements/ntl-columns/_style-default.usage.md)
- [ntl-columns](../../../theme/elements/ntl-columns/ntl-columns.usage.md)

### ntl-hero

- [`style-campaign`](../../../theme/elements/ntl-hero/_style-campaign.usage.md)
- [`style-default`](../../../theme/elements/ntl-hero/_style-default.usage.md)
- [`style-dommer`](../../../theme/elements/ntl-hero/_style-dommer.usage.md)
- [`style-editorial`](../../../theme/elements/ntl-hero/_style-editorial.usage.md)
- [`style-image-text`](../../../theme/elements/ntl-hero/_style-image-text.usage.md)
- [`.hero-box`](../../../theme/elements/ntl-hero/classes/_hero-box.usage.md)
- [`.hero-button-bar`](../../../theme/elements/ntl-hero/classes/_hero-button-bar.usage.md)
- [ntl-hero](../../../theme/elements/ntl-hero/ntl-hero.usage.md)

Für Hero und komplette Markdown-Kompositionen siehe [Hero und Komposition](hero-and-composition.md).
