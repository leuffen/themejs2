# Leistungsseiten: Übersicht und Details

Verwende die tatsächlichen Leistungsseiten des Kundenprojekts. Die
[seitenspezifischen Regeln](../../page-specific-rules/references/leistungen.md)
klären eine eventuell getrennte Übersicht und Zusammenfassung. Ein
bestimmter Dateiname oder zusätzlicher Index wird nicht vorausgesetzt.

Bei Inhaltsupdates Sections, Links und Layouts erhalten. Die folgenden
Muster gelten für beauftragten Neuaufbau oder Layoutwechsel.

## Übersicht

Erkläre das belegte Leistungsspektrum kurz. `ntl-card-row` eignet sich für
eine Auswahl mit Überschrift, eigenständigem Kurztext und geprüftem
Detail-Link je Karte. Keine Leistungen aus Demos als Kundenangebot übernehmen.

```markdown
## Schwerpunkte
{: layout="ntl-card-row" section-style="--cols: 6;" }

### Beratung

Belegte Beschreibung der Beratung.

### Untersuchung

Belegte Beschreibung der Untersuchung.
```

## Details

Ordne Leistung, Zielgruppe, Voraussetzungen, Ablauf und Grenzen verständlich
ein. Keine unbelegten Erfolgs-, Heilungs- oder Preiszusagen. Nutze für Text
und Bild `ntl-2col`, für strukturierte Daten eine Tabelle und für
wiederkehrende Fragen ein Accordion:

```markdown
## Ablauf
{: layout="ntl-2col" }

Belegte Beschreibung der einzelnen Schritte.

---
{: layout="nte-accordion[exclusive]" }

### Häufige Frage

Konkrete, belegte Antwort.
```

Bei einem Layoutwechsel nur dokumentierte Modifier wie `reverse-desktop`
verwenden. Bilder nach den [Bildregeln](../../page-specific-rules/references/images.md)
behandeln. CTAs nur nach den geltenden Seitenregeln ergänzen.

Vorlagen und Tabellen: [Ärzte-Katalog](../../../../../docs/content/aerzte/__INDEX.md).
Konkrete Seiten:
[Raven-Leistungen](../../../../../docs/themes/raven/raven-leistungen.md) und
[Ärzte-Leistungen](../../../../../docs/content/aerzte/leistungen.md).
