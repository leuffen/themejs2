# Implementierung und Content-Vertrag

Lies diese Referenz vor dem Anlegen des Themes, der Demo und neuer Section-Varianten.

## Theme zuerst als System aufbauen

1. Nutze den [gemeinsamen Entry und die Profile](../../modify-theme/references/theme-file-contract.md).
   Trenne Layout, Farben und Typografie. Registriere neue Profile im Switcher.
2. Ordne Designregeln vorhandenen semantischen `--nt-*`-Rollen zu.
   Nutze den vorhandenen Content Flow für Section-Abstände.
3. Verwende `theme/elements/<element>/` und dessen `classes/` für gemeinsame
   Light-DOM-Muster. Setze nur die Abweichungen zur Basis.
4. Mobile First. Prüfe unterstützte Modi und Modifier gemäß
   [Klassenleitfaden](../../../../docs/modifier-naming.md).

## Struktur vor Styling

Prüfe vor jeder CSS-Regel:

1. Liegt der Content im richtigen dokumentierten Slot?
2. Reicht eine Instanzvariable wie `--cols`, `--gap` oder ein vorhandenes Token?
3. Reicht eine vorhandene Utility?
4. Reicht ein vorhandener Modifier wie `is-reversed`, `is-centered` oder `with-frame`?
5. Ist es ein allgemeines Light-DOM-Muster für Standard-Markdown?
6. Braucht die Komponente tatsächlich eine neue, wiederverwendbare `style-*`-Baseline?

Behebe falsches Seaming im Markdown, nicht durch visuelle Neuordnung im CSS. Insbesondere bei `ntl-2col` bleiben `main` und `aside` innerhalb des Wrappers, `top` und `bottom` über dessen Breite sowie `header` und `footer` über der Containerbreite.

## Kramdown und Content Pane

- Hänge `layout`, Classes und `section-style` an die Überschrift, die die Section eröffnet.
- Verwende normale Überschriften, Absätze, Listen, Bilder, Links und Blockquotes als Autoreninhalt.
- Verwende `hr[layout]` nur für einen Wrapper ohne eigene Überschrift.
- Vermeide unnötige Layout-Indizes und komplexe HTML-Wrapper.
- Direkte Kinder von `tj-content-pane` sind grundsätzlich `ntl-*`-Layouts.
- Nutze `&shy;` an redaktionell sinnvollen Stellen, wenn lange Wörter sonst instabil umbrechen.
- Halte Texte, URLs, Bildquellen, Preise und wiederholte Daten aus Theme-SCSS heraus.

Ein Theme ist erst praktisch nutzbar, wenn seine Demo zeigt, wie dieselben Varianten direkt aus Markdown und Content Pane aktiviert werden. Teste deshalb nicht nur isoliertes HTML.

## Shadow DOM und Children

- Verwende ausschließlich dokumentierte Parts, Slots, States und Mixins.
- Kapsle größere Child-Pairings bei Bedarf im Child-Unterordner als `_in-style-*.scss`.
- Hänge responsive Child-Regeln an den Parent, der das `mode`-Attribut tatsächlich besitzt.
- Setze keine visuellen Defaults auf einen bloßen `ntl-*`-Selector.
- Verwende keine Media Queries; nutze `mode` und die vorhandene responsive Klassenlogik.
- Kommentiere funktionale Codeblöcke kurz auf Deutsch und beschreibe Verantwortung oder Grund.

## Assets und Build-Ausgabe

- Speichere ausdrücklich benötigte dekorative Theme-Assets unter `docs/assets/<theme>/` und referenziere sie stabil aus dem Content oder Theme.
- Bildauswahl bleibt grundsätzlich Content; CSS enthält keine fest eingebauten Autorenbilder.
- Prüfe SVGs auf sinnvolle ViewBox, Farbe, Skalierung und rein dekorative Nutzung.
- Führe den vollständigen Sass-/Vite-Build aus, wenn die Umgebung es zulässt.
- Nenne einen Build nur erfolgreich, wenn der aktuelle Lauf erfolgreich war.
- Halte ausdrücklich ausgeschlossene generierte Pfade aus Commit und PR heraus. Kompiliere für die Prüfung bei Bedarf in eine temporäre Datei außerhalb dieser Pfade.

## Website-Rahmen

Navbar und Footer gehören nicht automatisch zu einer Theme-Demo. Werden sie ausdrücklich verlangt, halte `docs` und `_root` funktional gleich, ändere keine Include-Namen ohne Freigabe und kapsle die Auswahl über eine Theme-/Layout-Option, statt andere Themes zu überschreiben.

