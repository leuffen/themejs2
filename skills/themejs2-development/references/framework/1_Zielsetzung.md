# § 1 Zielsetzung

## § 1.1 Einsatzbereich und technische Basis

Statisch auslieferbare Websites, ursprünglich Arzt-Websites, weitere
Einsatzbereiche. Basis: NTE/NTL, Nextrap `--nt-*`.

## § 1.2 Kompilierte Basis im Zielrepository

SCSS/TS im Theme; fertige JS-/CSS-Builds im Zielrepo für statischen Betrieb.
User Base Styles überschreiben CSS-Variablen, nie generierte Dateien.
Dafür kein erneuter Theme-/SCSS-Build nötig.

## § 1.3 Wiederverwendung und Zuständigkeiten

Demo/Kunde: gleiche Komponenten, Layouts, Data Contracts; Kunden-Frame
editierbar. Layout = Struktur/Inhalte; Element-Style = Funktion; Variant =
Layout/Pairings; Color = Farbrollen; Font = Typografie. Vorhandenes bevorzugen.

## § 1.4 Für KI-Nutzung optimieren

Klare Konventionen, verbindliche Abhängigkeiten, kurze Beispiele;
dokumentierte APIs statt Eigenbau.

## § 1.5 Verbindliche Libraries

Nextrap/TrunkJS: [§ 4](4_Libraries.md).

### § 1.5.6 Einfaches Ändern von Stylings

Look and Feel per `variant-*`, `color-*`, `font-*` am selben Träger ändern;
Content/Markup unverändert. Profile, Style und Modifier per CSS-Klasse wählen.
[Variant-Vertrag § 2.2](2_Theme.md#-22-themevariants).
