---
demo_navigation_root: themes/raven
ptags: [arzt, nav, footer-nav]
order: 20
short_title: Kontakt
layout_override:
  footer: raven
title: Raven – Kontakt & Termin
---

<!-- Der bestehende Raven-Kontakt wird als eigene Demo-Seite gezeigt. -->
## Kontakt & Anfahrt
{: .kicker-line layout="ntl-2col.with-justify-top.surface-white.default-open" data-kicker="Musterzentrum für Orthopädie" section-style="--cols: 5;" }

**Musterzentrum für Orthopädie**  
Dr. med. Max Mustermann  
Musterstraße 44  
12345 Musterstadt

Telefon: {{ site.data.general.standorte.default.phone1_text }}

<nte-consent-blocker class="style-default aside">
  <template>
    <iframe src="{{ site.data.general.standorte.default.map_url }}" title="Karte zum Musterzentrum für Orthopädie" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
  </template>
</nte-consent-blocker>

---
{: layout="nte-accordion.bottom.style-process[exclusive]" }

### Anreise mit Bus und Bahn

Für die Anreise mit öffentlichen Verkehrsmitteln nutzen Sie bitte die aktuellen Verbindungen zur Musterstraße 44 in Musterstadt.

### Anreise mit dem Auto

Am Standort beziehungsweise im Umfeld stehen gebührenpflichtige Parkmöglichkeiten zur Verfügung.

### Barrierefreier Zugang

Die Praxis befindet sich im 2. Obergeschoss und ist mit dem Fahrstuhl barrierefrei erreichbar.

---
{: layout="2;tj-form"}

## Schreiben Sie uns
{: layout="2.1;ntl-2col.style-form" .top }

#[nte-input type="text" name="name" label="Name" required]
#[nte-input type="email" name="email" label="E-Mail" required]
#[nte-input type="text" name="telefon" label="Telefon"]

---
{: layout=".aside" }

#[nte-input type="textarea" minlength="50" maxlength="250" name="nachricht" label="Nachricht" required]
#[nte-input type="checkbox" name="datenschutz" label="Ich willige ausdrücklich ein, dass die Praxis meine Angaben zur Bearbeitung meiner Anfrage verarbeitet. Ich kann die Einwilligung jederzeit mit Wirkung für die Zukunft bei der Praxis widerrufen." required]

#[button.btn.btn-primary type="submit" > <nte-icon class="bi bi-send me-2" aria-hidden="true"></nte-icon> Absenden]



<!-- Die Schluss-Section bietet einen klaren Kontaktweg im Raven-Theme. -->
## Fragen zu Ihren Beschwerden?
{: .kicker-line layout="ntl-2col.style-card.reverse" .aside data-kicker="Kontakt & Termin" section-style="--cols: 6;" }

[Kontakt & Termin]({{ '/themes/raven/kontakt.html' | relative_url }}){: .btn .btn-accent .btn-lead }
