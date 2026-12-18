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
| `.contact-phone[slot="start"]` | Telefonlink mit `-xl:d-none`. |
| `.contact-location[slot="start"]` | Optionaler Anfahrtslink mit `-xl:d-none`. |
| `.contact-booking[slot="end"]` | Sichtbarer Terminbutton auf Basis von `btn btn-primary`. |
| `.contact-icon` | Icon innerhalb eines Kontaktlinks. |
| `.contact-copy` | Textgruppe mit normalem Zeilenumbruch. |
| `.contact-label` | Label für Band und Kontaktübersicht. |
| `.contact-value` | Telefonnummer oder Anschrift. |
| `.contact-street`, `.contact-city` | Getrennte Adressbestandteile für die Übersicht. |

Die Deklarationen liegen in `themes.components` nach dem Navbar-Entry.
Die feste Frame-ID setzt sich gegen die Parent-Pairings der Hauptnavigation
durch; der spätere Layer `themes.utilities` behält Vorrang für `d-none`.

Slots und die Parts `container`, `start` und `end` stammen aus Nextrap.
Die bestehenden globalen Tokens liefern Farbe, Schrift, Abstände und Radius;
2.75 rem ist die Mindesthöhe der Kontaktaktionen.

[Aufbau, Voraussetzungen und vollständiges Beispiel](id_navbar-contact.usage.md).
