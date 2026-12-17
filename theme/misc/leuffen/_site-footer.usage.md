---
description: Erhält den vorhandenen mehrspaltigen Footer mit CTA, Linkgruppen und Meta-Zeile.
---

# Bestehender mehrspaltiger Footer

Dieses Pattern gehört ausschließlich zum editierbaren HTML-Frame.
Die Klasse `.business` gruppiert CTA, Navigation und Meta-Zeile.
Die gemeinsame Markenleiste verwendet unabhängig davon `.leuffen-footer`.

```html
<footer id="footer" class="style-default">
  <div class="business">
    <div class="cta xl:desktop">
      <p>Gemeinsam den nächsten Schritt gehen.</p>
      <a class="btn btn-primary" href="/kontakt">Kontakt</a>
    </div>
    <nav class="links xl:desktop" aria-label="Footer">
      <section>
        <h2>Informationen</h2>
        <ul><li><a href="/kontakt">Kontakt</a></li></ul>
      </section>
    </nav>
    <div class="bottom">
      <div class="meta">Kontakt und rechtliche Hinweise</div>
    </div>
  </div>
</footer>
```

`xl:desktop` nutzt das registrierte TrunkJS Responsive.
Texte, Ziele und Linkgruppen bleiben im HTML beziehungsweise in den
vorhandenen Includes; der Style enthält keine Website-Daten.
