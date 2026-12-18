---
description: Gemeinsame Dekorationsfläche der Hero-Bildübergänge.
---

# Gemeinsame Bildfläche

Interner Sass-Baustein für `with-curve`, `with-stripes` und `with-tiles`;
keine zusätzliche Autorenklasse. Der Hero-Entry bindet ihn einmal ein.

Die direkte `.hero-box` bleibt ein unbeschnittener Inhaltskasten.
Desktop malt dessen Fläche und rechten Abschluss gemeinsam auf `::before`.
Die Dekoration ist 125 % der Boxbreite breit; ihre linken 80 % entsprechen
der vollständigen Textbox. Masken betreffen ausschließlich die Dekoration.
Masken-Schwarz bezeichnet Deckkraft, keine sichtbare Theme-Farbe.

Mobile/Tablet und Heroes ohne Bild behalten den vorhandenen Stack.
Der `with-box-overlay`-Modus verwendet seine eigene Komposition.
Zwei feste Animationsplätze trennen optionalen Aufbau und Randbewegung.

Autorenverträge:
[Kurven](_with-curve.usage.md), [Streifen](_with-stripes.usage.md),
[Kacheln](_with-tiles.usage.md).

Explizite Übergänge bestimmen die Desktop-Kontur auch innerhalb eines
Layoutprofils. Farben, Typografie und die übrigen Profileinstellungen
bleiben erhalten.
