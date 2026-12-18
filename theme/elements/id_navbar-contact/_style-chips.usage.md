---
description: Kontaktchips für die obere Kontaktleiste.
---

# Kontaktchips

Telefon, Anfahrt und Buchung bilden eine kompakte Aktionsgruppe am rechten
Rand. Die Kontaktlinks erhalten eigene umrandete Flächen.

Geeignet für Praxen mit ruhiger Wortmarke sowie Studios mit kompakter
Kontakt- und Buchungsnavigation.

## Anwendung

Im vollständigen [Basisbeispiel](id_navbar-contact.usage.md#beispiel) nur den
öffnenden Tag der Kontaktzeile durch diesen Ausschnitt ersetzen; die vorhandenen
Kontaktlinks und der schließende Tag bleiben bestehen:

```html
<nte-navbar-line id="navbar-contact"
                 class="style-chips with-collapse-on-scroll xl:is-desktop">
```

Nur `.contact-copy` erhält `-xl:d-none`: Unter 1200 px bleiben Telefon und
Anfahrt als Iconlinks sichtbar. Der Terminbutton bleibt verfügbar.
Das automatische Einklappen nutzt weiterhin `with-collapse-on-scroll`;
Farben und Schrift stammen aus den aktiven Profiles.
