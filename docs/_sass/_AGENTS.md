# Individuelle Website-Styles

Jekyll lädt `index.scss` über `../assets/custom.scss` und kompiliert zu
`assets/custom.css`. Der Layer `website` ergänzt die gemeinsame ThemeJS2-Basis.
Dieses Verzeichnis wird auch im regulären Kundenbetrieb benötigt;
keine gemeinsamen ThemeJS2-Build-Quellen hier einbinden.

Styles hier überschreiben die werte the Themes und der variante gesetzt durch die variant-klasse
variant-<name> im body.

Hier muss jekyll 3.9 kompatibler sassc code verwendet werden: @import funktionier; @use @forward nicht.

Wichtig: Flache Struktur. Keine Mixins benutzen. 

## Verzeichnisstruktur

- `ìndex.scss` Haupt-Inlcude. Hier sollten nur die unterelemente per @include eingebunden sein.
- `_variables.scss`: Festlegen von css variablen direkt am root. Setzen von Farbwerten, abständen, schriftarten, etc. (Hier sollten hauptsächlich --nt-* variablen gesetzt werden, die von den themejs2 elemente verwendet werden.)
- `_custom-variant.scss`: Eigene Stile, die die Elementstile überschreiben.
- `_monkey-styles.scss`: Reparaturen an Theme-Styles die in der nächsten Version upstream gefixt werden. Sollen. Hier immer Beschreibung mit Fehlerbild einfügen.


## 
