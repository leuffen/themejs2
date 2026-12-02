---
layout: website-default
body_class: "variant-default color-mueller font-mueller"
lang: de
navigation_root: content/aerzte
brand_url: /content/aerzte/
permalink: /content/aerzte/service/online-rezept/
title: "Online-Rezept"
---

## Jetzt Wiederholungsrezept online anfragen
{: layout="ntl-2col" data-kicker="Online Rezept" }
![](https://cdn.leuffen.de//leu-stock/v2/96/c_gfedcba/AdobeStock_249986710.webp)


Mit unserem Online-Rezeptformular können Sie bequem von zu Hause aus ein neues Rezept für Ihre Dauermedikation oder Folgerezepte anfordern.
**Bestellungen vor 17:00 Uhr können am Folgetag abgeholt oder in der Apotheke eingelöst werden.**

**Bitte beachten Sie: Vor dem ersten E-Rezept im Quartal muss Ihre Krankenkassenkarte eingelesen werden.**



---
{: layout="tj-form" }

#[input type="hidden" name="type" value="Rezept"]
#[nte-input.hoverlabel type="text" name="name" label="Name" required]
#[nte-input.hoverlabel type="text" name="geburtsdatum" label="Geburtsdatum" required]
#[nte-input.hoverlabel type="email" name="email" label="E-Mail" required]
#[nte-input.hoverlabel type="tel" name="telefon" label="Telefon" required]
#[nte-input.hoverlabel type="textarea" maxlength="250" name="medikament" label="Medikament mit Dosierung" required]
#[nte-input.hoverlabel type="textarea" maxlength="250" name="nachricht" label="Ihre Nachricht (optional)" style="height: 120px;"]
#[nte-input type="checkbox" name="datenschutz" label="Ich willige ausdrücklich ein, dass die Praxis meine Angaben einschließlich Gesundheitsdaten zur Bearbeitung meiner Anfrage verarbeitet. Ich kann die Einwilligung jederzeit mit Wirkung für die Zukunft bei der Praxis widerrufen." required]

#[button.btn.btn-primary type="submit" > <nte-icon class="bi bi-send me-2" aria-hidden="true"></nte-icon> Absenden]


## Fragen? Wir sind für Sie da!
{: layout="ntl-2col.style-cta"}

[Home](/)
[Kontakt & Anfahrt](/content/aerzte/kontakt-anfahrt/)
