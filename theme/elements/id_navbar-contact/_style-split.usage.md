---
description: Geteilte Leiste für die obere Kontaktleiste.
---

# Geteilte Leiste

Die Buchung füllt einen eigenen Abschnitt über die Höhe der Kontaktzeile.
Telefon und Anfahrt stehen davor auf der Primärfläche.

Geeignet für Praxen mit hervorgehobener Online-Buchung sowie Beratungsangebote
mit direkter Reservierung.

## Anwendung

Im vollständigen [Basisbeispiel](id_navbar-contact.usage.md#beispiel) nur den
öffnenden Tag der Kontaktzeile durch diesen Ausschnitt ersetzen; die vorhandenen
Kontaktlinks und der schließende Tag bleiben bestehen:

```html
<nte-navbar-line id="navbar-contact"
                 class="style-split with-collapse-on-scroll xl:is-desktop">
```

Telefon und Anfahrt behalten `-xl:d-none` und sind unter 1200 px ausgeblendet.
Der Terminbutton bleibt sichtbar. Das automatische Einklappen nutzt weiterhin
`with-collapse-on-scroll`; Farben und Schrift stammen aus den aktiven Profiles.
