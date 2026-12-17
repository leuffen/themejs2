# Leistungsseiten: Übersicht und Details

Tatsächliche Seiten nutzen; [Seitenregeln](../../page-specific-rules/references/leistungen.md)
für Übersicht/Zusammenfassung. Kein fester Dateiname/neuer Index voraussetzen.
Content-Update: Sections, Links, Layouts erhalten; Muster nur beauftragter
Neuaufbau/Layoutwechsel.

## Übersicht

Belegtes Spektrum; Cards je Heading, eigenständiger Kurztext, geprüftem
Detail-Link. Keine Demo-Leistungen als Kundenangebot.

```markdown
## Schwerpunkte
{: layout="ntl-card-row" section-style="--cols: 6;" }

### Beratung

Belegte Beschreibung.

### Untersuchung

Belegte Beschreibung.
```

## Details

Leistung, Zielgruppe, Voraussetzungen, Ablauf, Grenzen; keine unbelegten
Erfolgs-/Heilungs-/Preiszusagen. Text/Bild: 2col; Daten: Tabelle; FAQ: Accordion.

```markdown
## Ablauf
{: layout="ntl-2col" }

Belegte Schritte.

---
{: layout="nte-accordion[exclusive]" }

### Häufige Frage

Belegte Antwort.
```

Nur dokumentierte Modifier (z. B. is-reversed-desktop).
[Bilder](../../page-specific-rules/references/images.md); CTA nach Seitenregeln.

[Ärzte-Katalog](../../../../../docs/content/aerzte/__INDEX.md),
[Raven-Leistungen](../../../../../docs/themes/raven/raven-leistungen.md),
[Ärzte-Leistungen](../../../../../docs/content/aerzte/leistungen.md).
