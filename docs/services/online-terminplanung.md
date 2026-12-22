---
ptags: [nav]
order: 71
short_title: Terminplanung
published: true
title: Terminplanung
---

---
{: layout="1;tj-html-directives" section-controller="terminplanung" section-data-days="90" section-data-lead-workdays="2" }

---
{: layout="tj-form" section-class="content-flow" section-x-ref="form" section-hidden="hidden" }

## Jetzt Termine vorschlagen
{: layout="ntl-2col" }

Wählen Sie einen Termingrund und schlagen Sie an bis zu drei Tagen Termine vor.

Wir melden uns innerhalb eines Werktages mit einem konkreten Termin.

<input type="hidden" name="type" value="Terminanfrage">

<p x-show="!reasons.length">Bitte vereinbaren Sie Ihren Termin telefonisch.</p>

<nte-input class="is-compact" type="select" name="termingrund" x-ref="reason" label="Termingrund" required
  x-show="reasons.length" x-bind:data-options="JSON.stringify([{ value: '', label: 'Bitte auswählen' }, ...reasons])"></nte-input>

<p role="status" x-show="reason &amp;&amp; !available">Für diesen Termingrund sind derzeit keine Zeitfenster verfügbar.</p>

## Tage wählen
{: layout="ntl-2col" section-x-show="available" }

Wählen Sie bis zu <span x-text="limit"></span> Tage aus. Klicken Sie zum
Abwählen erneut auf den Tag.

<div slot="aside">
  <nte-calendar x-ref="calendar" past-days="muted"></nte-calendar>
</div>

## Zeiten wählen
{: layout="ntl-2col" section-x-show="selected.length" }

Wählen Sie für jeden vorgemerkten Tag ein Zeitfenster aus.

<div slot="aside" class="content-flow" x-ref="proposals">
  <template x-for="day in selected" x-key="day.date">
    <nte-input class="is-compact" type="select" required
      x-bind:label="day.label" x-bind:data-date="day.date"
      x-bind:data-options="JSON.stringify([{ value: '', label: 'Zeitfenster auswählen' }, ...day.slots])">
      <button slot="end" type="button" data-remove-date
        style="background:transparent;border:0;color:#af2936;cursor:pointer;min-width:2.75rem;font-size:1.5rem"
        x-bind:aria-label="'Wunschtermin am ' + day.label + ' entfernen'"
        title="Wunschtermin entfernen">×</button>
    </nte-input>
  </template>
</div>

<p role="alert" x-show="error" x-text="error"></p>

## Kontaktdaten eingeben
{: layout="ntl-2col" section-x-ref="contact" section-style="scroll-margin-top: 96px;" section-x-show="selected.length &amp;&amp; selected.every(day => day.time)" }

Die Praxis meldet sich bei Ihnen mit einem konkreten Termin. Ihre Anfrage ist
noch keine Buchung.

<div slot="aside" class="content-flow">
  <nte-input class="with-hoverlabel" type="text" name="name" label="Name" required></nte-input>
  <nte-input class="with-hoverlabel" type="email" name="email" label="E-Mail" required></nte-input>
  <nte-input class="with-hoverlabel" type="tel" name="telefon" label="Telefon" required></nte-input>
  <nte-input class="with-hoverlabel" type="textarea" name="nachricht" label="Ihre Nachricht (optional)" maxlength="250"></nte-input>
  <nte-input type="checkbox" name="datenschutz" label="Ich habe die Datenschutzerklärung zur Kenntnis genommen. Meine Angaben, einschließlich gegebenenfalls enthaltener Gesundheitsdaten, werden zur Bearbeitung und Beantwortung meines Anliegens verarbeitet." required></nte-input>
  <button type="submit" class="btn btn-primary">Terminanfrage senden</button>
</div>

---
{: layout="/2;" }

<div class="container">
  <small>Terminplanung von <a href="https://leuffen.de/"><img src="/assets/leuffen/leuffen-logo-big.svg" height="18" width="59" alt="leuffen.de Webdesign für Ärzte"></a></small>
</div>

---
{: layout="/1;" }

## Erfahren Sie mehr über uns
{: layout="ntl-2col.style-cta"}

[Home](/)
[Kontakt & Anfahrt](/misc/kontakt-anfahrt.html)
