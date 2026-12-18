---
description: Button-Gruppen mit einer Flexbox je Absatz und optionaler Desktop-Ansicht.
---

# Hero-Button-Bar

`.hero-button-bar` funktioniert auch außerhalb von `ntl-hero`. Jeder Button
füllt standardmäßig die Breite seines Absatzes. Das optionale `nte-icon`
steht links vom Text. Bei gemischter Formatierung hält ein `span` die
Beschriftung als ein Flex-Item zusammen.

Mit `section-class="xl:is-desktop"` setzt TrunkJS Responsive ab XL die Klasse
`is-desktop` auf die Gruppe. Dann teilen sich die Buttons eines Absatzes die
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

## Diagnoseaktionen innerhalb einer Card

Die Gruppe funktioniert im Content einer Card mit denselben Optionen.
Ein explizites Unterlayout hält mehrere Links in einem Absatz zusammen;
der Abschluss beendet nur die Gruppe, nicht die Card.

```markdown
### Unsere Diagnostik
{: .header }

Informationen zu Untersuchungen und ihrem Ablauf.
{: .header }

---
{: layout="3.5;.hero-button-bar" section-class="xl:is-desktop" }

[<nte-icon class="bi bi-droplet" aria-hidden="true"></nte-icon> Laborpakete]({{ page.url | relative_url }}#laborpakete){: .btn .btn-primary }
[<nte-icon class="bi bi-heart-pulse" aria-hidden="true"></nte-icon> Diagnostik](/leistungen/innere-medizin.html){: .btn .btn-primary }

---
{: layout="/;" }
```

Der Ausschnitt steht in einer vorhandenen `ntl-card-row`. Die Linkziele
müssen zur jeweiligen Website gehören. Sprunglinks erhalten die aktuelle
Seiten-URL über `page.url | relative_url`, damit der vorhandene Base-URL-Vertrag
sie nicht zur Startseite umleitet. Für reine Informationen ohne
Linkziel eine normale Liste verwenden. Im Styler lassen sich die Gruppe,
ihre Buttons und Icons auch außerhalb des Hero auswählen.
