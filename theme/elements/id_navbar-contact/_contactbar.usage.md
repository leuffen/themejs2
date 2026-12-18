---
description: Gemeinsame Parts, Kontaktlinks und Responsive-Basis des Frames navbar-contact.
---

# Gemeinsame Basis

`id_navbar-contact.scss` lädt die Basis einmal vor den fünf Style-Mixins.
Sie gilt ausschließlich für den festen Kontakt-Frame; vorhandene Navbar-Lines
und die Meldungsleiste werden nicht angesprochen.

| Element oder Klasse | Aufgabe |
| --- | --- |
| `nte-navbar-line#navbar-contact` | Vorhandene Slots, Parts und Scrollzustände. |
| `.contact-phone[slot="start"]` | Sichtbarer Telefonlink mit `aria-label`. |
| `.contact-location[slot="start"]` | Optionaler sichtbarer Anfahrtslink mit `aria-label`. |
| `.contact-booking[slot="end"]` | Sichtbarer Terminbutton auf Basis von `btn btn-primary`. |
| `.contact-icon` | Icon innerhalb eines Kontaktlinks. |
| `.contact-copy` | Textgruppe mit `-xl:d-none`; unter xl ausgeblendet. |
| `.contact-label` | Label für Band und Kontaktübersicht. |
| `.contact-value` | Telefonnummer oder Anschrift. |
| `.contact-street`, `.contact-city` | Getrennte Adressbestandteile für die Übersicht. |

Die Deklarationen liegen in `themes.components` nach dem Navbar-Entry.
Die feste Frame-ID setzt sich gegen die Parent-Pairings der Hauptnavigation
durch; der spätere Layer `themes.utilities` behält Vorrang für `d-none`.

Slots und die Parts `container`, `start` und `end` stammen aus Nextrap.
Die bestehenden globalen Tokens liefern Farbe, Schrift, Abstände und Radius;
Mobile Iconlinks besitzen eine Mindestfläche von 2.75 × 2.75 rem.
Kompakte Gaps halten die Icons zusammen; der Terminbereich darf schrumpfen
und sein Text umbrechen. Ab xl gilt die bisherige Desktop-Verteilung.

[Aufbau, Voraussetzungen und vollständiges Beispiel](id_navbar-contact.usage.md).
