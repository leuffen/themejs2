---
layout_override:
  footer: raven
title: Raven – Kontakt & Termin
ptags: [arzt, nav, footer-nav]
navigation_root: themes/raven
short_title: Kontakt
order: 20
---

<!-- Der bestehende Raven-Kontakt wird als eigene Demo-Seite gezeigt. -->
## Kontakt & Anfahrt
{: .kicker-line layout="ntl-2col.with-justify-top.surface-white.default-open" data-kicker="OCP Darmstadt" section-style="--cols: 5;" }

**OCP Darmstadt**  
Dres. Behr, Erben, Primbs, Rau  
Rheinstraße 97  
64295 Darmstadt

Telefon: (06151) 780750

<nte-consent-blocker class="style-default aside">
  <template>
    <iframe src="https://www.google.com/maps?q=Rheinstra%C3%9Fe%2097%2C%2064295%20Darmstadt&output=embed" title="Karte zum OCP Darmstadt" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
  </template>
</nte-consent-blocker>

---
{: layout="nte-accordion.bottom.style-process[exclusive]" }

### Anreise mit Bus und Bahn

Für die Anreise mit öffentlichen Verkehrsmitteln nutzen Sie bitte die aktuellen Verbindungen zur Rheinstraße 97 in Darmstadt.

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

[Kontakt & Termin]({{ '/themes/raven/raven-kontakt.html' | relative_url }}){: .btn .btn-accent .btn-lead }
