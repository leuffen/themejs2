---
name: edit-site
description: >-
  Markdown-Seiten, Jekyll-Layouts und Includes in Kundenprojekten mit
  @leuffen/themejs2 bearbeiten. Bei Datei- und Inhaltsänderungen verwenden;
  bestehende Struktur, Kundendaten und Kundenbilder schützen.
---

# Website-Dateien bearbeiten

## Einstieg und Quellen

1. Lies die `.shiller.yml` des Kundenprojekts, sofern vorhanden, und die dort
   unter `context_files` referenzierten Kontextdateien. Ermittle die konfigurierte
   Dokumentwurzel `doc_root` (in ThemeJS2: `docs/`) und vorhandene Seiten.
2. Prüfe vor der Bearbeitung eine vorhandene Sidecar
   `_<Dateiname ohne Endung>.rules.md`, das Front Matter und die tatsächliche
   Seitenverwendung. Erhalte vorhandene `schiller`-/`shiller`-Metadaten.
   `schiller.instructions` ist kein unterstützter Regelkanal.
3. Lade [Seitenregeln](../page-specific-rules/SKILL.md) und alle dort passenden
   References. Für Markdown-Seiten gelten insbesondere die
   [Bildregeln](../page-specific-rules/references/images.md).
4. Lade bei neuen oder redaktionell geänderten sichtbaren Texten
   [Generate Website Content](../generate-website-content/SKILL.md).
   Rein technische Änderungen benötigen diesen Schreib-Skill nicht.

Die folgenden Quellen liegen im ThemeJS2-Paket; geschrieben wird in die
Dokumentwurzel des Kundenprojekts, nicht in das installierte Paket.

| Aufgabe | Quelle |
| --- | --- |
| Ärzte-Seite oder Inhaltsblock auswählen | [Vorlagen- und Bausteinkatalog](../../docs/content/aerzte/__INDEX.md) unter `docs/content/aerzte/` |
| Layout, Element, Tabelle oder Include auswählen | Die Usage-Dateien und Beispiele im selben Katalog |
| Fehlendes Bild oder ersetzbares Stockmotiv wählen | [Bildvorlagen im Paket-Root](../../bildvorlagen-stockfotos.md), nach den Bildregeln |
| Vorhandenen Website-Frame prüfen | Tatsächliche Layout-Kette im Kundenprojekt; [ThemeJS2-Layouts](../../docs/_layouts/__INDEX.md) als Referenz |

Bei einer neuen Seite zuerst die passende Vorlage lesen. Demo-Angaben wie
`navigation_root`, `brand_url`, Permalinks und Links unter `/content/aerzte/`
auf die tatsächlichen Ziele des Kundenprojekts abstimmen. Vorlagen belegen
keine Kundendaten und keine funktionsfähige Formularanbindung. Hinweise zu
älterer Syntax im Katalog beachten; bestehende Kundenseiten nur auf Auftrag
migrieren.

## Bestehende Seiten: Struktur erhalten

Bei Kontextwechsel, Datenkopie oder Textüberarbeitung ausschließlich sichtbare
Texte und beauftragte, belegte Datenwerte ändern. Front-Matter-Begrenzer,
Schlüssel, Typen und Schachtelung, Überschriftenebenen, Listen, Trenner,
Kramdown-Attribute, Liquid, Shortcuts, Sections, Slots, Formulare, Layouts und
Style-Klassen erhalten. Ein Textauftrag erlaubt weder eine Neuformatierung des
YAML-Headers noch eine Layoutmigration oder neue Sections.

Ein vorhandenes `data-kicker` ist eine kurze ergänzende Vorzeile, keine
semantische Überschrift. Wiederholt es die Überschrift oder bietet es keine
eigenständige Aussage, nur dieses Attribut samt Wert entfernen; Heading,
Section und übrige Attribute erhalten. SEO-relevante Angaben gehören in echte
Überschriften und sichtbaren Text.

Weitere Ausnahmen gelten nur bei konkretem Auftrag oder nach einer ausdrücklich
passenden Seitentyp-Reference. Zusätzliche Blöcke vollständig aus einem passenden
Bestandsblock übernehmen, ohne dessen innere Syntax umzuschreiben. Passt der
Inhalt nicht in die freigegebene Struktur, die betroffene Stelle offenlassen
und den Konflikt benennen.

Bildwechsel richten sich ausschließlich nach den Bildregeln. Bestandschutz
für Kundenbilder gilt auch bei Hero-Auswahl, Motivoptimierung, Duplikaten und
seitenübergreifenden Bildzuordnungen.

## Neue Seiten und technische Änderungen

Vorhandene `ntl-*`-/`nte-*`-Bausteine und Standard-Markdown verwenden. Pro
Element höchstens eine `style-*`-Klasse setzen; den automatischen Default bei
NTL/NTE weglassen. Einzelne HTML-Elemente bei aktiviertem
`<tj-content-pane pre-parser="text-block">` als eigene vollständige
`#[...]`-Zeile schreiben, nie inline. Verschachtelte Strukturen dürfen HTML
verwenden. In ThemeJS2 stellt unter anderem
[`website-default.html`](../../docs/_layouts/website-default.html) den
Content Pane bereit; keinen zweiten Renderer in den Seiteninhalt einfügen.

Bei einer neu generierten oder ausdrücklich vollständig neu aufgebauten Seite
eine vorhandene passende CTA-Section als letztes Inhaltslayout verwenden,
sofern der Seitentyp dies erlaubt und ein belegtes erreichbares Ziel existiert.
Die Rechtsseiten-References haben Vorrang. Bei reinen Inhaltsupdates keine
CTA-Section ergänzen oder verschieben.

| Änderung | Vorher laden |
| --- | --- |
| Markdown-Komposition | [Markdown und Content-Elemente](references/markdown-elemente.md) |
| Startseite | [Startseite](references/startseite.md) |
| Leistungsseite | [Leistungen](references/leistungen.md) |
| Kontakt, Karte oder Formular | [Kontakt](references/kontakt.md) |
| `layout`, Section-Ebenen oder Slots | [Content Pane Layout](../content-pane-layout/SKILL.md) und [Content Pane Usage](../content-pane-usage/SKILL.md) |
| Breakpoint-Klassen oder `style-{breakpoint}` | [TrunkJS Responsive](../trunkjs-responsive/SKILL.md) |
| Website-Styles | [Develop ThemeJS2 Based Project](../develop-themejs2-based-project/SKILL.md) |

Keine Praxisangaben, Leistungen, Personen, Bilder oder Linkziele erfinden.
Gemeinsame Komponenten, Include-Schnittstellen und Theme-Implementierungen nur
im ausdrücklich beauftragten Umfang ändern.

## Abschlussprüfung

1. Sichtbare Inhalte abschnittsweise lesen: Kicker, Überschrift und Text dürfen
   sich nicht wiederholen. Belegte Details und geschützte Formular-/Rechtstexte
   erhalten; redaktionelle Empfehlungen erweitern den Auftrag nicht.
2. Ausgangsdatei und Ergebnis vergleichen. Jede unbeauftragte Änderung an
   Struktur, Metadaten oder geschützten Bildern zurücknehmen.
3. Front Matter, Includes, interne Links und Bildzuordnungen prüfen. Bei
   Änderungen mit Darstellungseffekt die vorhandene Vorschau in schmalem und
   breitem Viewport prüfen; nicht ausgeführte Prüfungen offen benennen.

Verlinkte Skills und References gezielt selbst laden. Ein Markdown-Link
installiert keinen automatischen Regel- oder Dateisystem-Hook.
