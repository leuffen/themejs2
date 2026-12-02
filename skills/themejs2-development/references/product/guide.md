# Produktentwicklung mit ThemeJS2

## § 1 Geltungsbereich

Vor Produktentwicklung laden; Framework-Regeln gemäß § 7, keine pauschalen
Demo-/Release-Regeln. Reine Inhalte: [Edit Site](../../../themejs2-usage/references/edit-site/guide.md).

### § 1.1 Hierarchische AGENTS.md-Regeln

Vor Dateiänderung/-neuanlage alle `AGENTS.md` von Repository-Root über
Zwischenverzeichnisse bis Zielverzeichnis vollständig in dieser Reihenfolge
lesen, auch bei Auto-Loading. Kumulativ anwenden; nähere Datei hat Vorrang,
soweit höhere Vorgaben und Skill-Regeln gewahrt. Bei neuer Verzeichniskette/
Repo-Wechsel wiederholen. Sidecars zusätzlich nach Framework § 0.5.

## § 2 Workspace als Source of Truth

Zuerst Checkout `workspaces/themejs2` oder `/opt/workspaces/themejs2`
prüfen. Aktuelle Quellen, Docs, Skills = API-/Struktur-/Element-/Variant-
SoT, nicht installiertes Paket. Ohne Workspace tatsächlichen Paketstand/
Quellen prüfen; keine erfundene API. Vor Framework-Änderung
[Framework-Regeln](../framework/guide.md) und Schreibrechte beachten.

## § 3 Zuständigkeit für Änderungen

Wiederverwendbare Elemente, Styles, Basis-Variants, Tokens, Framework-Fixes
in zuständigem `theme/`. Kein Framework-Klon im Produkt, kein Edit in
`node_modules/`. Produkt-Styles regulär nur `docs/_scss/`.
Markup/Content/Layout/Config nur auftragsbedingt. Separate Framework-/
Produkt-Commits/PRs; Workspace-Wechsel autorisieren.
[PageBuilder § 6](../framework/6_Pagebuilder-Regeln.md) nur markierte Session.

## § 4 Struktur der Produkt-Styles

Theme-Struktur spiegeln ([§ 2.1](../framework/2_Theme.md#-21-themeelements),
[§ 2.4](../framework/2_Theme.md#-24-thememisc)); nur benötigte Ordner.
Tag-/ID-Verzeichnis, Element-Entry, Styles/Modifier/Klassen nach § 2.1.2.
Keine lokalen `variants/`; nur Customized Variant.

| Pfad unter docs/ | Alias/Zweck | Regel |
| --- | --- | --- |
| `_scss/index.scss` | User Base Styles, Entry | § 6; keine doppelte Basis |
| `_scss/Customized-Variant.scss` | Customized SCSS/Variant | § 5; Tokens am Scope-Element |
| `_scss/elements/<element>/<element>.scss` | Element-Entry | [§ 2.1.2](../framework/2_Theme.md#-212-struktur-eines-elements) |
| `_scss/elements/<element>/_style-<name>.scss` | funktionaler Style | [§ 2.1.2–5](../framework/2_Theme.md#-212-struktur-eines-elements) |
| `_scss/elements/<element>/classes/` | gemeinsame scoped Klassen | § 2.1.2 |
| `_scss/misc/<name>/` | begründete Sonderlösung | [§ 2.4](../framework/2_Theme.md#-24-thememisc) |
| `assets/custom.scss` | Jekyll → assets/custom.css | Front Matter, Weiterleitung erhalten |
| `_src/leuffen-tjs2.scss` | einmalige Basis im TS-Entry | nur beauftragte Basisänderung |
| `assets/dist/` | generiertes JS/CSS | nicht manuell ändern |

Tatsächlichen Entry/Build prüfen; abweichende Namen nur bei Projektkonvention.

## § 5 Customized Variant

Basis-Profile für Variant, Color und Font unabhängig wählen.
Individuelle Farb-, Font- und Layout-Tokens über vorhandene semantische
`--nt-*` in `docs/_scss/Customized-Variant.scss` überschreiben.
Mit aktiven Profiles: gemeinsames Scope-Element (meist `body`); ohne
aktive Profiles: Root. Auf gewünschte Klasse begrenzen; andere Profile unverändert.
Keine neue Basis-Variant, funktionalen Styles, Token-Skala, `theme()`,
`!important`.

```scss
@layer website {
  :where(body.color-dommer) {
    --nt-primary: #3f4632;
  }
  :where(body.variant-default) {
    --nt-radius: 0.5rem;
  }
}
```

Beispielwerte nicht ungefragt übernehmen. [Fonts](references/fonts.md).
Komponentenvariablen, Modifier, Parts, Utilities vor lokalen Selektoren;
funktionale Styles nach § 4.

## § 6 Layer und Einbindung

[Framework § 2.3.1](../framework/2_Theme.md#-231-theme-mixin-und-layer):
`reset, schemes, themes, website` vor CSS; `variants`, `colors`, `fonts`
nach `utilities` in themes. Produkt in `website`; gleiches Scope-Element,
normale Deklarationen ohne Zusatzspezifität.

Kein CSS-`@import`, gegenseitige Imports, `@use` in Customized Variant/
CSS-Partials. Dateien zentral über index.scss/Element-Entries laden;
technische Sass-Members nur dort importieren. Layer ≠ Loader.
Bestehenden Theme-Entry erhalten; weder Paket noch Basis-Variant erneut laden.
Basisänderung → Vite-Build; Overrides → Jekyll, wirksame Tokens, Layer,
Fonts, Komponenten prüfen; fehlende Prüfungen nennen.

## § 7 Verbindliche Framework-Referenzen

Vor betroffener Arbeit laden; Produkt §§ 2–6 haben für individuelle
Styles Vorrang.

| Regel | Anwendung |
| --- | --- |
| [§ 0](../framework/0_Formulierung_und_Interaktion.md) | Konventionen, Sidecars |
| [§ 1.1–1.5](../framework/1_Zielsetzung.md) | statische Basis, Wiederverwendung, Libraries |
| [§ 2.1](../framework/2_Theme.md#-21-themeelements) | Element-Styles, Modifier, Usage |
| [§ 2.2](../framework/2_Theme.md#-22-themevariants) | Variants, Tokens, Pairings |
| [§ 2.3](../framework/2_Theme.md#-23-themeindexscss) | SCSS-API, Layer |
| [§ 2.4](../framework/2_Theme.md#-24-thememisc) | Misc |
| [§ 4](../framework/4_Libraries.md) | Nextrap/TrunkJS, Responsive |
| [§ 6](../framework/6_Pagebuilder-Regeln.md) | nur markierte PageBuilder-Sessions |
| [§ 7.12–15](../framework/7_Repository-Entwicklung.md#-712-dokumentation-von-code-blöcken) | Kommentare, Content Pane, Responsive |
| [§ 7.17](../framework/7_Repository-Entwicklung.md#-717-navigation-rahmenvarianten-und-variants) | Navigation, Frame, Variants |
| [Edit Site](../../../themejs2-usage/references/edit-site/guide.md) | Content |
