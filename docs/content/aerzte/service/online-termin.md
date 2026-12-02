---
layout: website-default
body_class: "variant-default color-mueller font-mueller"
lang: de
navigation_root: content/aerzte
brand_url: /content/aerzte/
permalink: /content/aerzte/service/online-termin/
title: "Terminanfrage / Online Termin"
---

## Jetzt Termin anfragen
{: layout="ntl-2col" data-kicker="Online Termin vereinbaren" }
![](https://cdn.leuffen.de//leu-stock/v2/58/140-89_gfedcba/calendar-2022-11-14-06-54-22-utc.webp)


Bitte nutzen Sie unser Terminformular für Ihre Anfrage:

---
{: layout="tj-form" }

#[input type="hidden" name="type" value="Termin"]
#[nte-input.hoverlabel type="text" name="name" label="Name" required]
#[nte-input.hoverlabel type="email" name="email" label="E-Mail" required]
#[nte-input.hoverlabel type="tel" name="telefon" label="Telefon" required]
#[nte-input.hoverlabel type="select" name="termingrund" label="Termingrund" data-options="Vorsorgekoloskopie;Koloskopie;Gastroskopie;Sprechstunde und Beratung;Sonografie;Lebersprechstunde;Sprechstunde für chronisch entzündliche Darmerkrankungen;Allgemeine gastroenterologische Sprechstunde" required]
#[nte-input.hoverlabel type="select" name="ueberweisung_hausarzt" label="Überweisung vom Hausarzt" data-options="Ja;Nein" required]
#[nte-input.hoverlabel type="textarea" minlength="50" maxlength="250" name="nachricht" label="Ihre Nachricht" style="height: 120px;"]

#[nte-input type="checkbox" name="datenschutz" label="Ich willige ausdrücklich ein, dass die Praxis meine Angaben einschließlich Gesundheitsdaten zur Bearbeitung meiner Anfrage verarbeitet. Ich kann die Einwilligung jederzeit mit Wirkung für die Zukunft bei der Praxis widerrufen." required]

#[button.btn.btn-primary type="submit" > <nte-icon class="bi bi-send me-2" aria-hidden="true"></nte-icon> Absenden]


## Erfahren Sie mehr über uns
{: layout="ntl-2col.style-cta"}

[Home](/)
[Kontakt & Anfahrt](/content/aerzte/kontakt-anfahrt/)
