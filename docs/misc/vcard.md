---
ptags: [nav, footer-nav]
order: 60
meta-description: ""
published: true
title: VCard
shiller:
  tags: [mueller]
  target: service/online-vcard.md
---

---
{: layout="2;ntl-2col.style-testimonial"}

![Platzhalter Arzt - kein Bild vorhanden](https://cdn.leuffen.de//leu-stock/v2/164/107-92_ba/default-person-male.webp)


### {{ site.data.general.name}}

{{ site.data.general.desc}}

[VCard herunterladen](/misc/praxis.vcf){: .btn .btn-primary .btn-lg .w-100}

<i class="bi bi-telephone-forward"></i> **Telefon:** <br>[{{site.data.general.standorte.default.phone1_text}}](tel:{{site.data.general.standorte.default.phone1}})


<i class="bi bi-envelope"></i> **E-Mail:**<br>
[{{site.data.general.standorte.default.email}}](mailto:{{site.data.general.standorte.default.email}})


<i class="bi bi-geo-alt"></i> **Anschrift:**<br>
{{site.data.general.standorte.default.street}}<br>
{{site.data.general.standorte.default.zip}} {{site.data.general.standorte.default.city}}









## Nachricht schreiben
{: layout="ntl-2col"}

---
{: layout="tj-form"}

#[nte-input.with-hoverlabel type="text" name="name" label="Name" required]
#[nte-input.with-hoverlabel type="email" name="email" label="E-Mail" required]
#[nte-input.with-hoverlabel type="tel" name="telefon" label="Telefon" required]
#[nte-input.with-hoverlabel type="textarea" minlength="50" maxlength="250" name="nachricht" label="Ihre Nachricht (optional)" style="height: 120px;"]
#[nte-input type="checkbox" name="datenschutz" label="Ich habe die Datenschutzerklärung zur Kenntnis genommen. Meine Angaben, einschließlich gegebenenfalls enthaltener Gesundheitsdaten, werden zur Bearbeitung und Beantwortung meines Anliegens verarbeitet." required]
#[button type="submit" class="btn btn-primary" > Absenden]
## Mehr erfahren?
{: layout="ntl-2col.style-cta"}

[Zur Website](/)
