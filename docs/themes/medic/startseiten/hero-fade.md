---
demo_navigation_root: themes/medic
ptags: [nav]
order: 2
short_title: Hero mit Fade
title: Medic – Hero mit Fade
layout_override:
  footer: raven
  header: none
---

---
{: layout="2;ntl-hero.with-curve.with-background-fade.is-compact" }

![](https://cdn.leuffen.de//leu-stock/v2/212/125-58_gfedcba/AdobeStock_437404171.webp)
{: slot="bg" }

---
{: layout="2.5;.hero-box" }

# Augenarzt<br>Erika Musterfrau
{: layout="3" .kicker-line data-kicker="Musterpraxis in Musterstadt" }

Hier finden Sie aktuelle Hinweise, unsere Sprechstundenzeiten und die
Online-Services der Praxis.

---
{: layout="2;ntl-card-row" section-style="--cols: 4;" }

### <nte-icon class="bi bi-megaphone" style="--nte-icon-size: 1em" aria-hidden="true"></nte-icon> Aktuelles
{: .header .fs-6 }

<leuffen-announcements>Keine aktuellen Hinweise</leuffen-announcements>

### <nte-icon class="bi bi-clock" style="--nte-icon-size: 1em" aria-hidden="true"></nte-icon> Sprechstundenzeiten
{: .header .fs-6 }

<liweco-collapse-openhour-table>
{% include components/site/opening-hours.html class="opening-hours style-open-hours with-dividers" %}
</liweco-collapse-openhour-table>

Wir bitten um eine Terminvereinbarung.

### <nte-icon class="bi bi-grid" style="--nte-icon-size: 1em" aria-hidden="true"></nte-icon> Services
{: .header .fs-6 }

[Termin vereinbaren]({{ '/misc/termin-redirect.html' | relative_url }}){: .btn .btn-primary .btn-sm .w-100 }

[Als neuer Patient anmelden]({{ '/services/online-anmeldung.html' | relative_url }}){: .btn .btn-outline-primary .btn-sm .w-100 }

[Rezept anfragen]({{ '/services/online-rezept.html' | relative_url }}){: .btn .btn-outline-primary .btn-sm .w-100 }

[Überweisung anfragen]({{ '/services/online-ueberweisung.html' | relative_url }}){: .btn .btn-outline-primary .btn-sm .w-100 }

[Videosprechstunde]({{ '/services/online-videosprechstunde.html' | relative_url }}){: .btn .btn-outline-primary .btn-sm .w-100 }

[Infos für Zuweiser]({{ '/services/online-zuweiser.html' | relative_url }}){: .btn .btn-outline-primary .btn-sm .w-100 }

---
{: layout="/;" }

## Willkommen in unserer Praxis
{: layout="ntl-2col" data-kicker="Musterpraxis in Musterstadt" }

![](https://cdn.leuffen.de//leu-stock/v2/69/131-86_gfedcba/AdobeStock_319898261.webp)

In unserer Praxis bieten wir Ihnen individuelle medizinische Versorgung – von
Vorsorge und Impfungen über Diagnostik bis zur Behandlung. Wenn Sie zum ersten
Mal zu uns kommen, finden Sie hier die Unterlagen zur Vorbereitung.

**Wichtige Downloads**

[Anamnesebogen](http://localhost/downloads/anamnesebogen.pdf)
[Informationen für neue Patienten](http://localhost/downloads/erstbesuch.pdf)
{: layout="nte-downloads"}

## Aktuelle Informationen zum Coronavirus
{: layout="ntl-2col.style-flowline" }

#[nte-icon.bi.bi-info-circle aria-hidden="true"]

Corona- Test positiv bitte zuerst **NUR** telefonisch melden

Coronaimpfung ab sofort nach Terminvereinbarung

## Unsere Leistungen
{: layout="ntl-card-row" section-style="--cols: 4;" }

### Vorsorge

![](https://cdn.leuffen.de//leu-stock/v2/70/77-51_gfedcba/AdobeStock_87378997.webp)

Wir bieten Vorsorgeuntersuchungen an, um Krankheiten frühzeitig zu erkennen.

[Unsere Leistungen]({{ '/themes/medic/leistungen.html' | relative_url }})
{: slot="link"}

### Diagnostik

![](https://cdn.leuffen.de//leu-stock/v2/22/460-307_gfedcba/AdobeStock_484261570.webp)

Wir klären Beschwerden mit den in unserer Praxis verfügbaren Untersuchungen ab.

[Unsere Leistungen]({{ '/themes/medic/leistungen.html' | relative_url }})
{: slot="link"}

### Therapie

![](https://cdn.leuffen.de//leu-stock/v2/9/1024-683_gfedcba/AdobeStock_417585744.webp)

Wir besprechen mit Ihnen, welche Behandlung zu Ihrem Befund passt.

[Unsere Leistungen]({{ '/themes/medic/leistungen.html' | relative_url }})
{: slot="link"}

---
{: layout="2;ntl-2col.style-testimonial" }

![](https://cdn.leuffen.de//leu-stock/v2/73/991-661_gfedcba/AdobeStock_185581198.webp)

„In unserer Praxis legen wir großen Wert auf individuelle und professionelle
medizinische Versorgung. Unser Ziel ist es, dass sich jeder Patient bei uns gut
aufgehoben fühlt.“

— Erika Musterfrau

## Ihr vertrauensvolles Team
{: layout="ntl-2col.is-reversed-desktop" data-kicker="Lernen Sie uns kennen" }

![](https://cdn.leuffen.de//leu-stock/v2/60/418-279_gfedcba/AdobeStock_99592855.webp)

Unser Team begleitet Sie vom ersten Anruf bis zum Besuch in der Praxis.
Wir helfen Ihnen bei Fragen zur Terminplanung und zum Ablauf Ihres Besuchs.

[Mehr über uns erfahren]({{ '/misc/ueber-uns.html' | relative_url }}){: .btn .btn-primary }

## Vereinbaren Sie einen Termin
{: layout="ntl-2col.style-cta" }

Nutzen Sie unser Online-Formular, um einen Termin anzufragen.

[Jetzt Termin anfragen]({{ '/themes/medic/services.html' | relative_url }}){: .btn .btn-primary }
