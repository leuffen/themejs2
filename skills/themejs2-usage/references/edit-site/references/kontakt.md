# Kontakt: Informationen, Karte und Formular

Bei einer Inhaltsanpassung bestehende Kontaktdaten, Karte, Formular,
Consent-Blocker und Slots nach [edit-site](../guide.md) erhalten.
Die folgenden Muster nur bei beauftragtem Neuaufbau oder Layoutwechsel
verwenden.

## Daten und Kontaktwege

Adresse, Telefon, E-Mail, Sprechzeiten, Terminweg, Barrierefreiheit,
Parkhinweise und ÖPNV aus belegtem Projektkontext übernehmen. Fehlendes
benennen. Vorhandene `tel:`-, `mailto:`- und Terminziele verwenden;
eine Anfrage nicht als bestätigte Buchung darstellen.

Gemeinsam ausgegebene Daten aus den vorhandenen Includes beziehen:
[Adresse](../../../../../docs/_includes/components/contact/address.html) und
[Öffnungszeiten](../../../../../docs/_includes/components/site/opening-hours.html).
Keine zweite Datenquelle mit abweichenden Werten anlegen.

## Kontakt mit Karte

`ntl-2col` kann Kontaktinformationen und einen Consent-Blocker im
`aside`-Slot aufnehmen. Das Beispiel setzt das vorhandene inerte Template
`#google-maps-default` im Seitenrahmen und `pre-parser="text-block"` voraus:

```markdown
## Kontakt und Anfahrt
{: layout="ntl-2col" }

Bestätigte Hinweise zum Standort und zur Anreise.

#[nte-consent-blocker.aside style="--default-template-selector: #google-maps-default;"]
```

Template-ID und Standort gegen das Kundenprojekt prüfen. Externe Inhalte
nicht ungefragt einbetten. Die
[Consent-Usage](../../../../../theme/elements/nte-consent-blocker/_style-default.usage.md)
beschreibt die Anbindung. Externe Embeds in einem inerten `<template>`
bereitstellen und die vorhandene Consent-Struktur erhalten. Andere
Top-/Aside-Anordnungen nur nach dem dokumentierten Slot-Vertrag des
gewählten Layouts setzen.

## Formular

`tj-form` und `nte-input` nur mit vorhandener, funktionsfähiger Anbindung
anbieten. Action, Validierung und Versand müssen zum Kundenprojekt passen.
Deaktivierte Demo-Formulare ohne konfigurierte Anbindung deaktiviert lassen.
Kein zusätzlicher Formularabschnitt allein aufgrund dieses Musters.

Quellen: [Raven-Kontakt](../../../../../docs/themes/raven/raven-kontakt.md),
[Osman-Start](../../../../../docs/themes/osman/osman-start.md) und
[Ärzte-Kontaktvorlage](../../../../../docs/content/aerzte/kontakt-anfahrt.md).
Weitere Bausteine im [Ärzte-Katalog](../../../../../docs/content/aerzte/__INDEX.md).
