# NTL-Layouts

Registrierte Layouts nutzen. Nextrap = Slots/Parts/Variablen; ThemeJS2 =
Styles/Modifier. Usage-Vertrag vor Upstream-Beispiel; Paketstand prüfen.

| Layout | Optionen und Zusammenbau |
| --- | --- |
| [ntl-hero](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-layout/ntl-hero/.ai-usage-info.md) | Slots `bg`, `top-title`, `title`, Default, `footer`; Variablen `--bg-color`, `--container-width`, `--min-height`, `--max-height`, `--top-offset`, `--breakpoint`. |
| [ntl-2col](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-layout/ntl-2col/.ai-usage-info.md) | `header`, `top`, Main, `aside`, `bottom`, `footer`; direkte Bildabsätze automatisch Aside, `.keep` verhindert dies. `--cols` = Main-Anteil von 12, `--gap`, `--breakpoint`, `--inner-padding`. |
| [ntl-card-row](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-layout/ntl-card-row/.ai-usage-info.md) | Direkte Sections werden Cards; Header/Footer-Slots; `--cols` = Breite je Card im 12er-Raster, ggf. Card-Override; `--gutter-x/y` mit Einheit, `--breakpoint`, `--min-width`, `--max-width`. Mobile stapelt; horizontale Folge nur bei dokumentiertem Modifier. |
| [ntl-card-grid](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-layout/ntl-card-grid/README.md) | Explizite Cards; `--cols` = Anzahl Grid-Spalten, `--cols-tablet`, `--cols-mobile`; `with-min-width` mit `--min-width` und optional `--max-width`, sofern im verwendeten Style verfügbar. |
| [ntl-columns](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-layout/ntl-columns/.ai-usage-info.md) | Center als Default, Slots `start`, `end`; `.aside` für Auto-End; `--start-cols`, `--center-cols`, `--end-cols`, `--breakpoint`; dokumentierte Klassen `is-desktop`, `is-mobile`, `is-reversed`, `with-empty-columns`. |
| [ntl-image-gallery](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-layout/ntl-image-gallery/.ai-usage-info.md) | Direkte Bilder und Markdown-Bildabsätze; `--aspect-ratio`, `--min-image-width`, `--gap`, `--breakpoint`, optional `with-lightbox`. |
| [ntl-footer](https://github.com/nextrap/nextrap-monorepo/blob/main/nextrap-layout/ntl-footer/README.md) | Footer-Komposition; tatsächliches Website-Layout und Paketquellen prüfen. Keine nicht dokumentierten Optionen annehmen. |

`--cols`: Row = 12er-Breite, Grid = Track-Anzahl. Defaults/Breakpoints prüfen.

## ThemeJS2-Styles und Unterklassen

| Style | Modifier/Content-Klassen |
| --- | --- |
| Hero default | Direkte `.hero-box` und `bg`; Eine Familie aus `with-curve`, `with-stripes`, `with-tiles`, `with-box-overlay`; Kurve mit `is-concave`/`is-wave`, Streifen mit `is-vertical`; optional `is-compact`, `with-reveal`, bei Streifen `with-motion`; `--hero-stripe-width`, `--hero-stripe-gap`, `--hero-stripe-slant`, `--hero-tile-size`; `with-background-fade` mit `--hero-background-fade-height` für den Auslauf hinter Folgeabschnitten |
| Alle Hero-Styles | `is-image-hidden-mobile` blendet den `bg`-Slot in Mobile/Tablet ohne reservierten Bildbereich aus |
| Hero image-text | `.box`, `with-glass`, `is-overlapping`, `is-compact` |
| Hero campaign | `.hero-copy`, `.trust-list`, `.hero-form` |
| Card Row ribbon | `is-dark`, `is-content-only`, `is-overlapping` (nicht Mobile; passender Vorgänger nötig) |
| Card mit Bildhintergrund | `with-image-background` auf Default-Card beziehungsweise einzelner Card in Default-Row; vorhandener `image`-Slot, alle Textregionen darüber; `--overlay-background` |
| Card-Header | Heading, direktes `nte-icon` und Unterzeile jeweils mit `.header` im gemeinsamen `header`-Slot; übriger Content im Default-Slot |
| 2col flowline | Optionales direktes `nte-icon` in Main, Aktion als `.aside`-Absatz; Mobile/Tablet stapeln, Icon bleibt links |
| 2col testimonial | `.testimonial-quote`, `.testimonial-person`, `.testimonial-role`; `with-portrait`, `is-reversed-desktop` |

Maximal ein `style-*` je Instanz. Style-Details: `theme/elements/<tag>/_style-<name>.usage.md`;
Element-Usage verlinkt, jeweilige Sidecar vor Nutzung lesen.
Die [Card-Header-Komposition](../../../theme/elements/nte-card/_style-default.usage.md)
verwendet den bestehenden Slot auch innerhalb der Default- und Pricing-Row.

| Element / Usage | Style-Klassen und gemeinsame Klassen |
| --- | --- |
| [ntl-2col](../../../theme/elements/ntl-2col/ntl-2col.usage.md) | `style-card`, `style-cta`, `style-default`, `style-faq`, `style-feature-grid`, `style-feature`, `style-flowline`, `style-form`, `style-hero`, `style-logo-cloud`, `style-saas-hero`, `style-step`, `style-subpage-lead`, `style-subscribe`, `style-testimonial`, `style-video` |
| [ntl-card-row](../../../theme/elements/ntl-card-row/ntl-card-row.usage.md) | `style-default`, `style-feature-list`, `style-footer`, `style-metrics`, `style-pricing`, `style-ribbon`, `style-stories`, `style-testimonial`, `style-timeline`, `style-tool-gallery` |
| [ntl-columns](../../../theme/elements/ntl-columns/ntl-columns.usage.md) | `style-default` |
| [ntl-image-gallery](../../../theme/elements/ntl-image-gallery/ntl-image-gallery.usage.md) | `style-default`, `style-masonry`, `style-bento`, `style-justified`; `with-zoom`, `with-motion`, `with-grayscale`, `with-lightbox` |
| [ntl-hero](../../../theme/elements/ntl-hero/ntl-hero.usage.md) | `style-campaign`, `style-default`, `style-editorial`, `style-image-text`; [.hero-box](../../../theme/elements/ntl-hero/classes/_hero-box.usage.md), [Übergänge](../../../theme/elements/ntl-hero/_with-curve.usage.md), [Bild ausblenden](../../../theme/elements/ntl-hero/_is-image-hidden-mobile.usage.md) |
| [.hero-button-bar](../../../theme/elements/hero-button-bar/hero-button-bar.usage.md) | Ein Absatz pro Gruppe, optional `xl:is-desktop` für gleich breite Buttons mit Icon oben |

[Hero-Komposition](hero-and-composition.md).
