---
description: Kombinierbare Markenpaletten und Schriftfamilien für die Runtime-Vorschau.
---

`variant-*` wählt das vollständige Profil. Eine zusätzliche `color-*`-Klasse überschreibt dessen Markenfarben (Primary, Accent, Secondary, Neutral sowie Link-/Focus-Rollen); `font-*` überschreibt die Schriftfamilie für Text und Überschriften. Profil-spezifische Flächen, Typografiegrößen und Komponentenregeln bleiben erhalten. Ohne zusätzliche Klasse gelten die Profilwerte. Die Website-Layer-Overrides behalten Vorrang.

```html
<body class="variant-mueller color-raven font-work-sans">
<nte-theme-switcher
    data-variant="variant-dommer variant-epraxis variant-mueller variant-osman variant-raven variant-unify"
    data-color="color-dommer color-epraxis color-mueller color-osman color-raven color-unify"
    data-font="font-open-sans font-work-sans font-ubuntu font-garamond">
</nte-theme-switcher>
</body>
```

Die Auswahlgruppen werden vom Switcher unabhängig in sessionStorage gespeichert. Benötigt die gruppenfähige Version von @nextrap/nte-theme-switcher.
