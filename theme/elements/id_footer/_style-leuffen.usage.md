---
description: Erhält den vorhandenen mehrspaltigen Footer mit CTA, Linkgruppen und Meta-Zeile.
---

# Mehrspaltiger Footer

`style-leuffen` verteilt die vorhandenen Gruppen gleichmäßig. CTA und
Abschlusszeile sind optional. Der Style funktioniert auch mit den Gruppen
der anderen Footer.

```html
<footer id="footer" class="style-leuffen">
  <div class="cta xl:is-desktop">
    <p>Gemeinsam den nächsten Schritt gehen.</p>
    <a class="btn btn-primary" href="/kontakt">Kontakt</a>
  </div>
  <nav class="footer-groups xl:is-desktop" aria-label="Footer">
    <section>
      <h2>Informationen</h2>
      <ul class="links"><li><a href="/kontakt">Kontakt</a></li></ul>
    </section>
  </nav>
  <div class="bottom">
    <div class="meta">Kontakt und rechtliche Hinweise</div>
  </div>
</footer>
```

`xl:is-desktop` nutzt das registrierte TrunkJS Responsive.
Texte, Ziele und Linkgruppen bleiben im HTML beziehungsweise in den
vorhandenen Includes; der Style enthält keine Website-Daten.
