# Universelle Text Character Animations

| Datum | Benutzername | Kurzbeschreibung |
|---|---|---|
| 2026-12-19 | dermatthes | §§ 1–8: Proposal angelegt |

## § 1 Ziel

Textanimationen für Headlines, Hero-Texte und kurze Textabschnitte deklarativ
aktivieren, ohne je Website JavaScript oder ein spezielles Layout zu schreiben.
Der Originaltext bleibt bei deaktiviertem JavaScript, Reduced Motion, Fehlern
und nach Ende der Animation vollständig lesbar. Keine automatische Animation
aller Überschriften.

## § 2 Referenz und Bestand

- [Codrops: Text Character Animations with GSAP](https://tympanus.net/Demos/TextCharacterAnimations/)
- [Quellcode](https://github.com/codrops/TextCharacterAnimations),
  [Integrationshinweise](https://github.com/codrops/TextCharacterAnimations/blob/main/AGENTS.md)
  und [MIT-Lizenz](https://github.com/codrops/TextCharacterAnimations/blob/main/LICENSE).

Die Vorlage enthält 19 Variationen: 15 DOM-basierte, vier WebGL2-Effekte.
Die DOM-Effekte liegen getrennt als JS-/CSS-Dateien vor, verwenden GSAP 3.15
und SplitText; Proofread verwendet zusätzlich Flip. Die Demo steuert Scroll,
Font-Loading und Replay zentral. Die einzelnen Effekte erwarten explizite
`data-line`-Elemente und bieten play/reset/show/refresh. Ein vollständiger
Destroy-Vertrag fehlt z. B. in CursorScramble und Swipe. Swipe misst
Zeichenpositionen und zeichnet eine SVG-Trail entlang der Tastaturzeilen;
CursorScramble ergänzt Cursor und zufällige Zeichen.

ThemeJS2 bindet bereits Nextrap-Elemente als npm-Pakete ein. Im geprüften
Nextrap-Elementverzeichnis existiert noch kein eigenes Textanimationspaket.
GSAP ist im geprüften ThemeJS2-package.json keine direkte Abhängigkeit.

## § 3 Zuständigkeit und Lösungswahl

| Option | Bewertung |
|---|---|
| CSS-Keyframes allein | Gut für Fade/Slide; Zeichen-Splitting, Scramble und sauberes Replay benötigen JS. |
| Native Web Animations API + eigener Splitter | Wenig Abhängigkeiten, aber eigener Aufwand für Unicode, Zeilen, Reflow und komplexe Timelines. |
| GSAP + SplitText als Modul | Empfohlen für Referenznähe und erweiterbare Timelines; zusätzlicher Bundle- und Lizenzprüfaufwand. |

Generische Laufzeit in `nextrap/nextrap-monorepo` als
`@nextrap/nte-text-animation`. ThemeJS2 importiert das veröffentlichte Paket
und stellt Style-Defaults sowie eine Styler-Demo bereit. Keine Kopie der
Demo-Seite, keine globalen GSAP-Variablen, kein ScrollSmoother oder
seitenweites Scroll-Hijacking. Siehe [Framework § 4.1](../skills/themejs2-development/references/framework/4_Libraries.md)
und [Zuständigkeiten](../skills/themejs2-development/SKILL.md).
Die endgültige API ist bei Umsetzung mit den Nextrap-Konventionen abzugleichen.

## § 4 Deklarative API (Entwurf)

```html
<h1><nte-text-animation effect="rise">Willkommen in unserer Praxis</nte-text-animation></h1>

<h2><nte-text-animation effect="cursor-scramble" trigger="visible"
                        repeat="yes">Medizin mit Vertrauen</nte-text-animation></h2>

<p><nte-text-animation effect="telegram" split="words">
  Wir nehmen uns Zeit für Sie.
</nte-text-animation></p>
```

```rnc
textAnimation = element nte-text-animation {
  # Default: rise
  attribute effect { "fade" | "rise" | "telegram" | "cursor-scramble" }?,
  # Default: visible; manual disables automatic playback
  attribute trigger { "visible" | "load" | "manual" }?,
  # Default: no; replay after completely leaving viewport
  attribute repeat { "yes" | "no" }?,
  # Default: chars; cursor-scramble requires chars
  attribute split { "chars" | "words" }?,
  text
}
```

MVP: ein zusammenhängender Text pro Inline-Wrapper, natürliche Umbrüche,
keine manuell markierten Zeilen. Bestehende h1–h6/p bleiben außerhalb der
Komponente und behalten Semantik, Schrift, Farbe und Layout. Komplexes
Inline-Markup, Links und interaktive Kinder in v1 unverändert anzeigen statt
zu splitten. Explizite Mehrzeilen-/Rich-Text-Unterstützung später.
`play()` startet oder wiederholt; `show()` bricht ab und zeigt den Originaltext.

| CSS Custom Property (Vorschlag) | Default / Zweck |
|---|---|
| `--text-animation-duration` | 600ms, Einblenddauer je Einheit |
| `--text-animation-stagger` | 30ms, Abstand der Starts |
| `--text-animation-distance` | 0.6em, Rise-Translation |
| `--text-animation-accent` | currentColor, Cursor und Effektakzent |
| `--text-animation-max-duration` | 2500ms, Obergrenze für den Reveal |

Effektspezifische Werte nur dort anbieten, wo sie tatsächlich genutzt werden.
Scramble-/Telegram-Timing aus der Gesamtzeit ableiten; bei langem Text
Stagger begrenzen oder statisch anzeigen. Theme-Profile liefern Defaults
über vererbbare Tokens; lokale Overrides bleiben wirksam. Im Styler nur
tatsächlich unterstützte Parameter anbieten; Effekt-/Trigger-Auswahl als
Attribute, falls das vorhandene Styler-API dies unterstützt, sonst als
separate Demo-Auswahl. Keine parallele Klassen-API im MVP.

## § 5 Gemeinsame Engine

1. Originaltext bleibt im DOM und ohne JS sichtbar. Vor dem Split Fonts
   abwarten, bei Fehler/Timeout sofort statisch anzeigen. Erst nach
   erfolgreicher Vorbereitung Animation aktivieren; keine globale CSS-Regel,
   die Inhalt vorab unsichtbar macht.
2. Einen Splitter für Zeichen/Wörter verwenden. Grapheme (Emoji,
   kombinierende Zeichen, Umlaute) nicht in UTF-16-Code-Units zerlegen;
   Whitespace, Wortumbrüche und natürliche Zeilen erhalten. Für nicht
   zuverlässig darstellbare Schrift-/Sprachfälle statisch anzeigen.
3. Effekt-Registry mit modularem Adapter: prepare, play, show, refresh,
   destroy. Jede Instanz besitzt eigene Timeline, DOM-Referenzen und
   Konfiguration; keine globalen Selektoren. SplitText.revert() und
   Effekt-Overlays beim Destroy entfernen.
4. IntersectionObserver für visible (einmal beim ersten Eintritt, repeat
   nur nach vollständigem Verlassen); load nach Vorbereitung, manual nur
   per API. Kein Hover-/Click-Zwang. Bei Fokus/Reduced Motion sofort anzeigen.
   Bei Reduced Motion auch auf nachträgliche Änderung reagieren.
5. ResizeObserver und Font-Änderungen: bei aktivem Reflow sauber abbrechen,
   Text zeigen, bei nächstem Play neu splitten/messen. Content- und
   Attributänderungen invalidieren den Adapter. Observer, GSAP-Timelines,
   Listener und erzeugtes Markup bei Disconnect aufräumen.
6. Accessible Name und Originaltext genau einmal verfügbar halten;
   dekorative Zeichen/Cursor für Assistenztechnik ausblenden. Kein aria-live
   für einzelne Buchstaben. Layoutgröße reservieren und Layout Shift
   minimieren. Für Above-the-fold-Headlines lieber sichtbaren Starttext als
   verspätetes Verstecken; First-Paint-Strategie im Browser validieren.
7. Keine globalen Smooth-Scroll-Plugins. Module und CSS paketlokal importieren;
   GSAP/SplitText nur einmal bundlen. Für Codeübernahme MIT-Hinweise
   erhalten; GSAP-/Plugin-Lizenz und Weiterverteilung vor Integration separat
   prüfen. WebGL-Module nicht im Basisbundle.

## § 6 Effektauswahl

| Stufe | Effekt | Mechanismus |
|---|---|---|
| MVP | Fade | Opacity mit Stagger |
| MVP | Rise | TranslateY + Opacity; von der Hero-Idee inspiriert |
| MVP | Telegram (03) | Zeichen nacheinander sichtbar; reduzierte generische Variante |
| MVP | Cursor Scramble (01) | Temporäre Zufallszeichen, Cursor, finaler Originaltext |
| Danach | Swipe (08) | SVG-Trail je Wort, Layout-Messung, responsive Koordinaten |
| Danach | Autocomplete (06), Find All (10), Speed Reader (14) | Separate Adapter nach Bedarf |
| Optional | Proofread (02), Overtype (05), weitere DOM-Effekte | Spezifische Zusatzdaten/Timeline; Proofread benötigt Flip |
| Separates Add-on | Filament, Photocopy, Photon, Caustics (16–19) | WebGL2, Textur-Renderer, Canvas, GPU-/Context-Lifecycle, DOM-Fallback |

Die MVP-Effekte sind von der Vorlage inspiriert, keine Zusage pixelgenauer
Reproduktion. Alle enden beim identischen Originaltext. Keine neuen
optionalen Datenfelder für Demo-spezifische Effekte, bevor Bedarf besteht.

## § 7 Umsetzung und Aufwand

Schätzung in Entwicklerstunden, inklusive manueller Browserprüfung und
Dokumentation; kein gemessener Aufwand, keine Veröffentlichung enthalten.

| Arbeit | Stunden |
|---|---:|
| Nextrap-Paket, Semantik, Splitter, Font-/Viewport-/Lifecycle-Vertrag | 5–8 |
| Vier MVP-Adapter und gemeinsame Zeitsteuerung | 4–7 |
| Responsive, Reduced Motion, Fallbacks, mehrere Instanzen und Reflow | 3–5 |
| ThemeJS2-Import, CSS-Defaults, Demo/Styler und Usage | 3–5 |
| Gesamt MVP | 15–25 |
| Swipe zusätzlich | 3–5 |
| Übrige DOM-Effekte | nach Auswahl ca. 1–4 je Effekt |
| WebGL-Add-on mit gemeinsamem Renderer und vier Effekten | 16–32 zusätzlich |

Ein einfacher Proof of Concept ohne robuste Lifecycle- und Accessibility-
Behandlung ist in 2–4 Stunden möglich; nicht als Produktionsbasis ausliefern.
Vor der Umsetzung GSAP-Lizenz, SplitText-Verhalten bei umbrochenem Text,
Nextrap-Bundle-Konvention und Styler-Attributsupport prüfen.

## § 8 Abnahme

- Eine Demo mit allen vier Effekten in derselben Seite, jeweils h1/h2 und
  kurzer Fließtext, wiederholbare manuelle Wiedergabe.
- Mobile/Desktop, schmale Container, lange Wörter, Umlaute/Emoji, leere
  Inhalte, Font- und Breitenwechsel: kein abgeschnittener oder verlorener Text.
- Kein JS, Reduced Motion, ungültiger Effekt und fehlerhafte Initialisierung:
  sofort vollständig lesbar. Heading-Semantik und Screenreader-Text erhalten.
- Zwei Instanzen laufen unabhängig; Replay bei aktivem Play, Wechsel der
  Attribute und Entfernen/Wiedereinfügen hinterlassen keine alten Timelines,
  Observer oder Split-Nodes.
- Theme- und Font-Profilwechsel, lokale CSS-Overrides sowie Styler-Reset
  verändern nur die betroffene Instanz. Statischer ThemeJS2-Build funktioniert
  ohne CDN-Script oder Demo-spezifische Seitenskripte.

Dieses Proposal ändert keine Runtime, Abhängigkeiten oder veröffentlichten
Pakete. Die Live-Animationen wurden nicht im Browser abgespielt; Analyse
basiert auf Demo-Markup, Integrationsdokumentation und exemplarischem
Quellcode. Die API und Aufwandsspannen sind Vorschläge.
