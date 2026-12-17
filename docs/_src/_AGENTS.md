# ThemeJS2-Build-Entrypoints

Nur für Entwickler im Development Mode. Nicht bei Content- oder
kundenspezifischen Style-Änderungen bearbeiten.

- `leuffen-tjs2.ts` und `leuffen-tjs2.scss` sind die Vite-Entrypoints
  zum Bauen der gemeinsamen ThemeJS2-Basis.
- Ausgabe: `../assets/dist/`. Die kompilierte Version wird mitcommittet
  und im Kundenbetrieb ohne erneuten ThemeJS2-Build ausgeliefert.
- Individuelle Website-Styles gehören nach `../_sass/`.

## Reset und Flow im Theme-Build

- `leuffen-tjs2.scss` ruft `themejs.theme()` einmal auf. ThemeJS2 liefert den
  Dokument-Reset und die Flow-Klassen. Keine weiteren Reset- oder Flow-Imports
  in den Entrypoints oder unter `docs/_sass/`.
- Lit-Komponenten beziehen `resetStyle` aus `@nextrap/style-reset`. Vite löst
  diesen Import zentral auf. Bereits in Komponenten kompiliertes Reset-CSS
  kann Vite dadurch nicht zusammenführen.
- Für den Wechsel die Komponenten mit gemeinsamem Export aus
  [Nextrap #258](https://github.com/nextrap/nextrap-monorepo/pull/258) und
  [ThemeJS2 #127](https://github.com/leuffen/themejs2/pull/127) oder neuer verwenden.
  Nach `npm run build:site` alle JS-Chunks in `docs/assets/dist/` zusammen prüfen.
  Der Layer `nt-reset` soll einmal vorkommen. Im Theme-CSS müssen
  `.content-flow` und `.section-flow` vorhanden sein. Generierte Dateien
  zusammen übernehmen.
