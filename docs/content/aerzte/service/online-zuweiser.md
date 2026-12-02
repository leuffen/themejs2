---
layout: website-default
body_class: "variant-default color-mueller font-mueller"
lang: de
navigation_root: content/aerzte
brand_url: /content/aerzte/
permalink: /content/aerzte/service/online-zuweiser/
title: "Informationen für Zuweiser / Ärzte"
---

## Für dringliche Vorstellung / Anfragen bezüglich eines Ihrer Patienten
{: layout="ntl-2col" data-kicker="Informationen für Zuweiser / Ärzte" }
**Dieses Formular ist nur für Ärzte gedacht. Als Patient nutzen Sie bitte unser [Online Terminformular](/content/aerzte/service/online-termin/) für Terminanfragen**



Bitte nutzen Sie dieses Formular, um uns eine dringliche Terminanfrage für Ihre Patienten zu senden bzw. wenn Sie einen Rückruf wünschen. 

Wir werden uns umgehend mit Ihnen oder Ihrem Patienten in Verbindung setzen, um einen Termin zu vereinbaren.

---
{: layout="tj-form" }

#[input type="hidden" name="type" value="Zuweiseranfrage"]
#[nte-input.hoverlabel type="text" name="name" label="Ihr Name" required]
#[nte-input.hoverlabel type="email" name="email" label="Ihre E-Mail" required]
#[nte-input type="select-radio" name="art_der_anfrage" label="Art der Anfrage" data-options="Rückruf bei Arzt erbeten;Direktkontakt zwecks dringlicher Terminabsprache mit Patienten|Dringlicher Direktkontakt zwecks Terminabsprache mit Patienten" required]
#[nte-input.hoverlabel type="tel" name="rueckruf_telefon" label="Rückruf-Telefon"]
#[nte-input.hoverlabel type="text" name="patientenname" label="Patientenname"]
#[nte-input.hoverlabel type="tel" name="patienten_telefon" label="Patienten-Telefon"]
#[nte-input.hoverlabel type="select" name="arzt" label="Mit Arzt" data-options="Frau Schröder;Herr Schott" required]
#[nte-input.hoverlabel type="textarea" minlength="50" maxlength="250" name="nachricht" label="Ihre Nachricht" style="height: 120px;"]
#[nte-input type="checkbox" name="datenschutz" label="Ich willige ausdrücklich ein, dass die Praxis meine Angaben zur Bearbeitung meiner Anfrage verarbeitet. Ich kann die Einwilligung jederzeit mit Wirkung für die Zukunft bei der Praxis widerrufen." required]

#[button.btn.btn-primary type="submit" > <nte-icon class="bi bi-send me-2" aria-hidden="true"></nte-icon> Absenden]


## Erfahren Sie mehr über uns
{: layout="ntl-2col.style-cta"}

[Home](/)
[Kontakt & Anfahrt](/content/aerzte/kontakt-anfahrt/)
