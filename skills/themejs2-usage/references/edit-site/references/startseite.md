# Startseite: Einordnung, Leistungen und nächste Schritte

Gilt für die tatsächliche Homepage des Kundenprojekts. Bei Textupdates
Sections, Layouts und Reihenfolge erhalten. Zusätzlich die
[Startseitenregeln](../../page-specific-rules/references/index.md) laden.

## Beauftragter Neuaufbau

Wähle anhand belegter Inhalte und des Auftrags passende Abschnitte:

1. Fachliche Einordnung und reale Hauptaktion im Hero.
2. Orientierung zu Leistungen und Zielgruppen.
3. Belegte Team-, Qualifikations- oder Erreichbarkeitsinformationen.
4. Leistungsübersicht mit Links auf tatsächliche Detailseiten.
5. Bei Bedarf Ablauf, FAQ oder aktuelle Hinweise.
6. Eine freigegebene CTA mit belegtem Ziel als letztes Inhaltslayout.

Das ist eine Auswahl, keine Mindestzahl von Sections. Die
[allgemeinen Seitenregeln](../../page-specific-rules/references/all-sites.md)
begrenzen zusätzliche CTAs und Kontaktdaten. Keine Ergänzung allein wegen
eines redaktionellen Musters vornehmen.

## Hero und nachfolgende Karten

Die [Raven-Startseite](../../../../../docs/themes/raven/raven-start.md) zeigt
einen Zweispalten-Hero:

```markdown
# Fachlicher Schwerpunkt
{: layout="ntl-2col.style-hero" section-style="--cols: 6;" }

Belegte Kurzbeschreibung des Angebots.

## Unsere Leistungen
{: layout="ntl-card-row" section-style="--cols: 6;" }

### Bereich A

Belegter Kurztext.

### Bereich B

Belegter Kurztext.
```

Der vorhandene Seitenrahmen und das Front Matter bestimmen, ob bereits ein
Seitentitel gerendert wird. Bei einem eigenen Hero in einer neuen Seite die
dokumentierte Einstellung `show_title: false` prüfen, statt den Titel doppelt
auszugeben. Bei reinen Textupdates vorhandene Einstellungen erhalten.

Die [Osman-Startseite](../../../../../docs/themes/osman/osman-start.md) zeigt
alternativ `ntl-hero` mit anschließender Kartenreihe. Nicht mehrere Hero-Muster
kombinieren, nur weil sie verfügbar sind. Auswahl und Syntax der
[Ärzte-Vorlagen](../../../../../docs/content/aerzte/__INDEX.md) prüfen.

Für Hero-, Team- und Leistungsbilder gelten die
[Bildregeln](../../page-specific-rules/references/images.md):
vorhandene Kundenbilder erhalten, fehlende Bilder und ersetzbare
Stockmotive anhand des Root-Katalogs auswählen.
