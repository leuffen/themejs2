---
description: Interne gemeinsame Basis der dekorativen Hero-Bildübergänge.
---

# Gemeinsame Übergangsbasis

Privates Mixin für den Default-Hero mit direkter `.hero-box` und `bg`.
Es registriert keine zusätzliche Autorenklasse. Kurve, Streifen und
Schachbrett verwenden dieselbe Textkomposition und die vorhandenen Tokens.

Kurven verwenden eine dekorative Fläche von 125 % der Boxbreite.
Kacheln ergänzen einen aus `--hero-tile-size` berechneten Rand mit einer
vollständig deckenden Textmaske. Bei Streifen zeichnet dasselbe Pseudo
die linke Fläche und die Bandkanten; die Textbox bleibt transparent.

Die Formmasken und Clip-Pfade betreffen die Dekoration. Mit
[`with-background-fade`](_with-background-fade.usage.md) reichen Bild
und Kontur gemeinsam bis zum Ende der Verlängerung. Der vorhandene
Root blendet diese zusammengesetzte Fläche erst unterhalb der natürlichen
Hero-Höhe aus; Text, Links und Fokus bleiben im vollständig deckenden
Bereich. Die maximale Dekorationsbreite wird bei der Boxbreite
berücksichtigt; die Abstandsmotion verändert die Textbreite nicht.

Mobile/Tablet verwenden den vorhandenen Stack. Die allgemeine Option
`is-image-hidden-mobile` kann den Bildbereich ausblenden.

Explizite Übergänge bestimmen die Desktop-Kontur auch innerhalb eines
Layoutprofils. Farben, Typografie und die übrigen Profileinstellungen
bleiben erhalten.
