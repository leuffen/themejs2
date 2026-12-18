---
description: Mehrspaltiger Footer mit eigener Abschlussleiste
---

`#footer.style-raven` fixiert diese Darstellung unabhängig vom Profil.
Für automatische Umschaltung unter Raven und Dommer
[style-default](./_style-default.usage.md) wählen.

```html
<footer id="footer" class="style-raven">
  <div class="footer-groups xl:is-desktop">
    <section aria-labelledby="footer-raven-brand">
      <strong id="footer-raven-brand">Praxis am Markt</strong>
    </section>
    <section aria-labelledby="footer-raven-contact">
      <h3 id="footer-raven-contact">Kontakt</h3>
      <div class="links"><a href="/kontakt.html">Anfahrt</a></div>
    </section>
  </div>
</footer>
```

Die Gruppen stehen mobil untereinander. Ab XL erhält jede vorhandene
Gruppe eine Spalte. Die Variablen entsprechen dem Default.
