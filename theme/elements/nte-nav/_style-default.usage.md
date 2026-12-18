---
description: Horizontale und vertikale Seitennavigation
---

# Horizontale und vertikale Seitennavigation

`is-horizontal` und `is-vertical` sind die bestehenden dokumentierten
Ausrichtungsoptionen. `is-compact` reduziert die Größe; `is-dark`
wählt helle Farbrollen auf einer primären Hintergrundfläche. Für mobile
Menüs verschiebt `tj-element-relocator` dieselben Einträge in eine zweite
vertikale Navigation. Die Variant entscheidet nicht über die Ausrichtung.

```html
<nte-nav class="is-horizontal is-compact" aria-label="Hauptnavigation">
  <nte-nav-item href="/">Start</nte-nav-item>
  <nte-nav-item href="/kontakt.html">Kontakt</nte-nav-item>
</nte-nav>
```
