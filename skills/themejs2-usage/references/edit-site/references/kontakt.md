# Kontakt: Informationen, Karte und Formular

Content-Update: Kontakt, Karte, Formular, Consent, Slots nach
[Edit Site](../guide.md) erhalten. Muster nur für beauftragten Neuaufbau/
Layoutwechsel.

## Daten und Kontaktwege

Adresse, Telefon, E-Mail, Sprechzeiten, Terminweg, Barrierefreiheit,
Parken, ÖPNV belegen; Fehlendes benennen. Vorhandene tel:/mailto:/Terminziele;
Anfrage ≠ bestätigte Buchung. Gemeinsame Daten aus
[Adresse](../../../../../docs/_includes/components/contact/address.html),
[Öffnungszeiten](../../../../../docs/_includes/components/site/opening-hours.html).
Keine abweichende zweite Datenquelle.

## Kontakt mit Karte

`ntl-2col`: Kontakt Main, Consent-Blocker Aside. Voraussetzung:
inertes Frame-Template `#google-maps-default`, text-block-Pre-Parser.

```markdown
## Kontakt und Anfahrt
{: layout="ntl-2col" }

Bestätigte Hinweise zum Standort und zur Anreise.

#[nte-consent-blocker.aside style="--default-template-selector: #google-maps-default;"]
```

Template-ID/Standort prüfen. Externe Embeds nur inert im vorhandenen
Consent-Setup; nicht ungefragt einbetten.
[Consent-Usage](../../../../../theme/elements/nte-consent-blocker/_style-default.usage.md).
Top/Aside nur nach Layout-Vertrag.

## Formular

`tj-form`/`nte-input` nur mit funktionsfähiger Action, Validierung,
Versand. Deaktivierte Demo ohne Anbindung deaktiviert lassen;
kein Formular allein wegen Muster ergänzen.

Beispiele: [Raven](../../../../../docs/themes/raven/raven-kontakt.md),
[Osman](../../../../../docs/themes/osman/osman-start.md),
[Kontaktvorlage](../../../../../docs/content/aerzte/kontakt-anfahrt.md),
[Ärzte-Katalog](../../../../../docs/content/aerzte/__INDEX.md).
