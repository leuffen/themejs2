---
ptags: [nav]
order: 71
short_title: Terminanfrage
published: true
title: Termin online anfragen
---

---
{: layout="1;tj-html-directives" section-controller="terminplanung" section-data-days="90" section-data-lead-workdays="2" }

---
{: layout="tj-form" section-class="content-flow" section-x-ref="form" section-hidden="hidden" }

## Wann passt es Ihnen?
{: layout="ntl-2col" }

Wählen Sie den Termingrund und schlagen Sie uns passende Zeitfenster vor.
So können wir direkt prüfen, wann ein Termin für Sie frei ist, und Ihnen
mehrere Rückfragen ersparen.

**Mit dem Absenden Ihrer Anfrage ist noch kein Termin gebucht.** Wir melden
uns innerhalb eines Öffnungstags telefonisch oder per E-Mail und schlagen
Ihnen einen konkreten Termin vor.

<input type="hidden" name="type" value="Terminanfrage">

<p x-show="!reasons.length">Bitte vereinbaren Sie Ihren Termin telefonisch.</p>

<nte-input class="is-compact" type="select" name="termingrund" x-ref="reason" label="Termingrund" required
  x-show="reasons.length" x-bind:data-options="JSON.stringify([{ value: '', label: 'Bitte auswählen' }, ...reasons])"></nte-input>

<p role="status" x-show="reason &amp;&amp; !available">Für diesen Termingrund können Sie derzeit online keine Zeiten vorschlagen. Bitte rufen Sie uns an.</p>

## Wunschtage auswählen
{: layout="ntl-2col" section-x-show="available" }

Wählen Sie bis zu <span x-text="limit"></span> Tage aus, an denen Sie Zeit
haben. Ob an diesen Tagen noch Termine frei sind, prüfen wir nach Ihrer
Anfrage.

Klicken Sie erneut auf einen Tag, um ihn abzuwählen.

<div slot="aside">
  <nte-calendar x-ref="calendar" past-days="muted"></nte-calendar>
</div>

## Zeitfenster vorschlagen
{: layout="ntl-2col" section-x-show="selected.length" }

Wählen Sie für jeden Wunschtag ein Zeitfenster, in dem Sie kommen können.
Mit dem × entfernen Sie den jeweiligen Vorschlag.

<div slot="aside" class="content-flow" x-ref="proposals">
  <template x-for="day in selected" x-key="day.date">
    <nte-input class="is-compact" type="select" required
      x-bind:label="day.label" x-bind:data-date="day.date"
      x-bind:data-options="JSON.stringify([{ value: '', label: 'Zeitfenster auswählen' }, ...day.slots])">
      <button slot="end" type="button" data-remove-date
        style="background:transparent;border:0;color:#af2936;cursor:pointer;min-width:2.75rem;font-size:1.5rem"
        x-bind:aria-label="'Vorschlag für ' + day.label + ' entfernen'"
        title="Vorschlag entfernen">×</button>
    </nte-input>
  </template>
</div>

<p role="alert" x-show="error" x-text="error"></p>

## Wie erreichen wir Sie?
{: layout="ntl-2col" section-x-ref="contact" section-style="scroll-margin-top: 96px;" section-x-show="selected.length &amp;&amp; selected.every(day => day.time)" }

Wir melden uns innerhalb eines Öffnungstags telefonisch oder per E-Mail.
**Ihr Termin ist erst verbindlich, wenn wir ihn gemeinsam mit Ihnen
vereinbart haben.**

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
