---
ptags: [nav]
order: 100
short_title: Zuweiser
meta-description: "Vereinbaren Sie jetzt online Ihren Termin \U0001F5D3️ bei unserer Praxis
  in Köln-Rodenkirchen! Einfach Formular ausfüllen und absenden. Wir freuen uns auf
  Sie! \U0001F60A"
published: true
title: Informationen für Zuweiser / Ärzte
shiller:
  tags: [mueller]
  target: service/online-zuweiser.md
---
## Für dringliche Vorstellung / Anfragen bezüglich eines Ihrer Patienten
{: layout="ntl-2col" data-kicker="Informationen für Zuweiser / Ärzte" }
**Dieses Formular ist nur für Ärzte gedacht. Als Patient nutzen Sie bitte unser [Online Terminformular](/misc/termin-redirect.html) für Terminanfragen**



Bitte nutzen Sie dieses Formular, um uns eine dringliche Terminanfrage für Ihre Patienten zu senden bzw. wenn Sie einen Rückruf wünschen. 

Wir werden uns umgehend mit Ihnen oder Ihrem Patienten in Verbindung setzen, um einen Termin zu vereinbaren.

---
{: layout="tj-form"}

#[input type="hidden" name="type" value="Zuweiseranfrage"]
#[nte-input.with-hoverlabel type="text" name="name" label="Ihr Name" required]
#[nte-input.with-hoverlabel type="email" name="email" label="Ihre E-Mail" required]
#[nte-input type="radio" name="art_der_anfrage" value="Rückruf bei Arzt erbeten" checked label="Rückruf bei Arzt erbeten" required]
#[nte-input.with-hoverlabel type="tel" name="rueckruf_telefon" label="Rückruf-Telefon"]
#[nte-input type="radio" name="art_der_anfrage" value="Direktkontakt zwecks dringlicher Terminabsprache mit Patienten" checked label="Dringlicher Direktkontakt zwecks Terminabsprache mit Patienten" required]
#[nte-input.with-hoverlabel type="text" name="patientenname" label="Patientenname"]
#[nte-input.with-hoverlabel type="tel" name="patienten_telefon" label="Patienten-Telefon"]
#[nte-input.with-hoverlabel type="select" name="arzt" label="Mit Arzt" data-options="Frau Musterfrau;Herr Mustermann" required]
#[nte-input.with-hoverlabel type="textarea" maxlength="250" name="nachricht" label="Ihre Nachricht" style="height: 120px;"]
#[nte-input type="checkbox" name="datenschutz" label="Ich habe die Datenschutzerklärung zur Kenntnis genommen. Meine Angaben, einschließlich gegebenenfalls enthaltener Gesundheitsdaten, werden zur Bearbeitung und Beantwortung meines Anliegens verarbeitet." required]
#[button type="submit" class="btn btn-primary" > Absenden]
## Erfahren Sie mehr über uns
{: layout="ntl-2col.style-cta"}

[Home](/)
[Kontakt & Anfahrt](/misc/kontakt-anfahrt.html)
