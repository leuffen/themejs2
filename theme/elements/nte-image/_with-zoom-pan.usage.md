---
description: Einzelbild oder aktiven Slide langsam zoomen und schwenken.
---

`with-zoom-pan` wechselt die Startrichtung bei jedem zweiten Bild.
`--zoom-pan-duration` legt die Dauer je Richtung fest (Default 8s).
Inaktive Bilder pausieren. Bei reduzierter Bewegung entfällt der Effekt.
Die Animation ersetzt die optionale Blend-Animation. Der Opacity-Fade bleibt.

```html
<nte-image class="with-zoom-pan" style="--zoom-pan-duration: 12s">
  <img src="/praxis.jpg" alt="Praxis">
</nte-image>
```
