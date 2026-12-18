---
description: Minimal für die obere Kontaktleiste.
---

# Minimal

Telefonnummer und Anfahrt bleiben kompakte Links ohne Zusatzlabels.
Eine feine untere Linie grenzt die Kontaktzeile von der Hauptnavigation ab.

Geeignet für Praxen mit umfangreicher Hauptnavigation sowie Dienstleister,
deren Kontaktleiste wenig Raum beanspruchen soll.

## Anwendung

Im vollständigen [Basisbeispiel](id_navbar-contact.usage.md#beispiel) nur den
öffnenden Tag der Kontaktzeile durch diesen Ausschnitt ersetzen; die vorhandenen
Kontaktlinks und der schließende Tag bleiben bestehen:

```html
<nte-navbar-line id="navbar-contact"
                 class="style-minimal with-collapse-on-scroll xl:is-desktop">
```

Telefon und Anfahrt behalten `-xl:d-none` und sind unter 1200 px ausgeblendet.
Der Terminbutton bleibt sichtbar. Das automatische Einklappen nutzt weiterhin
`with-collapse-on-scroll`; Farben und Schrift stammen aus den aktiven Profiles.
