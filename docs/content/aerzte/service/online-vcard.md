---
layout: website-default
body_class: "variant-default color-mueller font-mueller"
lang: de
navigation_root: content/aerzte
brand_url: /content/aerzte/
permalink: /content/aerzte/service/online-vcard/
title: "VCard"
---

## Testimonial
{: layout="ntl-2col.style-testimonial"}



#### {{ site.data.general.name}}

{{ site.data.general.desc}}

Eine VCard steht nicht zum Download bereit.

<nte-icon class="bi bi-telephone-forward" aria-hidden="true"></nte-icon> **Telefon:** <br>[{{site.data.general.standorte.default.phone1_text}}]({{site.data.general.standorte.default.phone1}})


<nte-icon class="bi bi-envelope" aria-hidden="true"></nte-icon> **E-Mail:**<br>
[{{site.data.general.standorte.default.email}}](mailto:{{site.data.general.standorte.default.email}})


<nte-icon class="bi bi-geo-alt" aria-hidden="true"></nte-icon> **Anschrift:**<br>
{{site.data.general.standorte.default.street}}<br>
{{site.data.general.standorte.default.zip}} {{site.data.general.standorte.default.city}}









## Nachricht schreiben
{: layout="ntl-2col"}

---
{: layout="tj-form" }

#[nte-input.hoverlabel type="text" name="name" label="Name" required]
#[nte-input.hoverlabel type="email" name="email" label="E-Mail" required]
#[nte-input.hoverlabel type="tel" name="telefon" label="Telefon" required]
#[nte-input.hoverlabel type="textarea" maxlength="250" name="nachricht" label="Ihre Nachricht (optional)" style="height: 120px;"]
#[nte-input type="checkbox" name="datenschutz" label="Ich willige ausdrücklich ein, dass die Praxis meine Angaben einschließlich Gesundheitsdaten zur Bearbeitung meiner Anfrage verarbeitet. Ich kann die Einwilligung jederzeit mit Wirkung für die Zukunft bei der Praxis widerrufen." required]

#[button.btn.btn-primary type="submit" > <nte-icon class="bi bi-send me-2" aria-hidden="true"></nte-icon> Absenden]


## Mehr erfahren?
{: layout="ntl-2col.style-cta"}

[Zur Website](/)
