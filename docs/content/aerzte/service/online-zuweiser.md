---
layout: website-default
theme_profile: mueller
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

> Der Online-Versand ist nicht verfügbar.

#[input type="hidden" name="type" value="Zuweiseranfrage"]
#[nte-input.hoverlabel type="text" name="name" label="Ihr Name" required]
#[nte-input.hoverlabel type="email" name="email" label="Ihre E-Mail" required]
#[nte-input type="radio" name="art_der_anfrage" value="Rückruf bei Arzt erbeten" checked label="Rückruf bei Arzt erbeten" required]
#[nte-input.hoverlabel type="tel" name="rueckruf_telefon" label="Rückruf-Telefon"]
#[nte-input type="radio" name="art_der_anfrage" value="Direktkontakt zwecks dringlicher Terminabsprache mit Patienten" checked label="Dringlicher Direktkontakt zwecks Terminabsprache mit Patienten" required]
#[nte-input.hoverlabel type="text" name="patientenname" label="Patientenname"]
#[nte-input.hoverlabel type="tel" name="patienten_telefon" label="Patienten-Telefon"]
#[nte-input.hoverlabel type="select" name="arzt" label="Mit Arzt" data-options="Frau Schröder;Herr Schott" required]
#[nte-input.hoverlabel type="textarea" name="nachricht" label="Ihre Nachricht" style="height: 120px;"]
#[nte-input type="checkbox" name="datenschutz" label="Ich akzeptiere die Datenschutzbestimmungen" required]
<button type="button" class="btn btn-primary" disabled>Absenden</button>
## Erfahren Sie mehr über uns
{: layout="ntl-2col.style-cta"}

[Home](/)
[Kontakt & Anfahrt](/content/aerzte/kontakt-anfahrt/)
