---
description: Blendet das Hero-Hintergrundbild in Mobile und Tablet aus.
---

# Hintergrundbild in der gestapelten Ansicht ausblenden

`is-image-hidden-mobile` blendet den Inhalt des Hero-Slots `bg` in
`mode="mobile"` und `mode="tablet"` aus. Text, Box und weitere belegte
Inhaltsslots bleiben sichtbar und bestimmen die Höhe; der Bildbereich
hinterlässt keinen Platzhalter.

Die Option gilt für alle vier Hero-Styles und verwendet deren vorhandene
Breakpoints. Auf Desktop bleibt das Bild erhalten. Sie ist mit
`with-box-overlay`, `with-glass`, `is-overlapping` und den dekorativen
Desktop-Übergängen kombinierbar.

```markdown
---
{: layout="2;ntl-hero.with-curve.is-image-hidden-mobile.is-compact" }

![Blick in die Praxis](/assets/praxis.webp)
{: slot="bg" }

---
{: layout="2.5;.hero-box" }

# Willkommen in unserer Praxis
{: layout="3" }

Informationen und persönliche Beratung.
```

Der Modifier betrifft ausschließlich den direkten `bg`-Slot. Bilder im
Text oder Footer-Slider bleiben erhalten. Ohne `bg` ändert er nichts.
Das Ausblenden per CSS garantiert nicht, dass die Bilddatei nicht geladen wird.

Im Styler steht die Option bei vorhandenem Hintergrundbild bereit.
Höhen-, Hintergrund- und Boxbreiten-Regler, die in diesem Zustand keine
Wirkung haben, werden in Mobile/Tablet ausgeblendet.
