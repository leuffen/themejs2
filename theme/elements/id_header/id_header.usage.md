---
description: Gemeinsamer Sass-Entry für id_header.
---

Wird von `theme/index.scss` geladen. Consumer verwenden ausschließlich
`@use "@leuffen/themejs2" as themejs;` und `themejs.theme()`.

- [style-default](_style-default.usage.md)

## Beispiel

Das Beispiel gehört direkt in den editierbaren HTML-Frame.
Die gemeinsame Theme-Basis muss geladen sein; der feste Bereich wird
über `id="header"` und `style-default` angesprochen.

```html
<header id="header" class="style-default container py-4">
  <h1>Unsere Praxis</h1>
  <p>Persönlich für Sie da.</p>
</header>
```

## Breadcrumb-Header

Der Include `layout/header/breadcrumbs.html` verwendet dieselbe Frame-ID
mit der gemeinsamen [Breadcrumb-Struktur](_breadcrumbs.usage.md).
Sein expliziter Default ist `style-soft-band`; `style-default` bleibt
für den bisherigen Bild-/Titel-Header erhalten.

- [Minimal](_style-minimal.usage.md)
- [Sanftes Band](_style-soft-band.usage.md)
- [Segmente](_style-segments.usage.md)
- [Im Seitenkopf](_style-page-heading.usage.md)
- [Rücklink](_style-back-link.usage.md)

Der vorhandene Styler-Loader lädt `id_header.styler.ts` automatisch.
Er bietet die fünf Optionen nur für `header#header > nav.breadcrumbs` an.
`lg:is-desktop` nutzt den bereits vorhandenen TrunkJS-Wrapper; die Basis
funktioniert ohne Modusklasse. Mobile Linkflächen, Umbrüche,
Elternauflösung und der URL-Override sind in der gemeinsamen Usage beschrieben.
