---
description: Button-Gruppen mit einer Flexbox je Absatz und optionaler Desktop-Ansicht.
---

# Hero-Button-Bar

`.hero-button-bar` funktioniert auch außerhalb von `ntl-hero`. Jeder Button
füllt standardmäßig die Breite seines Absatzes. Das optionale `nte-icon`
steht links vom Text. Bei gemischter Formatierung hält ein `span` die
Beschriftung als ein Flex-Item zusammen.

Mit `section-class="xl:is-desktop"` setzt TrunkJS Responsive ab XL die Klasse
`desktop` auf die Gruppe. Dann teilen sich die Buttons eines Absatzes die
Breite gleichmäßig und zeigen das Icon über dem Text. Die höchste
Beschriftung bestimmt die Höhe aller Buttons über alle Absätze hinweg.
Eine Leerzeile beginnt eine neue Reihe. Ein einzelner Button füllt die Reihe.

In Medic bleibt die `.hero-box` auf dem Desktop schmal. Jede Button-Reihe
füllt die gesamte Innenbreite der Box aus.

```markdown
---
{: layout="3;.hero-button-bar" section-class="xl:is-desktop"}

[<nte-icon class="bi bi-calendar-plus" aria-hidden="true"></nte-icon> Termin](/services/online-termin.html){: .btn .btn-primary}
[<nte-icon class="bi bi-card-heading" aria-hidden="true"></nte-icon> Rezept](/services/online-rezept.html){: .btn .btn-primary}

[Kontakt und Anfahrt](/misc/kontakt-anfahrt.html){: .btn .btn-primary}
```

Ohne `xl:is-desktop` bleiben die Buttons untereinander. Für einen früheren
Wechsel genügt etwa `lg:is-desktop`.
