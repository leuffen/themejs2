---
name: develop-themejs2-based-project
description: >-
  Verbindlicher Entwicklungsskill für Produkt- und Kundenprojekte auf
  @leuffen/themejs2. Vor jeder technischen Entwicklung oder Style-Anpassung
  eines solchen Projekts laden. Regelt Workspace-Zuständigkeit,
  projektspezifisches SCSS, Customized Variants und Layer.
---

# Develop ThemeJS2 Based Project

## § 1 Geltungsbereich

Lade diesen Skill immer vor der Entwicklung eines Produktprojekts, das
ThemeJS2 als Basis verwendet. Wende die in § 7 referenzierten Framework-
Paragraphen an; interne Framework-Entwicklungs-, Demo- und Release-Regeln
gelten für das Produkt nicht pauschal. Für reine Inhaltsarbeit verwende
[Edit Site](../edit-site/SKILL.md) und die dort referenzierten Content-Skills.

### § 1.1 Hierarchische AGENTS.md-Regeln

Ermittle vor jeder Bearbeitung oder Neuanlage einer Datei die vollständige Verzeichniskette von der Wurzel des betroffenen Repositories bis einschließlich des Zielverzeichnisses. Prüfe auf jeder Ebene, auch in Zwischenverzeichnissen, ob eine `AGENTS.md` vorhanden ist, und lies jede gefundene Datei vollständig in der Reihenfolge von der Repository-Wurzel zum Zielverzeichnis, unabhängig davon, ob dein Agent diese Dateien automatisch lädt. Wende alle für die Zieldatei geltenden Regeln kumulativ an; bei Widersprüchen hat die näher am Zielverzeichnis liegende `AGENTS.md` gegenüber einer übergeordneten `AGENTS.md` Vorrang, soweit höherrangige Vorgaben und die verbindlichen Regeln dieses Skills gewahrt bleiben. Wiederhole die Prüfung für jede neu betroffene Verzeichniskette und bei einem Wechsel des Repositories; dateispezifische Sidecars nach Framework § 0.5 sind zusätzlich zu beachten.

## § 2 Workspace als Source of Truth

Prüfe zuerst, ob im Workspace-Verzeichnis (typischerweise
`workspaces/themejs2` oder `/opt/workspaces/themejs2`) ein Checkout von
`leuffen/themejs2` vorhanden ist. Verwende dessen aktuelle SCSS-Quellen,
Dokumentation und Skills als Source of Truth für die ThemeJS2-API,
Dateistruktur, Elemente und Variants; ein installierter Paketstand ist kein
Ersatz für einen vorhandenen Quell-Workspace. Ist kein Workspace vorhanden,
prüfe den tatsächlich verwendeten Paketstand und die zugehörigen Quellen,
statt APIs zu erfinden. Lies vor Änderungen im Framework-Workspace
dessen [Edit ThemeJS2 Styles](../edit-themejs2-styles/SKILL.md) und beachte
die erforderlichen Schreibberechtigungen.

## § 3 Zuständigkeit für Änderungen

Ändere wiederverwendbare Elemente, Element-Styles, Basis-Variants, Tokens und
Framework-Fehler im zuständigen ThemeJS2-Workspace unter `theme/`; kopiere
keine Framework-Implementierung in das Produkt und bearbeite keine
installierten Dateien in `node_modules/`. Führe benutzerdefinierte und
produktspezifische Style-Anpassungen dagegen normalerweise ausschließlich
unter `docs/_scss/` des Produkt-Repositories durch. Ändere Markup, Content,
Layout-Auswahl oder Konfiguration nur, wenn der konkrete Auftrag es
erfordert. Trenne Framework- und Produkt-Änderungen in getrennte Commits und
Pull Requests; ein Workspace-Wechsel setzt die erforderliche Autorisierung
voraus. In einer ausdrücklich gekennzeichneten PageBuilder-Sitzung gelten
die temporären Preview-Ausnahmen aus
[Framework § 6](../edit-themejs2-styles/6_Pagebuilder-Regeln.md).

## § 4 Struktur der Produkt-Styles

Spiegle die Struktur von `theme/` aus
[Framework § 2.1](../edit-themejs2-styles/2_Theme.md#-21-themeelements)
und [§ 2.4](../edit-themejs2-styles/2_Theme.md#-24-thememisc)
unter `docs/_scss/`, aber erstelle nur tatsächlich benötigte Ordner.
Für produktspezifische Elemente verwende ein eigenes Tag- oder ID-Verzeichnis
mit einer Element-Hauptdatei; ordne dort die Style-Partials, Modifier und
gemeinsamen Klassen gemäß Framework § 2.1.2 ein. Produktabhängige
Variant-Werte gehören ausschließlich in die Customized Variant nach § 5,
nicht in einen eigenen `variants/`-Ordner.

| Datei oder Verzeichnis | Alias | Zweck | Bearbeitungshinweis |
| --- | --- | --- | --- |
| `docs/_scss/index.scss` | SCSS-Entry, User Base Styles | zentrale Einbindung der Produkt-Styles | § 6; keine Theme-Basis erneut laden |
| `docs/_scss/Customized-Variant.scss` | Customized SCSS, Customized Variant | individuelle Werte der gewählten Basis-Variant | § 5; Token-Overrides am Variant-Träger |
| `docs/_scss/elements/<element>/<element>.scss` | Element-Entry, Hauptdatei | gemeinsame Einbindung der lokalen Element-Styles | Framework [§ 2.1.2](../edit-themejs2-styles/2_Theme.md#-212-struktur-eines-elements) |
| `docs/_scss/elements/<element>/_style-<name>.scss` | Element-Style | produktspezifische funktionale Darstellung | Framework [§ 2.1.2–2.1.5](../edit-themejs2-styles/2_Theme.md#-212-struktur-eines-elements) |
| `docs/_scss/elements/<element>/classes/` | gemeinsame Klassen | auf das Elternelement begrenzte Klassen | Framework [§ 2.1.2](../edit-themejs2-styles/2_Theme.md#-212-struktur-eines-elements) |
| `docs/_scss/misc/<name>/` | Misc | begründete lokale Sonderlösungen | Framework [§ 2.4](../edit-themejs2-styles/2_Theme.md#-24-thememisc) |
| `docs/assets/custom.scss` | Jekyll-SCSS-Entry | erzeugt `assets/custom.css` | vorhandenes Jekyll-Front-Matter und Weiterleitung zum SCSS-Entry erhalten; § 6 |
| `docs/_src/leuffen-tjs2.scss` | gemeinsame Theme-Basis | einmalige Paket-Einbindung im TypeScript-Entry | nur bei ausdrücklich beauftragter Basisänderung; § 6 |
| `docs/assets/dist/` | Build-Output | generiertes Theme-CSS und JS | nicht manuell bearbeiten |

Prüfe den tatsächlich vorhandenen Entry und die Build-Konfiguration;
übernimm abweichende Dateinamen nur, wenn sie im Projekt etabliert sind.

## § 5 Customized Variant

Wähle eine vorhandene Basis-Variant über die übliche `variant-*`-Klasse
(zum Beispiel `variant-dommer` oder die Default-Darstellung). Überschreibe
nur die individuellen Werte, etwa Markenfarben, Schriftfamilien, Abstände
oder Radius, in `docs/_scss/Customized-Variant.scss` mit vorhandenen
semantischen `--nt-*`-Tokens. Setze sie am tatsächlichen Variant-Träger,
normalerweise `body`, und begrenze sie auf die ausgewählte Klasse, damit
andere Varianten unverändert bleiben. Für den klassenlosen Default verwende
den entsprechenden Default-Scope. Die Datei enthält keine neue Basis-Variant,
keine funktionalen Element-Styles, keine neue Token-Skala und keinen
erneuten `theme()`-Aufruf. Verwende keine zusätzlichen `!important`-
Deklarationen.

```scss
@layer website {
  :where(body.variant-dommer) {
    --nt-primary: #3f4632;
    --nt-radius: 0.5rem;
  }
}
```

Werte im Beispiel sind Platzhalter. Übernimm sie nicht ungefragt.
Bei Schriften gelten die [Bearbeitungshinweise zu Fonts](references/fonts.md).
Prüfe dokumentierte Komponentenvariablen, Modifier, Parts und vorhandene
Utilities, bevor du lokale Selektoren benötigst; funktionale lokale
Styles gehören in das passende Element-Verzeichnis nach § 4.

## § 6 Layer und Einbindung

Der Framework-Entry deklariert die Reihenfolge `reset, schemes, themes, website`
vor der CSS-Ausgabe; innerhalb von `themes` folgt `variants` nach
`utilities` (siehe [Framework § 2.3.1](../edit-themejs2-styles/2_Theme.md#-231-theme-mixin-und-layer)).
Die Basis-Variant liegt in `themes.variants`, die individuellen Werte
in `website`. Dadurch gewinnt das Produkt bei normalen Deklarationen ohne
zusätzliche Spezifität. Stelle sicher, dass der Framework-Layer-Vertrag
vor der Ausgabe des Website-CSS deklariert ist und beide Regeln denselben
Variant-Träger adressieren.

Verwende keine CSS-`@import`-Anweisungen, keine gegenseitigen Imports und
keine `@use`-Anweisungen in der Customized Variant oder anderen
CSS-ausgebenden Style-Partials. Lade benötigte Dateien zentral über
`docs/_scss/index.scss` und die Element-Entries mit dem vorhandenen
Sass-Lademechanismus; bei Bedarf technische Sass-Members ausschließlich im
zuständigen Entry importieren. Layer steuern die Kaskade, laden aber keine
Dateien. Erhalte den bereits eingebundenen Theme-Entry; lade weder das
Paket erneut noch einzelne Basis-Variants, um eine Priorität zu erzwingen.
Prüfe bei Änderung der Basis-Einbindung auch deren Vite-Build. Prüfe
Website-Overrides über Jekyll und kontrolliere wirksame Tokens, Layer,
Schriften und die betroffenen Komponenten. Benenne nicht durchführbare
Prüfungen.

## § 7 Verbindliche Framework-Referenzen

Lies die folgenden Paragraphen aus [Edit ThemeJS2 Styles](../edit-themejs2-styles/SKILL.md)
vor der jeweils betroffenen Arbeit. Sie sind die maßgebliche Fassung der
gemeinsamen Coding Conventions; die Projektpfade und Zuständigkeiten aus
§§ 2–6 haben für individuelle Produkt-Styles Vorrang.

| Framework-Regel | Anwendung im Produkt |
| --- | --- |
| [§ 0](../edit-themejs2-styles/0_Formulierung_und_Interaktion.md) | Auftragsauslegung, Konventionen und Sidecars |
| [§ 1.1–1.5](../edit-themejs2-styles/1_Zielsetzung.md) | statische Basis, Wiederverwendung und Libraries |
| [§ 2.1](../edit-themejs2-styles/2_Theme.md#-21-themeelements) | Element-Verzeichnisse, Styles, Modifier, Usage |
| [§ 2.2](../edit-themejs2-styles/2_Theme.md#-22-themevariants) | Variant-Vertrag, Token und Pairings |
| [§ 2.3](../edit-themejs2-styles/2_Theme.md#-23-themeindexscss) | gemeinsame SCSS-API und Layer |
| [§ 2.4](../edit-themejs2-styles/2_Theme.md#-24-thememisc) | Misc-Ausnahmen |
| [§ 4](../edit-themejs2-styles/4_Libraries.md) | vorhandene Nextrap-/TrunkJS-APIs und Responsive-Regeln |
| [§ 6](../edit-themejs2-styles/6_Pagebuilder-Regeln.md) | ausschließlich ausdrücklich gekennzeichnete PageBuilder-Sessions |
| [§ 7.12–7.15](../edit-themejs2-styles/7_Repository-Entwicklung.md#-712-dokumentation-von-code-blöcken) | Code-Kommentare, Content Pane und Responsive-Zuständigkeit |
| [§ 7.17](../edit-themejs2-styles/7_Repository-Entwicklung.md#-717-navigation-rahmenvarianten-und-variants) | Navigation, Rahmen und Variants |
| [Edit Site](../edit-site/SKILL.md) | Inhaltsbearbeitung und Verweise auf Content-Skills |
