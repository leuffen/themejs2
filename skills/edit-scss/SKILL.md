---
name: edit-scss
description: >-
  CSS und SCSS in Kundenprojekten mit @leuffen/themejs2 bearbeiten.
  Für Website-Tokens, Schriftarten, Styles unter docs/_scss/, bestehende
  SCSS-Entries und CSS-Layer-Overrides verwenden.
---

# CSS und SCSS bearbeiten

## Zuständige Dateien

Prüfe zuerst Stylesheets, Einbindung und Build-Konfiguration des Kundenprojekts.
Übernimm dessen tatsächliche Pfade.

| Aufgabe | Aktuelle ThemeJS2-Struktur |
| --- | --- |
| Website-Werte und individuelle Regeln | `docs/_scss/index.scss` und dessen Partials |
| Einbindung durch Jekyll | `docs/assets/custom.scss`, Ausgabe als `assets/custom.css` |
| Gemeinsame Theme-Basis | `docs/_src/leuffen-tjs2.scss`, eingebunden durch den TypeScript-Entry |
| Generierte Theme-Dateien | `docs/assets/dist/`; nicht von Hand ändern |

`docs/assets/custom.scss` ist eine Quelldatei mit erforderlichem Jekyll-Front
Matter. Erhalte ihre Weiterleitung auf `_scss/index.scss`; ändere die
Website-Regeln dort. Kundenprojekte können andere Entry-Namen verwenden.

Für Website-Anpassungen die vorhandene Override-Datei bearbeiten. Die
Theme-Basis nicht nochmals importieren oder `theme()` darin erneut aufrufen.
Installierte Paketdateien unter `node_modules` unverändert lassen.

## Tokens und Website-Overrides

Verwende zuerst vorhandene semantische `--nt-*`-Tokens für Farben, Schriften,
Abstände und Formen. Lies bei Komponenten deren dokumentierte Variablen,
Modifier und Parts. Erfinde keine Tokens oder parallelen Skalen.

```scss
// Setzt die Markenwerte im bereits verwendeten Website-Profil.
@layer website {
  :where(body.variant-raven) {
    --nt-primary: #3f4632;
    --nt-font-family: "Work Sans", sans-serif;
    --nt-font-family-header: var(--nt-font-family);
  }
}
```

Den Scope an die tatsächlich gesetzte `variant-*`-Klasse anpassen.
Farbwerte zentral in Tokens setzen. Direkte Selektor-Overrides oder feste
Abstände nur verwenden, wenn vorhandene Tokens und Komponentenoptionen
nicht ausreichen; die Ausnahme kurz am Code begründen. Kein zusätzliches
`!important` einsetzen.

Pro Element höchstens eine `style-*`-Klasse wählen; dokumentierte Modifier
ergänzen diese. Die [Bausteinübersicht](../../docs/content/aerzte/__INDEX.md)
verlinkt die Usage-Dateien unter `theme/elements/`. Responsive
Content-Anpassungen regelt [trunkjs-responsive](../trunkjs-responsive/SKILL.md).

## Theme-Entry und Layer

Nur bei beauftragten Änderungen an der Basis-Einbindung den vorhandenen
SCSS-Entry anpassen. Alle `@use`-Anweisungen vor CSS-Ausgabe schreiben.

```scss
@use "@leuffen/themejs2" as theme;

// Bindet die gemeinsame Theme-Basis einmal mit Spezifität 0 ein.
:where(:root) {
  @include theme.theme();
}
```

`theme()` deklariert die Reihenfolge `reset, schemes, themes, website`.
Innerhalb von `themes` folgen `tokens, base, typography, elements,
components, patterns, utilities`. Die Website-Overrides liegen im
`website`-Layer; die vorhandene Lade- und Layer-Reihenfolge erhalten.

Regeln in einem bestehenden Layer ergänzen diesen. Bei neuen Partials
`@use` oben im Entry platzieren; benötigte Mixins erst nach der Theme-Basis
aufrufen. Kein `@use` hinter bereits ausgegebenes CSS setzen.

## Schriften

Verwende die vorhandenen Fontmodule: `ubuntu`, `work-sans`,
`opensans-regular`, `cinzel-opensans`, `garamond-opensans` und
`urbanist-opensans`. Ihre öffentlichen Importpfade beginnen mit
`@leuffen/themejs2/font/`. Prüfe die im konkreten Paketstand vorhandene Datei.

Bei einem Fontwechsel im bestehenden SCSS-Build die exportierten Familien
und bei Bedarf die getrennten optischen Zielmetriken übernehmen:

```scss
@use "@leuffen/themejs2/font/garamond-opensans" as font;

// Übernimmt die im Fontmodul gepflegten Familien und Zielmetriken.
@layer website {
  :where(body.variant-raven) {
    --nt-font-family: #{font.$font-family-base};
    --nt-font-family-header: #{font.$font-family-header};
    font-size-adjust: ex-height #{font.$font-size-adjust-base};
  }

  :where(body.variant-raven) :is(h1, h2, h3, h4, h5, h6) {
    font-size-adjust: cap-height #{font.$font-size-adjust-header};
  }
}
```

Die Module laden ihre vorhandenen Schriftdefinitionen selbst. Keine
doppelten `@font-face`-Regeln ergänzen. Die optischen Zielmetriken ersetzen
nicht die Größen-Tokens; die geladenen Fonts und ihre Darstellung prüfen.

## Prüfung

Prüfe den betroffenen Ausgabepfad: Website-Overrides über den vorhandenen
Jekyll-Build, Änderungen am Theme-Entry zusätzlich über das konfigurierte
Vite-Build-Kommando. Kontrolliere Font-Dateien, wirksame Tokens, Layer-
Reihenfolge und betroffene Komponenten. Nicht ausgeführte Prüfungen benennen.
