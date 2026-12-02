---
layout: website-default
body_class: "variant-default color-mueller font-mueller"
lang: de
navigation_root: content/aerzte
brand_url: /content/aerzte/
permalink: /content/aerzte/service/online-ueberweisung/
title: "Online-Überweisung"
---

## Jetzt Überweisung für Wiederholungstermin bestellen!
{: layout="ntl-2col" data-kicker="Online Überweisung" }
![](https://cdn.leuffen.de//leu-stock/v2/96/c_gfedcba/AdobeStock_249986710.webp)

Ganz einfach online eine Überweisung zu einem Facharzt bestellen! Bitte beachten Sie, dass dies nur für wiederkehrende Termine wie beispielsweise beim Diabetologen oder Kardiologen gilt und vorher mit einem Arzt abgeklärt werden muss.  
**Bestellungen vor 17:00 Uhr können am Folgetag abgeholt werden.**

**Bitte beachten Sie: Vor der ersten Überweisung im Quartal muss Ihre Krankenkassenkarte eingelesen werden.**




---
{: layout="tj-form" }

#[input type="hidden" name="type" value="Überweisung"]
#[nte-input.hoverlabel type="text" name="name" label="Name" required]
#[nte-input.hoverlabel type="text" name="geburtsdatum" label="Geburtsdatum" required]
#[nte-input.hoverlabel type="email" name="email" label="E-Mail" required]
#[nte-input.hoverlabel type="tel" name="telefon" label="Telefon" required]
#[nte-input.hoverlabel type="select" name="ueberweisung_an" label="Überweisung an" data-options="Gastroenterologie;Kardiologe;Dermatologe;Gefäßchirurg;Psychiater;Gastroenterologe;Urologe;HNO;Augenarzt;Neurologe;Orthopäde;Chirurg;Proktologe;Endokrinologe;Hämatologe/Onkologe;Angiologe;Diabetologe;Nephrologe;Pneumologe" required]
#[nte-input.hoverlabel type="text" name="grund" label="Grund der Überweisung" required]
#[nte-input.hoverlabel type="textarea" maxlength="250" name="nachricht" label="Ihre Nachricht (optional)" style="height: 120px;"]
#[nte-input type="checkbox" name="datenschutz" label="Ich willige ausdrücklich ein, dass die Praxis meine Angaben einschließlich Gesundheitsdaten zur Bearbeitung meiner Anfrage verarbeitet. Ich kann die Einwilligung jederzeit mit Wirkung für die Zukunft bei der Praxis widerrufen." required]

#[button.btn.btn-primary type="submit" > <nte-icon class="bi bi-send me-2" aria-hidden="true"></nte-icon> Absenden]


## Fragen? Wir sind für Sie da!
{: layout="ntl-2col.style-cta"}

[Home](/)
[Kontakt & Anfahrt](/content/aerzte/kontakt-anfahrt/)
