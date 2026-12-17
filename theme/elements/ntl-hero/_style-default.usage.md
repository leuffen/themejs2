---
description: Hero mit Hintergrundbild und optionalem Overlay auf schmalen Bildschirmen
---

# Hero mit Bild und Inhaltsbox

Ohne Style-Klasse verwendet `ntl-hero` automatisch `style-default`.
Setze das Bild in den Slot `bg` und die `.hero-box` direkt in den Hero.
Auf großen Bildschirmen liegt die Box über dem Bild. Sobald der Hero in
`mode="mobile"` wechselt, steht die Box unter dem Bild. Der Breakpoint
kommt von der Komponente (`--breakpoint`, standardmäßig `xl`).

```markdown
---
{: layout="2;ntl-hero"}

![Blick in die Praxis](/assets/praxis.webp)
{: slot="bg"}

---
{: layout="2.5;.hero-box"}

# Willkommen in unserer Praxis
{: layout="3"}
```

## Overlay beibehalten

Ersetze für ein dauerhaftes Overlay die erste Layout-Zeile durch
`{: layout="2;ntl-hero.default-box-overlay"}`. Der Modifier steht am Hero.
Das Bild füllt den Hintergrund aus. Bei langen Texten oder mehreren
Buttonzeilen wächst der Hero mit der Box. Ohne `.hero-box` gilt die
native Höhensteuerung der Komponente.

Die Startseiten von Müller und Medic zeigen beide Einstellungen.

Für kurze Unterseitentitel `ntl-hero.default-compact` wählen. Breite und
Position der direkten `.hero-box` folgen dem Profil. In Mobile und Tablet
steht sie ohne Overlay unter dem Bild. Ohne Bild bleibt nur die Inhaltsbox.
