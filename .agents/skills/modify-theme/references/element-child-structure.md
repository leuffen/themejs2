# Element- und Child-Struktur für Theme-SCSS

Diese Referenz beschreibt, wie SCSS-Dateien in `theme/elements/**` abgelegt werden sollen, damit schon am Dateinamen erkennbar ist, welches Element oder Unterelement gestylt wird.

## Grundprinzip

- Ein Element-Ordner enthält genau eine Entry-Datei: `elements/<element>/<element>.scss`.
- Importiere die vorhandenen Style-Mixins über den Element-Entry.
- `_style-*.scss`, `_with-*.scss` und `_is-reversed.scss` stylen nur das Element, in dessen Ordner sie liegen.
- Halte Pairings beim Parent. Trenne umfangreiche Child-Regeln bei Bedarf als `_in-style-*.scss` ab.

## Reihenfolge innerhalb jeder Style-Datei

In jeder Style-Datei steht zuerst der allgemeine Style. Danach folgen die `mode`-Blöcke in fester Reihenfolge:

1. Genereller Style ohne Breakpoint-/Mode-Einschränkung
2. `&[mode="mobile"]`
3. `&[mode="tablet"]`
4. `&[mode="desktop"]`

Nicht benötigte Mode-Blöcke werden weggelassen. Mode-Blöcke werden nicht zwischen allgemeine Regeln gemischt. Bei Child-Styles sitzt der Mode-Selector immer auf dem Parent, der das `mode`-Attribut trägt, z.B. `&[mode="mobile"] { nte-card { ... } }` für `nte-card` in `ntl-card-row`. Werte für Farben, Schriften und Abstände sind in den Beispielen nur Platzhalter; im Projekt sollen bevorzugt bestehende `--nt-*` Variablen und Nextrap-Styles verwendet werden.

```scss
&.style-example {
  // 1. genereller Style
  --example-gap: var(--nt-text-gap);

  &::part(container) {
    max-width: var(--nt-container-width);
  }

  // 2. mobile
  &[mode="mobile"] {
    --example-gap: 1rem;
  }

  // 3. tablet, falls nötig
  &[mode="tablet"] {
    --example-gap: 1.25rem;
  }

  // 4. desktop, falls nötig
  &[mode="desktop"] {
    --example-gap: 1.5rem;
  }
}
```

## Beispiel für `ntl-card-row` mit `nte-card`

Siehe [Ribbon](../../../../theme/elements/ntl-card-row/_style-ribbon.scss)
und [Usage](../../../../theme/elements/ntl-card-row/_style-ribbon.usage.md).
Die Row setzt die Spalten und Trenner über öffentliche Mixins. Regeln für
direkte Cards liegen beim Ribbon. Der Desktop-Selector prüft `mode` an der
Row. Übernimm nur dokumentierte Parts und die tatsächlich benötigten Deltas.

## Wann weiter aufteilen?

Eine Child-Datei darf das Child und seine `::part(...)`-Bereiche gemeinsam stylen, solange die Datei übersichtlich bleibt. Wird sie groß oder betrifft sie klar unterscheidbare Unterbereiche, kann weiter aufgeteilt werden:

```text
elements/ntl-card-row/nte-card/
├── nte-card.scss
├── _in-style-ribbon.scss
├── part-wrapper/
│   └── _in-style-ribbon.scss
└── slot-footer/
    └── _in-style-ribbon.scss
```

Wichtig: Auch diese Dateien werden immer über den Parent geladen und bleiben dadurch auf das Parent-Pairing begrenzt.

## Naming-Checkliste

- Klasse auf dem Element selbst: `_style-default.scss` → `&.style-default`
- Modifier auf dem Element selbst: `_with-frame.scss` → `&.with-frame`
- Einfacher Modifier: `_is-reversed.scss` → `&.is-reversed`
- Child in Parent-Style: `<child>/_in-style-ribbon.scss` → `&.style-ribbon { <child> { ... } }`
- Datei und Selector müssen gleich heißen: `_style-no-border.scss` → `&.style-no-border`
