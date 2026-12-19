---
demo_navigation_root: themes/dommer
ptags: [nav, footer-nav]
order: 2
nav_title: Dommer
short_title: Startseite
description: Zahnarzt Dr. Max Mustermann in Musterstadt. Informationen zu
  Zahnersatz, Prothetik und Implantatprothetik sowie zu unserer Praxis am Beispielweg.
location_id: dommer
body_class: "variant-dommer color-dommer font-dommer dommer-frame-landing"
layout_override:
  footer: raven
  header: none
published: true
title: Zahnarzt Musterstadt | Dr. Max Mustermann
shiller:
  tags:
  - mueller
  target: index.md
  source: mueller/index.md
---
---
{: layout="2;ntl-hero"}

![](https://cdn.leuffen.de//leu-stock/v2/25/c_gfedcba/AdobeStock_277374944.webp)
{: slot="bg"}

---
{: layout="2.5;.hero-box"}

# <small class="fs-4">Ihr Zahnarzt in Musterstadt</small><br>Dr. med. dent. Max Mustermann
{: .section-h3 layout="3" .sec-box .sec-slide}

---
{: layout="1.5;ntl-columns.dommer-intro.dommer-start-content" section-class="md:is-desktop xl:with-empty-columns" section-style="--start-cols: 2.5; --center-cols: 6; --end-cols: 2.25;"}

---
{: layout="2;section.dommer-intro-main"}

![](https://cdn.leuffen.de//leu-stock/v2/12/c_gfedcba/smiling-dentist-explaining-tooth-implantation-2021-09-24-03-53-51-utc.webp)

<leuffen-announcements class="style-full-output-box" type="info" display-mode="full"></leuffen-announcements>

## Ihr Zahnarzt in Musterstadt

In unserer Zahnarztpraxis am Beispielweg liegen die Schwerpunkte auf Zahnersatz und Implantatprothetik. Dazu gehören Kronen, Brücken, Prothesen und implantatgetragene Versorgungen.

[Unsere Leistungen]({{ '/themes/dommer/leistungen.html' | relative_url }}){: .btn .btn-accent .rounded-pill}

[Sprechzeiten und Termine](#sprechstundenzeiten){: .btn .btn-accent .rounded-pill}

## Häufig gestellte Fragen

---
{: layout="nte-accordion.dommer-faq[initial-open-index='-1'][marker-position='start'][marker-icon='plus']" }

### Wie kann ich einen Termin vereinbaren?

Bitte rufen Sie für eine Terminvereinbarung an oder nutzen Sie Doctolib, um
einen Termin online zu buchen.

### Was passiert bei einer zahnärztlichen Untersuchung?

Bei der Untersuchung werden Zähne und Mundraum beurteilt. Auf Grundlage des
Befunds besprechen wir mit Ihnen, ob eine Behandlung sinnvoll ist.

### Wie oft ist eine professionelle Zahnreinigung sinnvoll?

Das passende Intervall hängt unter anderem vom Zustand Ihrer Zähne und Ihres
Zahnfleisches sowie von Ihrer Mundhygiene ab. Wir besprechen mit Ihnen, was für
Sie sinnvoll ist.

### Welche Möglichkeiten gibt es bei fehlenden Zähnen?

Je nach Befund kommen zum Beispiel Brücken oder herausnehmbare Prothesen
infrage. Auch Zahnersatz auf Implantaten ist möglich. Welche Versorgung zu Ihnen
passt, klären wir nach einer Untersuchung.

### Was sollte ich bei Fragen zu Behandlung und Kosten tun?

Sprechen Sie uns vor der Behandlung auf Ihre Fragen an. Welche Kosten entstehen
und welche Leistungen Ihre Krankenkasse übernimmt, hängt von der geplanten
Versorgung und Ihrem Versicherungsschutz ab. Fragen Sie gegebenenfalls auch
bei Ihrer Krankenkasse nach.

---
{: layout="2;section.dommer-contact-panel" section-slot="end"}

### Sprechstundenzeiten
{: #sprechstundenzeiten}

<liweco-collapse-openhour-table>
<leuffen-table-highlighter class="is-today-only">
{% include components/site/opening-hours.html class="table opening-hours" %}
</leuffen-table-highlighter>
</liweco-collapse-openhour-table>

Wir bitten um eine Terminvereinbarung.

### Termine

{% assign location = site.data.general.standorte[page.location_id] | default: site.data.general.standorte.default %}
{% if location.phone1 and location.phone1_text %}
[{{ location.phone1_text }}](tel:{{ location.phone1 }}){: .btn .btn-outline-primary .rounded-pill}
{% endif %}
[Online-Termin vereinbaren](/misc/termin-redirect.html){: .btn .btn-accent .rounded-pill}

---
{: layout="/1.5;"}
