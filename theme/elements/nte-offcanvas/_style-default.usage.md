---
description: Seitliches Navigationsmenü
---

# Seitliches Navigationsmenü

Der Default wird automatisch gewählt. `is-full-width` erweitert
die Fläche auf die Viewportbreite; mit `-lg:is-full-width` wirkt
der Modifier nur unterhalb LG. Das bestehende `tj-responsive` ist nötig.
Öffnen und Schließen erfolgen über die öffentliche Offcanvas-API.

```html
<nte-offcanvas id="navigation" class="-lg:is-full-width" aria-label="Navigation">
  <nte-nav class="is-vertical" aria-label="Seiten">
    <nte-nav-item href="/">Start</nte-nav-item>
  </nte-nav>
</nte-offcanvas>
```
