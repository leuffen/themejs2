---
description: Gemeinsamer Sass-Entry für den eigenständigen Breadcrumb-Frame.
---

Wird von `theme/index.scss` geladen. Consumer verwenden ausschließlich
`@use "@leuffen/themejs2" as themejs;` und `themejs.theme()`.

## Breadcrumb-Header

Der Include `layout/header/breadcrumbs.html` verwendet die eigenständige Frame-ID `header-breadcrumbs`
mit der gemeinsamen [Breadcrumb-Struktur](_breadcrumbs.usage.md).
Sein expliziter Default ist `style-soft-band`; `style-default` bleibt
für den bisherigen Bild-/Titel-Header erhalten.

- [Minimal](_style-minimal.usage.md)
- [Sanftes Band](_style-soft-band.usage.md)
- [Segmente](_style-segments.usage.md)
- [Im Seitenkopf](_style-page-heading.usage.md)
- [Rücklink](_style-back-link.usage.md)

Der vorhandene Styler-Loader lädt `id_header-breadcrumbs.styler.ts` automatisch.
Er bietet die fünf Optionen ausschließlich für `header#header-breadcrumbs` an.
`lg:is-desktop` nutzt den bereits vorhandenen TrunkJS-Wrapper; die Basis
funktioniert ohne Modusklasse. Mobile Linkflächen, Umbrüche,
Elternauflösung und der URL-Override sind in der gemeinsamen Usage beschrieben.
