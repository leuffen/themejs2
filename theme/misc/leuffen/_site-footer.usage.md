---
description: Erhält den vorhandenen mehrspaltigen Footer mit CTA, Linkgruppen und Meta-Zeile.
---

# Bestehender mehrspaltiger Footer

Dieses Pattern gehört ausschließlich zum editierbaren HTML-Frame.
Die Klassen `leuffen-business-footer*` gestalten die mehrspaltige Fußzeile.
Die gemeinsame Markenleiste verwendet unabhängig davon `.leuffen-footer`.

```html
<footer id="footer" class="style-default leuffen-business-footer">
  <div class="leuffen-business-footer__container">
    <div class="leuffen-business-footer__cta xl:desktop">
      <p>Gemeinsam den nächsten Schritt gehen.</p>
      <a class="btn btn-primary" href="/kontakt">Kontakt</a>
    </div>
    <nav class="leuffen-business-footer__links xl:desktop" aria-label="Footer">
      <section class="leuffen-business-footer__column">
        <h2>Informationen</h2>
        <ul><li><a href="/kontakt">Kontakt</a></li></ul>
      </section>
    </nav>
    <div class="leuffen-business-footer__bottom">
      <div class="leuffen-business-footer__meta">Kontakt und rechtliche Hinweise</div>
    </div>
  </div>
</footer>
```

`xl:desktop` nutzt das registrierte TrunkJS Responsive.
Texte, Ziele und Linkgruppen bleiben im HTML beziehungsweise in den
vorhandenen Includes; der Style enthält keine Website-Daten.
