# § 7 Repository-Entwicklung

Regelindex: [Framework](guide.md). Nummerierte Dateien: Hauptparagraph
+ Unterstrich; References unter `references/<Regeldatei-ohne-Endung>/`.
Style-Anzahl: [§ 2.1.2](2_Theme.md#-212-struktur-eines-elements).

## § 7.1 Verbindliche Skills

- Passende Skills aus `/opt/.agents/skills/`; Theme-Arbeit: `modify-theme`.
- Nextrap-Monorepo-Änderung: vorab `/opt/workspaces/nextrap-monorepo/.agents/skills/nextrap-skill/SKILL.md`;
  zusätzlich dessen Komponenten-/Shadow-DOM-/Parts-/Mixin-/Responsive-/
  Lifecycle-/Wiederverwendungs-/Prüfregeln.
- Visuelle Änderungen/Layoutprobleme/Frontend-Debugging:
  `.agents/skills/browserless-screenshots-debugging/SKILL.md`.
  Chrome DevTools via Browserless statt allgemeinem Puppeteer-Skill;
  beide vorgeschriebenen Viewports vorher/nachher.
- DOM/berechnete Styles bevorzugen. Vor jedem Screenshot Bedarf begründen
  und ausdrückliche Freigabe einholen, auch bei visuellen Aufträgen und
  Debugging. Ohne Freigabe screenshotfrei prüfen; offene Punkte benennen.

## § 7.2 Lokale und veröffentlichte Skills

[§ 5 Skills](5_Skills.md).

## § 7.3 Entwicklung, statischer Output und CDN

Vite/Jekyll nur lokal. CDN-Output vollständig statisch: HTML, CSS, JS,
Bilder, Fonts, Assets als Dateien; keine produktive Server-/Runtime-
Abhängigkeit, HMR, LiveReload, Watcher oder Workspace-Links.
Fertige JS-/CSS-Builds in `assets/` bzw. `docs/assets/` committen.
Kopiertes Nutzprojekt nach `npm update` ohne erneuten Build start-/
auslieferbar. Vor Build-Erfolgsmeldung aktuellen `vite build` prüfen;
Fehler melden, alte Artefakte nicht als Erfolgsbeleg verwenden.

## § 7.4 Versionen bauen und veröffentlichen

Nur Tag `release/X.Y.Z` (drei Ganzzahlen; kein v, fehlendes Segment,
Prerelease). Vorher `npm run build` am Release-Commit erfolgreich prüfen.

```sh
git tag release/1.0.12
git push origin release/1.0.12
```

Workflow extrahiert Version, `npm version --no-git-tag-version`, Build,
npm-Publish. Keine manuelle package.json-Versionierung, keine Wiederverwendung
veröffentlichter Versionsnummern.

## § 7.5 `_root` als Vorlage für Nutzprojekte

Kopieren → `npm update` → `dev`/`dev-b` direkt startbar.
Veröffentlichte SemVer-Abhängigkeiten; kein `workspace:*`, relative Pfade
oder lokale Workspace-Links.

## § 7.6 Aufbau und Ziel von Demo und Kundenvorlage

Gleiche Komponenten, Datenquellen, Front Matter, Navigation für gleiche
Funktion; Demo-Sonderinhalte/-Pfade nur in Seiten/Config. Struktur der Includes
nach `dermatthes/leu-web-osman2/docs/_includes/`: `components/` Darstellung,
`helpers/` Hilfsfunktionen, `fragments/` gemeinsame Fragmente (Loader).
Beide: `docs/assets/leuffen/`. Kein altes `el/`, `do/`, `part/`.

| Bereich | Demo `docs/` | Kundenvorlage `_root/docs/` |
| --- | --- | --- |
| Themes | mehrere für Test/Vergleich | ein Theme in _src/style.scss |
| Frame | direkt in website-*.html | 50_navbar.html, 60_footer.html |
| Auswahl | layout:, erbt blank; [show-Schalter](../../../../bin/prompts/project.md#-22-layout-rahmen-und-sichtbarkeit) | keine Variant-Abfrage, Ausblendschalter, Theme-Switcher |
| Reduzierte Frames | show_navbar/title/footer | keine Frame-Kopien, _includes/_styles/ |
| Includes | gleiche Namen/Parameter wie _root | verbindliche Struktur |

Theme-SCSS/Markdown vor Layout-/Include-Änderung; letztere nur bei Bedarf.
Neutrale Frame-Namen, Styling auf Theme-Klasse begrenzen. Demo-`navigation_root`
im Seiten-Front-Matter. Header/Footer/Adresse aus
`site.data.general.standorte.default`; Beispiel darf anderen Standort wählen.
Gleiche Data Contracts für general/defaults/Öffnungszeiten.
`ptags`: `nav` Hauptnavigation, `footer-nav` Footer; weitere P-Tags
bei Bedarf im Layout.

## § 7.7 Gemeinsame Basis, Theme-Profile und Komponenten-Styles

Gemeinsame Basis ohne Profil; unabhängige `variant-*`, `color-*`, `font-*`
am Body. Alte Klassen nach [Setup/Migration](../setup-and-migration.md)
migrieren. [§ 2.2](2_Theme.md#-22-themevariants): Profile mit jeder
unterstützten Komposition kombinierbar.

[§ 2.1.2](2_Theme.md#-212-struktur-eines-elements): maximal ein `style-*`,
NTL/NTE Default automatisch, dokumentierte Modifier separat.
Komposition bestimmt Struktur, Slots, Parts, Anordnung, Reihenfolge,
Interaktion, Spalten, Breakpoints und strukturelle Abstände
(z. B. Ribbon-Overlap); Variant kann Darstellung und Pairings anpassen.
Vor neuer Variante vorhandene Tokens/Modifier prüfen. Gleiche Ribbon-
Komposition → gemeinsamer `style-ribbon`; beim Merge sichtbare Slots,
Spaltenlogik, Mobile-Stack prüfen. Overlap optional je Instanz.
Herkunftsname nur bei eigenständiger Funktion.

## § 7.8 Demo-Layouts und Seitenverzeichnis

[§ 3 Docs](3_Docs.md): Endseite wählt `layout:`; vollständige
`website-*`-Frames erben `blank`, enthalten Navbar, optional Page-Header,
Content Pane, Footer direkt. `website-default` Standard; andere Struktur →
`website-<name>.html`; `show_*` statt reduzierter Frames, Profil unabhängig.
`docs/index.md`: alle veröffentlichten Beispiele mit Dateipfad, Kategorien
als Headings; URL aus Dateiname/Verzeichnis.

## § 7.9 Fester Rahmen in `_root`

Genau eine Navbar in `_root/docs/_layouts/50_navbar.html`, ein Footer in
`60_footer.html`; Kundenanpassungen dort. Kein Demo-Dispatcher,
`use_navbar`/`use_footer`/`skip-navbar`, zusätzliche Frame-Fragmente/-Kopien
oder Theme-Switcher-Import/-Abhängigkeit. Mobiles Menü bleibt in Navbar.
`blanco` erbt fest `20_body`, keine Schaltlogik.

## § 7.10 Zusammenspiel und Synchronisation der beiden Versionen

Demo: `10_blanc → 20_body → blank → website-*`.
Kunde: `10_blanc → 20_body → 50_navbar → 60_footer → 70_main`.
`20_body`: gemeinsame Runtime. Gleiche Includes/Slots/Attribute/gerendertes
Markup für gewählte Rahmenvariante, nicht identische Quelldateien.
Demo-Auswahl bleibt demoexklusiv.

1. Änderung zuordnen: gemeinsamer Include, reine Demo-Variante oder
   ausgewählter Kundenrahmen.
2. Gemeinsame Includes in components/helpers/fragments in beiden Versionen
   unter identischen Pfaden aktualisieren.
3. Gewähltes Frame-Markup gezielt in 50_navbar/60_footer übernehmen;
   Layout-Frontmatter und genau ein `{{ content }}` nach Navbar/vor Footer
   erhalten. Keine Demo-Dispatcher/-Verzeichnisse kopieren; keine neuen
   Kundenlayouts für andere Demo-Varianten. Kundendaten/-Anpassungen schützen.
4. Neues Projekt: `_root/` als Root, reguläre veröffentlichte Paket-Imports.
   Paketupdate ersetzt keine kopierten Layouts/Includes; gezielt abgleichen.
5. Beide Versionen prüfen: Include-Auflösung, Slots/Markup, genau eine
   Navbar/ein Footer beim Kunden, keine Demo-Auswahl/Schaltlogik in _root.

## § 7.11 Include-Namen und `_root` als Quelle der Wahrheit

`_root`: Source of Truth für fachliche Include-Pfade, öffentliche Namen/
Parameter; in docs identisch, ausgenommen demoexklusive Website-Layouts.
Umbenennen/Verschieben/Hinzufügen/Entfernen nur mit ausdrücklicher Freigabe;
sonst nur inhaltliche/technische Änderungen bei gleicher Struktur.

## § 7.12 Dokumentation von Code-Blöcken

[.editorconfig](../../../../.editorconfig) je Dateityp anwenden.
Alle Code-Dateien (SCSS/CSS/TS/JS/HTML/PHP/Config/Markup): kurzer deutscher
Zweckkommentar vor funktionalem Block/Funktion/Methode/Klasse/Komponente/
Regelgruppe/Mixin. Verantwortung, Warum, Verhalten, ggf. Zustand/Variant;
nicht Namen wiederholen. Keine Einzelanweisungs-Kommentare; Folge-/Helper-
Anweisungen gruppieren. Vor Änderung Kommentar prüfen, bei geändertem
Zweck/Verhalten aktualisieren.

## § 7.13 Layoutstruktur und Content Pane

Vor Layoutänderung [Content-Pane-Vertrag](4_Libraries.md#-421-content-pane)
prüfen. Ergänzen/neu anordnen zulässig; bestehende Inhaltsdefinitionen
erhalten, sämtliche betroffenen Seiteninhalte aufnehmen.

## § 7.14 ContentPane-Shortcuts in Markdown

[Usage/Shortcuts](../../../themejs2-usage/references/content-pane-usage/guide.md)
gilt auch für Demos/Beispiele: einzelne Elemente als ganze `#[...]`-Zeile;
kein Inline-Shortcut. Raw-HTML nur bei sonst nicht ausdrückbarer Struktur.

## § 7.15 Responsive Zuständigkeit

Theme/Website registriert `tj-responsive`; keine Registrierung in
Komponenten/Templates/Package-Entries/Initialisierung. Vorhandene API
verwenden, responsive Zustände dokumentieren. Vor Umsetzung Seiteneffekte
auf Komponenten, Module, Variants, Breakpoints, Slots, States, Public API
prüfen. Nicht eindeutig ausschließbar → User fragen, bis Klärung stoppen.

## § 7.16 Announcements

`@leuffen/announcements` ([Quelle](https://github.com/leuffen/leuffen-monorepo/tree/main/packages/announcements)).
`10_blanc.html`: vorhandener Script-Tag
`window.openhours = {{ site.data.openhours | jsonify }};`.
`leuffen-announcements.no-announcements` (Typfilter) für dynamische
CSS-Sichtbarkeit, ggf. `:has()`.

## § 7.17 Navigation, Rahmenvarianten und Variants

Neue/migrierte Layouts: gemeinsamer Frame mit stabilen IDs
`header`, `navbar`, `footer`. Genau eine `style-*` je Bereich,
`style-default` Fallback, Scope-Defaults aus Jekyll möglich. Gleiche
Darstellung → gleiche Klasse; eigene Style-/Layout-Variante nur bei
wesentlichem Darstellungs-/Strukturunterschied. NTL/NTE nach Komponentenvertrag;
fester Kundenrahmen kann gleiche Styles direkt setzen.

Funktionsklassen im editierbaren Markup; führendes `-` deaktiviert,
Scope-Override ersetzt Gegenform. `show_*` steuert ganze Bereiche.
[§ 2](2_Theme.md): Ablage. Scope-Felder/Fallbacks dokumentieren.
[Strukturvorschlag](proposals/2026-11-27-layout-rahmen-und-color-sets.md).
