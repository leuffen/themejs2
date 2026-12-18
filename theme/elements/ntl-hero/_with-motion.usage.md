---
description: Verändert langsam die Abstände der Hero-Streifen.
---

# Abstandsmotion

`with-motion` ergänzt ausschließlich `with-stripes`. In einem
16-Sekunden-Zyklus pendeln die Abstände zwischen 0,6× und 1,6× des
Grundabstands: bei `--hero-stripe-gap: 10px` also zwischen **6 und 16 px**.

```markdown
{: layout="2;ntl-hero.with-stripes.with-motion.is-compact" }
```

Bandbreiten, Deckkraft und Textfläche bleiben unverändert. Der Hero
reserviert den größten benötigten Rand von Anfang an; der Text bewegt
sich nicht mit. Die Bewegung gilt nur auf Desktop und bei
`prefers-reduced-motion: no-preference`.

Hover oder Fokus innerhalb des Hero pausiert die Abstandsmotion.
Ein optionaler `with-reveal`-Aufbau läuft davon unabhängig zu Ende.
Kacheln und Kurven erhalten durch `with-motion` keine Animation.
