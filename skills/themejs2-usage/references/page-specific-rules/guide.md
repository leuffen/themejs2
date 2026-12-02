# Dateispezifische Seitenregeln

## Regeln auswählen

1. doc_root (ThemeJS2: docs/), Zielpfad relativ dazu, Front Matter,
   Seitenverwendung prüfen. [Ärzte-Vorlagen](../../../../docs/content/aerzte/__INDEX.md).
2. `shiller.source` als Herkunft separat relativ zum konfigurierten
   `template_dir` auflösen; keinen festen Pfad voraussetzen/Metadaten ändern.
3. Alle passenden Zeilen vor Änderung laden. Treffer über Ziel, Herkunft
   oder Verwendung; Glob relativ zu doc_root, `**/` inkl. Root, case-insensitive.
4. Website: all-sites; Markdown zusätzlich images; spezifische Regeln
   haben bei Konflikt Vorrang, allgemeine sonst gültig.

Unterverzeichnis-index ≠ Homepage. Bei umbenannter Datei Herkunft/
Verwendung entscheidet. Config/Daten/Doku ≠ sichtbarer Seitentext.

## Zuordnungstabelle

Herkunftsmuster beziehen sich auf Vorlagen, nicht Zielpfade.

| Ziel/Verwendung | Herkunft | Reference |
| --- | --- | --- |
| `**/*.md`, `**/*.html`, `**/*.htm` (Website) | entsprechende Seite | [Alle](references/all-sites.md) |
| Markdown-Website | entsprechende Seite | [Bilder](references/images.md) |
| `_data/defaults.yaml` | `**/_data/defaults.yaml` | [Defaults](references/defaults.md): bytegetreu |
| `_data/general.yml` bzw. `.yaml` | `**/_data/general.yml/.yaml` | [General](references/general.md) |
| Root-index.md / Homepage | bestätigte Startvorlage, z. B. docs/content/aerzte/index.md | [Start](references/index.md) |
| `**/leistungen.md`, `**/leistungen/**/*.md` / Leistung | Leistungsvorlage | [Leistung](references/leistungen.md) |
| `**/ueber-uns*`, `**/über-uns*`, `**/about*` / Team/Profil | Teamvorlage | [Über uns](references/ueber-uns.md) |
| `**/impressum*` / Impressum, jede Endung | Impressum | [Impressum](references/impressum.md) |
| `**/datenschutz*` / Datenschutz, jede Endung | Datenschutz | [Datenschutz](references/datenschutz.md) |

Daten-/Rechtsregeln bereits beim Lesen/Anlegen/Kopieren. Neue Zuordnung
mit Zielmuster/Verwendung, optional Herkunft, Reference ergänzen.

## Bestandsschutz und Ausnahmen

Zuordnung ≠ Umbau-Erlaubnis. [Strukturschutz inkl. Kicker-Ausnahme](../edit-site/guide.md#bestehende-seiten-struktur-erhalten);
[Bildschutz](references/images.md#ersetzbare-stockbilder-erkennen).
Start/Über-uns/Leistung nur ausdrücklich beschriebene Ergänzung;
sonst zusätzliche Sections, CTAs, Buttons, Komponenten nur auf Auftrag.
Rechtsseiten keine automatischen CTA-/Design-/Content-Ergänzungen.
Agent lädt References selbst, kein Dateisystem-Hook.
