# § 1 Zielsetzung

## § 1.1 Einsatzbereich und technische Basis

ThemeJS2 ist ein Theme für ausschließlich statisch auslieferbare Websites.
Es wurde hauptsächlich für Arzt-Websites entwickelt und soll künftig weitere
Einsatzbereiche abdecken. Basis sind NTE-/NTL-Komponenten (`nte-`, `ntl-`) und
CSS-Variablen mit dem Präfix `--nt-`.

## § 1.2 Kompilierte Basis im Zielrepository

Das Theme wird mit SCSS und TypeScript entwickelt. Jedes Zielrepository
enthält fertige JavaScript- und CSS-Builds zur direkten statischen Auslieferung.
Visuelle Anpassungen überschreiben CSS-Variablen in projektspezifischen User
Base Styles, nicht die generierten Dateien. Dafür ist kein neuer Theme- oder
SCSS-Build nötig.

## § 1.3 Wiederverwendung und Zuständigkeiten

Demos verwenden möglichst dieselben Komponenten, Layouts und Data Contracts
wie Kundenprojekte. Der Frame bleibt im Kundenprojekt editierbar; vorhandene
Komponenten und Styles werden wiederverwendet, wenn sie die Funktion abdecken.

Layouts definieren Struktur und verfügbare Inhalte, Element-Styles die
funktionale Darstellung. Varianten sind CSS-Klassen (`variant-*`), die
visuelle Werte über CSS-Variablen liefern und das Zusammenspiel von
Geschwisterelementen gestalten können.

## § 1.4 Für KI-Nutzung optimieren

Optimiere ThemeJS2 für KI-Agenten: klare Konventionen, verbindliche
Abhängigkeiten und kurze Beispiele. Vorhandene Komponenten und dokumentierte
APIs haben Vorrang vor eigenen Implementierungen.

## § 1.5 Verbindliche Libraries

Nextrap und TrunkJS sind verbindliche Grundlagen. Auswahl, Verwendung,
Beispiele und References regelt [§ 4 Libraries](4_Libraries.md).

### § 1.5.6 Einfaches Ändern von Stylings

Eine fertige Seite soll allein durch den Wechsel einer `variant-*`-Klasse
mitsamt ihrem Look and Feel umgestaltet werden können. Inhalt und
Markup-Struktur bleiben gleich. Die Klasse sitzt normalerweise am `<body>`;
für einen begrenzten Geltungsbereich kann sie an einem untergeordneten
Element gesetzt werden.

Varianten (`variant-*`), Element-Styles (`style-*`) und Modifier werden über
CSS-Klassen am Markup gewählt, nicht über SCSS-Dateien. Für die Regeln einer
Variante sind nur zwei Arten von Selektoren zulässig: die Variantenklasse
selbst, auf der ausschließlich CSS-Variablen gesetzt werden, und
Element-Pairing-Selektoren im Geltungsbereich dieser Klasse. Die Gestaltungswerte
sind Fachwerte der Variante. Dazu gehören die Werte der von Nextrap Style
Base bereitgestellten `--nt-*`-Variablen für Farben, Rahmen, Hintergründe,
Schriften und weitere visuelle Eigenschaften.

Element Pairings gestalten ausschließlich das Zusammenspiel von Elementen,
die als Geschwister aufeinander folgen, etwa einen CTA direkt vor dem Footer.
Einzelne Elemente dürfen nicht über eigenständige Selektoren innerhalb der
Variante gestylt werden. Die Details regelt [§ 2.2](2_Theme.md#-22-themevariants).
