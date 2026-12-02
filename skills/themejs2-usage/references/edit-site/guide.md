# Website-Dateien bearbeiten

## Einstieg und Quellen

1. `.shiller.yml`, `context_files`, `doc_root` (ThemeJS2: docs/), Bestand lesen.
2. Sidecar `_<Dateiname ohne Endung>.rules.md`, Front Matter, tatsächliche
   Seitenverwendung prüfen. `schiller`-/`shiller`-Metadaten erhalten;
   `schiller.instructions` ist kein Regelkanal.
3. [Seitenregeln](../page-specific-rules/guide.md), passende References und
   für Markdown [Bildregeln](../page-specific-rules/references/images.md) laden.
4. Neue/redaktionell geänderte sichtbare Texte:
   [Content-Regeln](../generate-website-content/guide.md); rein technisch nicht.

Quellen im Paket, Ziel im Kunden-`doc_root`, nicht installiertem Paket.

| Aufgabe | Quelle |
| --- | --- |
| Seiten/Bausteine/Layouts/Includes | [Ärzte-Katalog](../../../../docs/content/aerzte/__INDEX.md), verlinkte Usage-Dateien |
| Fehlendes Bild/ersetzbares Stockmotiv | [Bildvorlagen](../../../../bildvorlagen-stockfotos.md), Bildregeln |
| Frame | tatsächliche Kunden-Layout-Kette; [Layout-Index](../../../../docs/_layouts/__INDEX.md) |

Neue Seite: passende Vorlage lesen; Demo-navigation_root, brand_url,
Permalinks, /content/aerzte/-Links auf echte Ziele abstimmen.
Vorlage belegt weder Kundendaten noch Formularanbindung. Alt-Syntax
beachten; Bestandsmigration nur auf Auftrag.

## Bestehende Seiten: Struktur erhalten

Kontextwechsel/Datenkopie/Textupdate: nur sichtbaren Text und beauftragte,
belegte Datenwerte ändern. Front-Matter-Begrenzer, Keys, Typen, Nesting,
Headings, Listen, HR, Kramdown, Liquid, Shortcuts, Sections, Slots,
Formulare, Layouts, Style-Klassen erhalten. Kein YAML-Reformatting,
Layout-Umbau oder neue Sections durch Textauftrag.

Kicker-Ausnahme: `data-kicker` ohne eigenständige Aussage oder redundant
zum Heading entfernen (nur Attribut/Wert); übrige Struktur erhalten.
SEO-Information in echte Headings/sichtbaren Text.

Weitere Ausnahmen nur auf Auftrag/passende Seitentyp-Regel.
Zusatzblock vollständig aus passendem Bestand übernehmen, innere Syntax
erhalten. Inhalt passt nicht in freigegebene Struktur → Stelle offenlassen,
Konflikt benennen. Bilder ausschließlich nach Bildregeln, Kundenschutz
auch bei Hero, Motivoptimierung, Duplikat und seitenübergreifender Zuordnung.

## Neue Seiten und technische Änderungen

[Usage](../../SKILL.md) und [Content Pane](../content-pane-usage/guide.md):
vorhandene Bausteine, Markdown, eine Style-Klasse, automatische Defaults,
kein zweiter Renderer. `#[...]` nur ganze Zeile mit text-block;
komplexe Struktur ggf. HTML. Frame z. B.
[website-default.html](../../../../docs/_layouts/website-default.html).

Neu-/vollständiger Aufbau: passende vorhandene CTA zuletzt, nur auf Auftrag/
konkrete Seitentyp-Ausnahme + belegtes erreichbares Ziel; Rechtsregeln haben Vorrang.
Bei Content-Update keine CTA ergänzen/verschieben.

| Änderung | Vorher laden |
| --- | --- |
| Markdown | [Elemente](references/markdown-elemente.md) |
| Startseite | [Start](references/startseite.md) |
| Leistungen | [Leistungen](references/leistungen.md) |
| Kontakt/Karte/Formular | [Kontakt](references/kontakt.md) |
| Layout/Sections/Slots | [Layout](../content-pane-layout/guide.md), [Usage](../content-pane-usage/guide.md) |
| Responsive | [Guide](../trunkjs-responsive/guide.md) |
| SCSS | [Produkt-Regeln](../../../themejs2-development/references/product/guide.md) |

Keine erfundenen Praxisdaten/Leistungen/Personen/Bilder/Links.
Gemeinsame Komponenten/Include-APIs/Theme nur im beauftragten Scope ändern.

## Abschlussprüfung

- Abschnitte: Kicker/Heading/Text ohne Redundanz; belegte Details,
  geschützte Formulare/Rechtstexte erhalten. Empfehlung ≠ Auftrag.
- Diff: unbeauftragte Struktur-/Metadaten-/Bildänderung zurücknehmen.
- Front Matter, Includes, Links, Bilder; bei visueller Änderung Vorschau
  schmal/breit. Ausgelassene Prüfungen nennen.

References explizit laden; Markdown-Links sind keine Regel-Hooks.
