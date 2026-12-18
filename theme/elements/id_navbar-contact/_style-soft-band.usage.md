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

Nur `.contact-copy` erhält `-xl:d-none`: Unter 1200 px bleiben Telefon und
Anfahrt als Iconlinks sichtbar. Der Terminbutton bleibt verfügbar.
Das automatische Einklappen nutzt weiterhin `with-collapse-on-scroll`;
Farben und Schrift stammen aus den aktiven Profiles.
