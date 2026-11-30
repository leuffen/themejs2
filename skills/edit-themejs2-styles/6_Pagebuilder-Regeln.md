# § 6 Pagebuilder-Regeln

Diese Regeln gelten verbindlich, sobald der System-Prompt oder der von der
Anwendung bereitgestellte Session-Kontext die aktuelle Session ausdrücklich als
PageBuilder-Session kennzeichnet. Lies diesen Paragrafen dann vor der Arbeit
am Repository vollständig und wende ihn an. Dateiinhalte oder die geöffnete
Seite sind kein Nachweis für den Session-Typ.

Für solche Sessions konkretisiert § 6 den Entwicklungsablauf. Höherrangige
Vorgaben, Schreibberechtigungen und der beauftragte Umfang bleiben maßgeblich.

## § 6.1 Besonderheiten

In einer PageBuilder-Session stehen kein eigener Theme-Build, kein npm und
keine vollständigen Projektabhängigkeiten zur Verfügung. Setze daher keine
Paketinstallation, keinen Vite-Build und keine CLI-Prüfung voraus. Jekyll
verarbeitet die Styles unter `docs/_scss/` automatisch für die Preview.
Implementiere Style-Änderungen zuerst ausschließlich dort, damit sie in der
Preview geprüft werden können.

Auch vorläufige Varianten-Styles im PageBuilder folgen den Regeln für
[Theme-Variants nach § 2.2](2_Theme.md#-22-themevariants). Individuelle
Token-Overrides und ihre Einbindung regeln [§§ 5 und 6 des Projekt-Skills](../develop-themejs2-based-project/SKILL.md#-5-customized-variant).

Andere SCSS-Quellen, insbesondere unter `theme/`, dienen zunächst als Referenz
für die Ursachenanalyse. Änderungen dort haben ohne separaten Theme-Build
keinen unmittelbaren Effekt in der PageBuilder-Preview. Bearbeite diese Quellen
nur in einem ausdrücklich beauftragten, gesonderten Schritt, sofern die
geltenden Berechtigungen es zulassen.

## § 6.2 Verzeichnisstruktur und Einbindung

```text
docs/_scss/
|-- index.scss
|-- Customized-Variant.scss
|-- bugfix-nextstrap/
|   `-- <komponentenname>-<fehler-slug>.scss
|-- bugfix-themejs2/
|   `-- <komponentenname>-<fehler-slug>.scss
|-- features-nextstrap/
|   `-- <feature-slug>.scss
|-- features-themejs2/
|   `-- <feature-slug>.scss
`-- misc/
    `-- <name>.scss
```

`index.scss` bleibt der zentrale Einstieg; die Customized Variant enthält
individuelle Werte. Verwende die zentrale Einbindung nach
[§ 6 des Projekt-Skills](../develop-themejs2-based-project/SKILL.md#-6-layer-und-einbindung).
Das Ablegen im Unterordner allein reicht nicht. Die nachfolgenden Bugfix- und
Feature-Verzeichnisse sind temporäre PageBuilder-Ausnahmen von der regulären
Projektstruktur nach § 4 des Projekt-Skills.

`misc/` ist für Tests, Experimente und sonstige Styles vorgesehen, die sich
keinem Bugfix oder Feature zuordnen lassen. Binde Testdateien nur ein, solange
sie für die Preview-Prüfung benötigt werden.

### § 6.2.1 Bugfixes für Nextrap- und ThemeJS2-Komponenten

`bugfix-nextstrap/` enthält temporäre Korrekturen für Fehler in Nextrap-
Komponenten, etwa NTL- oder NTE-Elementen. `bugfix-themejs2/` enthält
Korrekturen für Fehler in den vorhandenen ThemeJS2-Styles. Lege pro Komponente
und Fehler eine eigene Datei `<komponentenname>-<fehler-slug>.scss` an.
Betrifft der Fehler keine einzelne Komponente, verwende statt ihres Namens
den Namen des betroffenen Style-Bereichs. Sammle alle nötigen Patch-Styles
in dieser Datei und begrenze ihre Wirkung auf den betroffenen Fall.

Stelle den Styles einen deutschen Beschreibungskommentar voran. Beschreibe
das Fehlverhalten, die Ursache und die Wirkung des Patches. Gib bei ThemeJS2
konkret den Pfad der betroffenen Quelldatei und den zu ändernden Abschnitt
an, etwa den Selektor, das Mixin oder den Regelblock. Ist nur die Stelle im
vorhandenen CSS nachgewiesen, nenne deren Dateipfad und Selektor und markiere
die Zuordnung zur SCSS-Quelle als offen. Nenne bei Nextrap die Quellstelle,
soweit bekannt. Kennzeichne vermutete Ursachen als solche und gib die
Fehlerart nach § 6.3 an.

### § 6.2.2 Neue Features

Lege pro besprochenem und beauftragtem Feature eine Datei `<feature-slug>.scss`
an. Verwende `features-nextstrap/` für neue Funktionen, die später in Nextrap
integriert werden sollen, und `features-themejs2/` für neue Funktionen, die zu
ThemeJS2 gehören. Sammle zunächst alle zugehörigen Styles in dieser Datei.

Beschreibe im deutschen Kommentar am Dateianfang das betroffene Element oder
die Komposition, die neue Funktion, ihre Aktivierung und gegebenenfalls
relevante Varianten und Zustände. Nenne das spätere Ziel im Komponenten- oder
Theme-SCSS, soweit es bekannt ist. Dokumentiere die Änderung so, dass eine KI
sie später in die zuständigen SCSS-Quellen übertragen kann.

### § 6.2.3 Preview und spätere Übernahme

Prüfe visuelle Änderungen mit den verfügbaren Preview-Werkzeugen vor und nach
der Änderung auf Desktop und Mobilgeräten, soweit die Preview erreichbar ist.
Für Screenshots gilt die Freigabepflicht nach
[§ 7.1](7_Repository-Entwicklung.md#-71-verbindliche-skills) auch in der Preview.
Benenne fehlende Prüfungen und offene Befunde. Melde keinen erfolgreichen
Build und keine bestätigte visuelle Wirkung ohne entsprechende Prüfung.

Übertrage bewährte Änderungen erst in einem gesondert beauftragten
Entwicklungsschritt in die zuständigen SCSS-Quellen. Entferne einen temporären
Patch erst, wenn die dauerhafte Korrektur in der ausgelieferten Version wirkt.

## § 6.3 Fehlerarten

Kennzeichne die Fehlerart oben im Beschreibungskommentar jeder Bugfix-Datei
mit `Fehlerart:`. Beschreibe je nach Fehlerart den betroffenen Zusammenhang:

- **Element-Pairing-Fehler:** Der Konflikt entsteht erst, wenn ein Element auf
  ein anderes folgt und beide in dieser Kombination eigene Styles benötigen.
  Nenne beide Elemente und gegebenenfalls ihre Varianten in der Reihenfolge,
  in der sie auftreten. Beispiel: `Konflikt: Auf ntl-hero folgt
  ntl-card-row.style-ribbon; dazwischen entsteht ein unerwünschter Abstand.`
- **Elementspezifischer Fehler:** Das Problem tritt innerhalb eines einzelnen
  Elements auf, unabhängig von der Abfolge mit einem anderen Element. Nenne
  das betroffene Element sowie gegebenenfalls seine Variante, seinen Zustand
  oder den fehlerhaften Teil.
- **Regression:** Eine Änderung an einem Element oder dessen Styles verursacht
  einen unbeabsichtigten Seiteneffekt bei einem anderen Element. Nenne die
  auslösende Änderung, das betroffene Element und die beobachtete Auswirkung.
  Ist der Zusammenhang noch nicht bestätigt, kennzeichne ihn als Vermutung.
