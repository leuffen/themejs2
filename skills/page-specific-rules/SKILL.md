---
name: page-specific-rules
description: >-
  Regeln für Website-Dateien in Kundenprojekten mit @leuffen/themejs2 über
  Zielpfad, shiller.source und Seitenverwendung auswählen. Beim Lesen,
  Anlegen, Kopieren oder Bearbeiten unter der Dokumentwurzel verwenden.
---

# Dateispezifische Seitenregeln

## Regeln auswählen

1. Ermittle die konfigurierte Dokumentwurzel (in ThemeJS2 `docs/`), den
   relativen Zielpfad, Front Matter und Seitenverwendung. Vorlagen liegen im
   Paket unter `docs/content/`; der
   [Ärzte-Katalog](../../docs/content/aerzte/__INDEX.md) verlinkt sie.
2. Prüfe `shiller.source`, falls vorhanden, separat als Herkunftsangabe.
   Löse es relativ zum tatsächlich konfigurierten `template_dir` auf; keinen
   festen Template-Pfad voraussetzen und Metadaten nicht umschreiben.
3. Wähle alle passenden Tabellenzeilen vor der Inhaltsänderung. Zielpfad,
   Herkunft und tatsächliche Verwendung können einen Treffer begründen.
   Glob-Muster sind relativ zur Dokumentwurzel; `**/` schließt deren Wurzel
   ein. Vergleiche ohne Beachtung der Groß-/Kleinschreibung.
4. Lade für jede Website-Seite `all-sites.md`, für Markdown zusätzlich
   `images.md`. Spezifische References gehen bei Widersprüchen vor; für
   andere Aspekte bleiben die allgemeinen Regeln gültig.

Ein `index.md` in einem Service- oder Leistungsverzeichnis ist nicht allein
wegen seines Namens eine Hauptstartseite. Bei umbenannten Dateien entscheidet
die belegte Herkunft oder Verwendung. Reine Konfigurations-, Daten- und
Dokumentationsdateien erhalten keine Regeln für sichtbare Seitentexte.

## Zuordnungstabelle

Die Herkunftsmuster beschreiben dieselben Dateien unter einem möglichen
Vorlagenpräfix; sie werden nicht als Zielpfade verwendet.

| Zielpfad / Verwendung | Herkunft / `shiller.source` | Reference |
| --- | --- | --- |
| Website-Seiten `**/*.md`, `**/*.html`, `**/*.htm` | Entsprechende Website-Seite | [Alle Seiten](references/all-sites.md) |
| Markdown-Website-Seiten einschließlich Unterseiten | Entsprechende Markdown-Seite | [Bildregeln](references/images.md) |
| `_data/defaults.yaml` | `**/_data/defaults.yaml` | [Defaults](references/defaults.md): bytegetreu erhalten |
| `_data/general.yml` oder vorhandene `.yaml`-Fassung | `**/_data/general.yml`, `**/_data/general.yaml` | [General](references/general.md): belegte Stammdaten |
| `index.md` in der Dokumentwurzel oder tatsächliche Hauptstartseite | Bestätigte Startvorlage, etwa `docs/content/aerzte/index.md` | [Startseite](references/index.md) |
| `**/leistungen.md`, `**/leistungen/**/*.md` oder Leistungsübersicht/-detail | Entsprechende Leistungsdatei aus `docs/content/aerzte/` | [Leistungsseiten](references/leistungen.md) |
| `**/ueber-uns*`, `**/über-uns*`, `**/about*` oder Team-/Profilseite | Entsprechende Über-uns-/Team-Vorlage | [Über uns](references/ueber-uns.md) |
| `**/impressum*` oder tatsächliches Impressum, unabhängig von der Endung | Entsprechende Impressum-Datei | [Impressum](references/impressum.md) |
| `**/datenschutz*` oder tatsächliche Datenschutzerklärung, unabhängig von der Endung | Entsprechende Datenschutz-Datei | [Datenschutz](references/datenschutz.md) |

Die Sonderregeln für Daten- und Rechtsdateien gelten bereits beim Lesen,
Anlegen oder Kopieren. Neue Zuordnungen mit Zielmuster beziehungsweise
Verwendung, optionaler Herkunft und Reference in dieser Tabelle ergänzen.

## Bestandsschutz und Ausnahmen

Diese Zuordnung wählt Regeln aus; sie erlaubt keinen Umbau von Vorlagen oder
Kundenseiten. Für reine Kontext- und Textupdates gelten der
[Strukturschutz und die Abschlussprüfung](../edit-site/SKILL.md#bestehende-seiten-struktur-erhalten)
aus `edit-site`, einschließlich der dort begrenzten Kicker-Ausnahme.
Für Bilder gilt unabhängig vom Seitentyp der
[Bestandsschutz](references/images.md#ersetzbare-stockbilder-erkennen).

Startseiten-, Über-uns- und Leistungsseiten-References erlauben nur ihre
konkret beschriebenen Ergänzungen. Andere zusätzliche Sections, CTAs, Buttons
oder Komponenten brauchen einen entsprechenden Auftrag. Rechtsseiten erhalten
keine automatischen CTA-, Design- oder Inhaltsergänzungen.

Die Regeln verpflichten den bearbeitenden Agenten zum Laden der References;
sie implementieren keinen automatischen Dateisystem-Hook.
