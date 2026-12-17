# Setup und Migration

## Gemeinsame API

```scss
@use "@leuffen/themejs2" as themejs;
:where(:root) {
  @include themejs.theme();
}
```

Jekyll: `body_class: "variant-default color-mueller font-dommer"`.
`layout:` bleibt unabhängig. Body Classes direkt im Front Matter oder in
Jekyll Config Defaults setzen; kein Mapping oder Fallback im Layout.
Migration der Body-Klassen:

| Bisher | Neu |
| --- | --- |
| `variant-mueller` | `variant-default color-mueller font-mueller` |
| `variant-raven` | `variant-raven color-raven font-raven` |
| `variant-dommer` | `variant-dommer color-dommer font-dommer` |
| `variant-osman` | `variant-osman color-osman font-osman` |
| `variant-epraxis` | `variant-epraxis color-epraxis font-epraxis` |
| `variant-leuffen` | `variant-leuffen color-leuffen font-leuffen` |

Kundenprojekte und Layout-Kette prüfen; alte Müller-Klasse entfällt.
Ohne aktive Profile gelten gemeinsame Element-Basis und Nextrap-Defaults.

Migration: alte Entries/`all.scss` entfernen, `theme-*` → `variant-*`.
Hero-Bildpanel → style-image-text; Editorial → style-editorial;
Kampagne → style-campaign; Raven-2col-Hero → style-hero. Weitere: Sidecars.

## Lokale Entwicklung

[Kickstart](https://nfra.infracamp.org/) im Root: `kickstart`; im Container
`npm install`, `kick dev`. [Build/Release/CDN](framework/7_Repository-Entwicklung.md).

## Weitere Quellen

- [Architektur](../../../docs/_theme-architecture.md)
- [Best Practices](../../../BEST_PRACTICE.md)
- [Includes](../../../README_INCLUDES.md)
- [Demo](../../../docs/index.md)
- [XD EPraxis](https://xd.adobe.com/view/7290d634-af00-4094-ae0f-fd4c6d63d1ab-27c3/screen/1244a5ba-fac0-4dd7-bede-fbb3413d2c11/)

## Lokale Anpassungen ohne Legacy CSS

Einzelwerte: Utilities/Style-Attribute, TrunkJS-Responsive-Syntax.
Neue Klasse nur bei funktionaler Lücke, allgemeiner Wiederverwendung,
ohne Seiteneffekte/Reihenfolgeabhängigkeit. [§ 2](framework/2_Theme.md).
