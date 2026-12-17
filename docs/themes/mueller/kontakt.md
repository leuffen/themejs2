---
demo_navigation_root: themes/mueller
ptags: [arzt, nav, footer-nav]
order: 20
short_title: Kontakt
title: Müller – Kontakt & Anfahrt
---

## Unsere Arztpraxis befindet sich in Musterstadt

{: layout="ntl-2col.default-framed" data-kicker="Kontakt & Anfahrt"}

<!-- Das iframe bleibt bis zur Zustimmung im inaktiven Template. -->
<nte-consent-blocker class="google-maps-consent" slot="top" style="--default-template-selector:#mueller-map">
  <template id="mueller-map">
    <iframe src="{{ site.data.general.standorte.default.map_url }}" title="Anfahrt zur Arztpraxis Dr. med. Max Mustermann in Musterstadt" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
  </template>
</nte-consent-blocker>

Arztpraxis Dr. med. Max Mustermann  
Innere Medizin / Diabetologie  
Musterstraße 44  
12345 Musterstadt

Telefon: [{{ site.data.general.standorte.default.phone1_text }}](tel:{{ site.data.general.standorte.default.phone1 }})  
Telefax: {{ site.data.general.standorte.default.fax1_text }}  
E-Mail: [{{ site.data.general.standorte.default.email }}](mailto:{{ site.data.general.standorte.default.email }})

Barrierefreier Zugang per Aufzug möglich.

## Kontaktieren Sie uns für einen Termin!
{: layout="ntl-2col.default-framed" section-style="--cols: 12;"}

[Jetzt anrufen](tel:{{ site.data.general.standorte.default.phone1 }}){: .btn .btn-primary}

[E-Mail schreiben](mailto:{{ site.data.general.standorte.default.email }}){: .btn .btn-outline-primary}
