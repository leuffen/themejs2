---
description: Stellt kurze Schwerpunkte als Liste oder als durch Punkte getrennte Zeile dar.
---

# Schwerpunkte

`style-specialties` gehört auf eine normale `ul`-Liste.
Der Modifier `is-horizontal` ordnet die Einträge in einer
umbruchfähigen Zeile mit dekorativen Trennpunkten an. Über
`xl:is-horizontal` aktiviert das vorhandene TrunkJS Responsive
dieselbe Darstellung erst ab XL.

## Markdown

```markdown
## Unsere Schwerpunkte
{: layout="ntl-2col" }

- Beratung
- Diagnostik
- Begleitung
{: .style-specialties .xl:is-horizontal }
```

Die Liste eignet sich auch für kurze Produktmerkmale oder Fachgebiete.
Ohne Modifier bleibt sie untereinander angeordnet.
