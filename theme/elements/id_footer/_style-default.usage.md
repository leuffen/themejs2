---
description: Einfacher Website-Abschluss
---

# Einfacher Website-Abschluss

`#footer.style-default` verwendet die primäre Fläche mit zugehöriger
Kontrasttextfarbe. Navigation und Kontaktdaten bleiben editierbares
Markup; andere vollständige Frames können eigene Styles wählen.

```html
<footer id="footer" class="style-default">
  <div class="container py-3">
    <a href="/impressum.html">Impressum</a>
  </div>
</footer>
```

Mit `style-default` folgt der Footer dem Profil. `default-compact`
hält die Gruppen auch unter Dommer und Raven kompakt.
`--footer-background`, `--footer-text-color`, `--footer-border` und
`--footer-gap` am Footer überschreiben Fläche, Text, obere Linie und
Gruppenabstand. Die Linkziele bleiben in den Includes.
