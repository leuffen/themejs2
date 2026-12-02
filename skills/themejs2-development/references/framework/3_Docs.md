# § 3 Docs-Verzeichnis

`docs/`: lokale Demo und GitHub Pages; [localhost:4000](http://localhost:4000/)
bei laufender Entwicklung. Gleiche Layouts, Komponenten, Datenquellen,
Front Matter wie Zielrepos; Demo-Inhalte/-Pfade nur in Seiten/Config.
Veröffentlichte Beispiele auf `docs/index.md` mit Dateipfad beschriften;
URL gemäß Dateiname/Verzeichnis. `docs/content/`: aus Besuchersicht schreiben,
keine sichtbaren Demo-/Platzhalter-Hinweise.

| Pfad | Inhalt |
| --- | --- |
| `_data/` | general.yml, defaults.yaml, openhours.yml |
| `_includes/components/` | navigation/, site/ |
| `_layouts/` | 10_blanc.html, 20_body.html, blank.html, website-* |
| `_src/` | index.ts, style.scss |
| `assets/dist/` | Builds |
| `assets/leuffen/` | Logos |
| `themes/<name>/` | <name>-start.md, -leistungen.md usw. |
| `_config.yml` | Jekyll-Konfiguration |

## § 3.1 `_data/`

Stammdatenquelle für Demo/Kunden. `site.data.general`: Website/Standorte;
`defaults`: Standards; `openhours`: Öffnungszeiten/Meldungen.
Praxisname, Adresse, Copyright aus Daten, Standardstandort
`site.data.general.standorte.default`; Demo darf anderen Standort wählen.
Datenstruktur/-namen/-typen/-formate extern vorgegeben; Änderung nur mit
separater manueller Freigabe. Head in `10_blanc.html`:

```liquid
window.openhours = {{ site.data.openhours | jsonify }};
```

Versandtests: jede Micx-Subscription-ID aus `general.yml`; Schutz im
Mailsystem, keine Projekt-Sonderlogik.

## § 3.2 `_includes/`

Include nur bei ≥2 Verwendungen; bestehende Schnittstellen/Parameter
nutzen, Consumer anpassen. Neue/geänderte Includes separat freigeben.
Gemeinsame Pfade: [§ 7.11](7_Repository-Entwicklung.md#-711-include-namen-und-_root-als-quelle-der-wahrheit).
Navigation: `components/navigation/main.html`, `footer.html`.
SEO-Daten beim Jekyll-Build rendern. `components/site/opening-hours.html`:
`site.data.openhours.table` als semantische Tabelle im ausgelieferten HTML;
JS-Daten für dynamische Funktionen (Meldungen).

## § 3.3 `_layouts/`

### § 3.3.1 Init-Block

`10_blanc.html` (Dokument, Head, Meta, Assets, Open Hours)
← `20_body.html` (Body/Runtime) ← `blank.html` (Content)
← Website-Layout. Direkter Rahmen: `layout: blank`.
`20_body.html`: `<body class="{{ page.body_class | escape }}">`;
Body Classes ausschließlich aus Front Matter oder Config Defaults, ohne
Mapping, Fallback oder zusätzliche Profile-Logik.
[§ 7.8](7_Repository-Entwicklung.md#-78-demo-layouts-und-seitenverzeichnis),
[§ 7.10](7_Repository-Entwicklung.md#-710-zusammenspiel-und-synchronisation-der-beiden-versionen).

### § 3.3.2 Website-Default und Varianten

`docs/_layouts/website-default.html`: Dommer-Frame ohne festes Profil;
[Frame-Referenz](references/3_Docs/_layouts/website-default.html).
`website-osman`, `website-mueller`, `website-raven`, `website-unify`:
abweichende Frames direkt im Layout; keine alten Frame-Includes/reduzierten
Layouts. Auswahl per `layout: website-default` (ohne .html) im Front Matter
oder Config-Defaults, nicht Includes.

Frame: Navbar, optional Page-Header, Main (`{{ content }}`), Footer.
Unterseiten: gleicher Header mit Front-Matter-Werten.
`show_navbar`, `show_title`, `show_footer`: Default true, false blendet aus.
Vorhandene Parameter vor Umbau; deutlich anderes HTML → `website-<name>.html`.
Styles/Sichtbarkeit einzelner Elemente: [§ 2.2](2_Theme.md#-22-themevariants).

### § 3.3.3 Zurück-Link in der Demo-Navbar

Jedes Demo-Website-Layout: letztes manuelles Navbar-Item `Zurück /`,
direkt nach unverändertem `components/navigation/main.html`. Ziel `/`
via `relative_url` (baseurl-fähig), nicht navigation_root/History.
Nur Demo, nicht `_root/`.

## § 3.4 Reservierter SCSS-Bereich

`docs/_scss/` für User Styles in Zielrepos; Demo nutzt ihn nicht,
außer als Beispiel.

## § 3.5 `_src/`

Fester Entry: `index.ts` bindet Theme-Paket und `style.scss` ein;
aktueller Stand, Struktur in Überarbeitung.

## § 3.6 `assets/`

`dist/`: JS/CSS-Builds; weitere Assets: Kunden-Logos/Vendor-Dateien,
`leuffen/`-Logos, Demo-Testdaten/-logos. Demo- und Kundenbedarf trennen.

## § 3.7 `themes/`

### § 3.7.1 Vollständige Demo-Websites

`themes/<name>/`: Start, Leistungen, optional Kontakt/Unterseiten;
Markdown-Dateien `<name>-start.md` usw. Bereitgestellte Inhalte oder
nur auf ausdrückliche Nachfrage von anderer Website übernehmen.

### § 3.7.2 Auf das Bundle begrenzte Navigation

Jede Demo-Seite: `navigation_root: themes/dommer` bzw. Bundle-Pfad.
Parallele Bundles unabhängig; nur Demo/Development, nicht Zielrepos.

### § 3.7.3 Layout und sichtbare Frame-Bereiche

Default `website-default`; bei Bedarf anderes Website-Layout.
Gemeinsame Defaults in Config (§ 3.8), Seiten-Overrides im Front Matter.
Eigener Startseiten-Hero → `show_title: false`; Navbar/Footer standardmäßig
sichtbar (§ 3.3.2).

## § 3.8 `_config.yml`

Gemeinsame Werte (z. B. Layout) unter `defaults` mit Bundle-Verzeichnis-Scope.
Keine Einzeldatei-Regeln/Path-Scopes; dateispezifisch Front Matter.
Andere Demos nicht beeinflussen. `navigation_root` im Seiten-Front-Matter.

## § 3.9 Systematische Detailprüfung der Demo

Visuelle Überarbeitung: jede betroffene Section/Komponente prüfen,
einschließlich Navbar, Page-Header/Hero, Content, Buttons, Formulare, Footer.
Optimierungsmöglichkeiten neben Fehlern erfassen.

### § 3.9.1 Vorgehen

1. Seiten, Komponenten, Variants, Layouts, Styles, Datenquellen bestimmen;
   Pflichtskills nach [§ 7.1](7_Repository-Entwicklung.md#-71-verbindliche-skills) laden.
2. Ist-Zustand in beiden Debugging-Viewports rendern, ggf. berechnete Styles
   prüfen. Keine rein aus Code abgeleiteten visuellen Befunde.
3. Detailkriterien (§ 3.9.2); gleichartige Elemente seiten-/variantübergreifend
   vergleichen.
4. Befund mit Seite, Element, Zustand, Verbesserung; Fehler/Empfehlung trennen.
   Seiteneffekte nach [§ 7.15](7_Repository-Entwicklung.md#-715-responsive-zuständigkeit);
   unklare Auswirkungen vor Umsetzung klären.
5. Nur freigegebene Verbesserung auf zuständiger Ebene; vorhandene Komponenten,
   Variants, Tokens; keine lokalen Umgehungen/generierten Dateien ändern.
6. Dieselben Elemente/Zustände/Viewports erneut prüfen; nach Build reload.
   Geprüftes, Änderungen und offene Vorschläge getrennt berichten.

### § 3.9.2 Detailkriterien

| Bereich | Prüfen |
| --- | --- |
| Kontrast | transparente Flächen über tatsächlicher Farbe/Bild; lesbare Texte/Icons/Controls, erkennbare Überlagerung |
| Buttons | Maße, Padding, Klickfläche, Abstand, lange Labels, Icons, mobile Bedienung; gleiche Aktionen konsistent |
| Spacing | Padding, Margin, Gap, Containerkanten, Alignment; keine unbeabsichtigten Sprünge |
| Typography/Surface | Schrift, Zeilenhöhe, Umbrüche, Icons, Border, Radius, Shadow; lesbar und Variant-konsistent |
| States | Hover, Focus, Active, Disabled, Menüs, Formularfeedback; Keyboard und sichtbaren Fokus erhalten |
| Responsive | Umbrüche, Stack, Overlap, Overflow in beiden Viewports; Navigation, Buttons, Formulare auch bei wenig Platz bedienbar |
