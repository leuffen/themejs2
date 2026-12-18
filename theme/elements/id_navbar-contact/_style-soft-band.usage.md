---
description: Sanftes Band für die obere Kontaktleiste.
---

# Sanftes Band

Kontakte mit kleinen Labels und runden Icons stehen auf einer ruhigen Fläche;
die Terminbuchung bleibt die hervorgehobene Aktion.

Geeignet für Praxen mit telefonischer und digitaler Terminvergabe sowie
Beratungsstellen mit Kontakt- und Buchungsangebot.

## Anwendung

Im vollständigen [Basisbeispiel](id_navbar-contact.usage.md#beispiel) nur den
öffnenden Tag der Kontaktzeile durch diesen Ausschnitt ersetzen; die vorhandenen
Kontaktlinks und der schließende Tag bleiben bestehen:

```html
<nte-navbar-line id="navbar-contact"
                 class="style-soft-band with-collapse-on-scroll xl:is-desktop">
```

Telefon und Anfahrt behalten `-xl:d-none` und sind unter 1200 px ausgeblendet.
Der Terminbutton bleibt sichtbar. Das automatische Einklappen nutzt weiterhin
`with-collapse-on-scroll`; Farben und Schrift stammen aus den aktiven Profiles.
