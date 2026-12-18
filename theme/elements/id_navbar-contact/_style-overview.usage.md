---
description: Kontaktübersicht für die obere Kontaktleiste.
---

# Kontaktübersicht

Telefon und Anfahrt erhalten eigene Labels. Straße und Ort erscheinen in
getrennten Zeilen; der Desktop-Frame bietet dafür zusätzliche Höhe.

Geeignet für Praxisstandorte mit wichtiger Anfahrtsinformation sowie lokale
Servicezentren mit Kontakt- und Terminangebot.

## Anwendung

Im vollständigen [Basisbeispiel](id_navbar-contact.usage.md#beispiel) nur den
öffnenden Tag der Kontaktzeile durch diesen Ausschnitt ersetzen; die vorhandenen
Kontaktlinks und der schließende Tag bleiben bestehen:

```html
<nte-navbar-line id="navbar-contact"
                 class="style-overview with-collapse-on-scroll xl:is-desktop">
```

Nur `.contact-copy` erhält `-xl:d-none`: Unter 1200 px bleiben Telefon und
Anfahrt als Iconlinks sichtbar. Der Terminbutton bleibt verfügbar.
Das automatische Einklappen nutzt weiterhin `with-collapse-on-scroll`;
Farben und Schrift stammen aus den aktiven Profiles.
