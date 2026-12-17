---
description: Mehrspaltiger Footer mit eigener Abschlussleiste
---

`#footer.style-raven` fixiert diese Darstellung unabhängig vom Profil.
Für automatische Umschaltung unter Raven und Dommer
[style-default](./_style-default.usage.md) beibehalten.

```html
<footer id="footer" class="style-raven">
  <div class="footer-groups xl:desktop">
    <address>Praxis am Markt</address>
    <nav><a href="/kontakt.html">Kontakt</a></nav>
  </div>
</footer>
```

Die Gruppen stehen mobil untereinander. Ab XL erhält jede vorhandene
Gruppe eine Spalte. Die Variablen entsprechen dem Default.
